"""Grava as falas listadas por tools/falas.js e confere cada uma com reconhecimento de voz.

Uso: python tools/gravar.py falas.json PASTA_DOS_MODELOS PASTA_DE_SAIDA [parte total]
Modelos: baixe e descompacte na mesma pasta, das versões "tts-models" e "asr-models" de github.com/k2-fsa/sherpa-onnx:
  vits-piper-fr_FR-siwis-medium, vits-piper-fr_FR-upmc-medium, kokoro-multi-lang-v1_0, sherpa-onnx-whisper-small
Precisa de ffmpeg e de: pip install "sherpa-onnx<2" numpy num2words
"""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
import numpy as np, sherpa_onnx as so
from num2words import num2words

FALAS, MODELOS, SAIDA = sys.argv[1:4]
PARTE, TOTAL = (int(x) for x in (sys.argv[4:6] or ('0', '1')))
TAXA = 24000
acha = lambda nome: glob.glob(f'{MODELOS}/**/{nome}/tokens.txt', recursive=True)[0][:-10] if nome.startswith(('vits', 'kok')) else os.path.dirname(glob.glob(f'{MODELOS}/**/{nome}/*tokens.txt', recursive=True)[0]) + '/'

def piper(nome):
    d = acha(nome)
    m = so.OfflineTtsVitsModelConfig(model=glob.glob(d + '*.onnx')[0], tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data')
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=m, num_threads=1)))

def kokoro(lang):
    d = acha('kokoro-multi-lang-v1_0')
    m = so.OfflineTtsKokoroModelConfig(model=d + 'model.onnx', voices=VOZES_BIN, tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data', lexicon=f'{d}lexicon-us-en.txt,{d}lexicon-zh.txt', lang=lang)
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=m, num_threads=1)))

def ouvinte(lang):
    d = acha('sherpa-onnx-whisper-small')
    return so.OfflineRecognizer.from_whisper(encoder=d + 'small-encoder.int8.onnx', decoder=d + 'small-decoder.int8.onnx', tokens=d + 'small-tokens.txt', language=lang, task='transcribe', num_threads=1)

feitos = {}
def pega(chave, faz):
    if chave not in feitos: feitos[chave] = faz()
    return feitos[chave]
KOKORO = 'af_alloy af_aoede af_bella af_heart af_jessica af_kore af_nicole af_nova af_river af_sarah af_sky am_adam am_echo am_eric am_fenrir am_liam am_michael am_onyx am_puck am_santa bf_alice bf_emma bf_isabella bf_lily bm_daniel bm_fable bm_george bm_lewis ef_dora em_alex ff_siwis hf_alpha hf_beta hm_omega hm_psi if_sara im_nicola'.split() + ['x'] * 5 + ['pf_dora', 'pm_alex', 'pm_santa']

# Quem fala com qual voz. 'siwis' e 'upmc:n' são vozes Piper; {voz: peso} é uma mistura de vozes Kokoro, com a nativa no meio
# para segurar o sotaque.
# Cuidado ao trocar: modelos Piper "low" de francês não têm vogal nasal, e "vin" sai como "vais". Depois vêm a velocidade e o tom (<1 = mais grave).
ELENCO = {
    'fr': {'f': ('siwis', 1, 1), 'm': ('upmc:1', .95, 1),
           'lia': ('upmc:0', .95, 1), 'camille': ({'ff_siwis': .6, 'bf_isabella': .4}, 1, .98), 'nadia': ({'ff_siwis': .45, 'ef_dora': .55}, .97, .97), 'ines': ({'ff_siwis': .5, 'af_heart': .5}, .91, 1.1), 'morel': ({'ff_siwis': .5, 'af_kore': .5}, .88, .88), 'alexf': ({'ff_siwis': .5, 'if_sara': .5}, .97, 1.05),
           'theo': ('upmc:1', .95, 1.12), 'luc': ('upmc:1', .95, .94), 'marc': ({'ff_siwis': .5, 'am_onyx': .5}, .95, .76), 'paul': ({'ff_siwis': .5, 'bm_daniel': .5}, .86, .68), 'hugo': ({'ff_siwis': .42, 'em_alex': .58}, .97, .92), 'alexm': ({'ff_siwis': .42, 'pm_alex': .58}, .97, .84)},
    'it': {'f': ({'if_sara': 1}, 1, 1), 'm': ({'im_nicola': 1}, 1, 1),
           'lia': ({'if_sara': .6, 'pf_dora': .4}, .97, 1.05), 'camille': ({'if_sara': 1}, .97, .95), 'nadia': ({'if_sara': .5, 'ef_dora': .5}, .97, .92), 'ines': ({'if_sara': .55, 'af_heart': .45}, .97, .98), 'morel': ({'if_sara': .5, 'af_kore': .5}, .88, .86), 'alexf': ({'if_sara': .5, 'bf_isabella': .5}, .97, 1.08),
           'theo': ({'im_nicola': .5, 'pm_alex': .5}, .97, 1.2), 'luc': ({'im_nicola': 1}, .97, .94), 'marc': ({'im_nicola': .5, 'am_onyx': .5}, .95, .88), 'paul': ({'im_nicola': .5, 'bm_fable': .5}, .87, .9), 'hugo': ({'im_nicola': .5, 'hm_psi': .5}, .97, 1.18), 'alexm': ({'im_nicola': .5, 'am_michael': .5}, .97, 1.04)},
}

