"""Grava as falas listadas por tools/falas.js e confere cada uma com reconhecimento de voz.

Uso: python tools/gravar.py falas.json PASTA_DOS_MODELOS PASTA_DE_SAIDA [parte total]
Modelos: baixe e descompacte na mesma pasta, das versões "tts-models" e "asr-models" de github.com/k2-fsa/sherpa-onnx:
  vits-piper-fr_FR-siwis-medium, vits-piper-fr_FR-upmc-medium, kokoro-multi-lang-v1_0, sherpa-onnx-whisper-base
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
    m = so.OfflineTtsKokoroModelConfig(model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data', lexicon=f'{d}lexicon-us-en.txt,{d}lexicon-zh.txt', lang=lang)
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=m, num_threads=1)))

def ouvinte(lang):
    d = acha('sherpa-onnx-whisper-base')
    return so.OfflineRecognizer.from_whisper(encoder=d + 'base-encoder.int8.onnx', decoder=d + 'base-decoder.int8.onnx', tokens=d + 'base-tokens.txt', language=lang, task='transcribe', num_threads=1)

feitos = {}
def pega(chave, faz):
    if chave not in feitos: feitos[chave] = faz()
    return feitos[chave]
SIWIS = lambda: pega('siwis', lambda: piper('vits-piper-fr_FR-siwis-medium'))
UPMC = lambda: pega('upmc', lambda: piper('vits-piper-fr_FR-upmc-medium'))
KFR = lambda: pega('kfr', lambda: kokoro('fr'))
KIT = lambda: pega('kit', lambda: kokoro('it'))

# (motor, voz, velocidade), em ordem de preferência; tom < 1 deixa a voz mais grave
VOZES = {
    ('fr', 'f'): (1, [(SIWIS, 0, 1), (SIWIS, 0, .9), (KFR, 30, .95), (SIWIS, 0, .8)]),
    ('fr', 'f2'): (1, [(UPMC, 0, .95), (UPMC, 0, .85), (UPMC, 0, 1.05)]),
    ('fr', 'm'): (1, [(UPMC, 1, .95), (UPMC, 1, .85), (UPMC, 1, 1.05)]),
    ('fr', 'm2'): (.88, [(UPMC, 1, .95), (UPMC, 1, .85), (UPMC, 1, 1.05)]),
    ('it', 'f'): (1, [(KIT, 35, 1), (KIT, 35, .9), (KIT, 35, .8)]),
    ('it', 'f2'): (.89, [(KIT, 35, 1), (KIT, 35, .9), (KIT, 35, .8)]),
    ('it', 'm'): (1, [(KIT, 36, 1), (KIT, 36, .9), (KIT, 36, .8)]),
    ('it', 'm2'): (.88, [(KIT, 36, 1), (KIT, 36, .9), (KIT, 36, .8)]),
}

def simples(t, l):
    t = re.sub(r'(\d+)\s*[h:]\s*(\d+)', r'\1 ' + ('heures' if l == 'fr' else 'e') + r' \2', t.lower().replace('€', ' euro '))
    t = re.sub(r'\d+', lambda m: ' ' + num2words(int(m[0]), lang=l) + ' ', t).replace('œ', 'oe')
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c))
    return re.sub(r'[^a-z]', '', t).replace('euros', 'euro')

def nota(a, sr, texto, l):
    r = pega('ouve-' + l, lambda: ouvinte(l)); s = r.create_stream(); s.accept_waveform(sr, a); r.decode_stream(s)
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
    l, t = x['l'], x['t']; dito = t if t[-1] in '.!?,' else t + '.'; tom, tentativas = VOZES[l, x['g']]; melhor = None
    for n, (motor, voz, vel) in enumerate(tentativas):
        r = motor().generate(dito, sid=voz, speed=vel)
        if not len(r.samples): continue
        a = apara(np.array(r.samples, dtype=np.float32), r.sample_rate); s, ouvido = nota(a, r.sample_rate, t, l)
        if melhor is None or s > melhor[0] + .03: melhor = (s, ouvido, a, r.sample_rate, n)
        if s >= .9: break
    s, ouvido, a, sr, n = melhor
    filtro = f'aresample={TAXA}' if tom == 1 else f'asetrate={round(sr * tom)},aresample={TAXA},atempo={1 / tom:.4f}'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', filtro, '-c:a', 'libmp3lame', '-b:a', '32k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3', mp3], input=a.astype(np.float32).tobytes(), check=True)
    json.dump({**x, 'nota': round(s, 3), 'ouvido': ouvido, 'tentativa': n}, open(meta, 'w'), ensure_ascii=False)
print('parte', PARTE, 'pronta')