def misturadas():
    """voices.bin com cada mistura gravada no lugar de uma voz que não usamos; devolve o arquivo e o número de cada mistura"""
    import tempfile
    v = np.fromfile(acha('kokoro-multi-lang-v1_0') + 'voices.bin', np.float32).reshape(-1, 510, 256).copy(); original = v.copy(); onde = {}; livre = 37
    for l in ELENCO:
        for q, (voz, _, _) in ELENCO[l].items():
            if isinstance(voz, dict):
                v[livre] = sum(original[KOKORO.index(n)] * w for n, w in voz.items()); onde[l, q] = livre; livre += 1
                if livre == len(v): livre = 0  # as primeiras vozes também estão livres depois de copiadas
    f = tempfile.NamedTemporaryFile(suffix='.bin', delete=False); v.tofile(f); f.close(); return f.name, onde

VOZES_BIN, ONDE = misturadas()
def voz_de(l, q):
    """(motor, número da voz, velocidade, tom)"""
    voz, vel, tom = ELENCO[l][q]
    if isinstance(voz, dict): return pega('k' + l, lambda: kokoro(l)), ONDE[l, q], vel, tom
    nome, _, n = voz.partition(':'); arq = {'siwis': 'siwis-medium', 'upmc': 'upmc-medium'}[nome]
    return pega(nome, lambda: piper(f'vits-piper-fr_FR-{arq}')), int(n or 0), vel, tom

def simples(t, l):
    t = re.sub(r'(\d+)\s*[h:]\s*(\d+)', r'\1 ' + ('heures' if l == 'fr' else 'e') + r' \2', t.lower().replace('€', ' euro '))
    t = re.sub(r'\d+', lambda m: ' ' + num2words(int(m[0]), lang=l) + ' ', t).replace('œ', 'oe')
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c))
    return re.sub(r'[^a-z]', '', t).replace('euros', 'euro')

def nota(a, sr, texto, l):
    r = pega('ouve-' + l, lambda: ouvinte(l)); z = np.zeros(int(sr * .5), np.float32); s = r.create_stream(); s.accept_waveform(sr, np.concatenate([z, a, z]).astype(np.float32)); r.decode_stream(s)
    x, y = simples(texto, l), simples(s.result.text, l)
    return difflib.SequenceMatcher(None, x, y, autojunk=False).ratio() if x else 1, s.result.text.strip()

def apara(a, sr):
    j = sr // 100; e = np.array([np.sqrt((a[i:i + j] ** 2).mean()) for i in range(0, len(a) - j, j)]); v = np.where(e > max(.004, e.max() * .02))[0]
    a = a[max(0, v[0] * j - sr // 25):min(len(a), (v[-1] + 1) * j + sr // 10)]
    f = min(len(a) // 4, sr // 100); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
    forte = e[e > e.max() * .1]; return a * min(.12 / np.sqrt((forte ** 2).mean()), .95 / abs(a).max())

os.makedirs(SAIDA, exist_ok=True)
falas = json.load(open(FALAS))[PARTE::TOTAL]; notas = []
for x in falas:
    mp3, meta = f"{SAIDA}/{x['k']}.mp3", f"{SAIDA}/{x['k']}.json"
    if os.path.exists(meta) and os.path.getsize(mp3): continue
    l, t = x['l'], x['t']; dito = t if t[-1] in '.!?,' else t + '.'; motor, voz, vel, tom = voz_de(l, x['g']); melhor = None
    curto = [t[0].upper() + t[1:] + ' !'] if len(t) < 9 and t[-1] not in '.!?,' else []
    for n, (d, k) in enumerate([(dito, 1), *((c, 1) for c in curto), (dito, .88), (dito, .78)]):
        r = motor.generate(d, sid=voz, speed=vel * k)
        if not len(r.samples): continue
        a = apara(np.array(r.samples, dtype=np.float32), r.sample_rate); s, ouvido = nota(a, r.sample_rate, t, l)
        if melhor is None or s > melhor[0] + .03: melhor = (s, ouvido, a, r.sample_rate, n)
        if s >= .9: break
    s, ouvido, a, sr, n = melhor
    filtro = f'aresample={TAXA}' if tom == 1 else f'asetrate={round(sr * tom)},aresample={TAXA},atempo={1 / tom:.4f}'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', filtro, '-c:a', 'libmp3lame', '-b:a', '32k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3', mp3], input=a.astype(np.float32).tobytes(), check=True)
    json.dump({**x, 'nota': round(s, 3), 'ouvido': ouvido, 'tentativa': n}, open(meta, 'w'), ensure_ascii=False)
print('parte', PARTE, 'pronta')
