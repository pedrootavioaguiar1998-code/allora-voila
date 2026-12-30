"""Junta os MP3 de tools/gravar.py em pacotes (som/) e escreve o índice js/sons.js.

Uso: python tools/juntar.py falas.json PASTA_DOS_CLIPES
O nome de cada pacote leva o resumo do conteúdo, para o navegador nunca misturar áudio antigo com índice novo.
"""
import collections, hashlib, json, os, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
b36 = lambda n: (b36(n // 36) if n >= 36 else '') + '0123456789abcdefghijklmnopqrstuvwxyz'[n % 36]
pacotes = collections.defaultdict(list)
for x in json.load(open(sys.argv[1])): pacotes[x['pac']].append(x['k'])
os.makedirs(f'{RAIZ}/som', exist_ok=True); novos, linhas = set(), []
for p, chaves in pacotes.items():
    partes = [open(f'{sys.argv[2]}/{k}.mp3', 'rb').read() for k in chaves]; tudo = b''.join(partes)
    nome = f'{p}.{hashlib.sha256(tudo).hexdigest()[:8]}.mp3'; novos.add(nome)
    open(f'{RAIZ}/som/{nome}', 'wb').write(tudo)
    linhas.append(f"'{p}':{{a:'som/{nome}',n:{len(tudo)},i:'{' '.join(k + ':' + b36(len(b)) for k, b in zip(chaves, partes))}'}}")
for f in os.listdir(f'{RAIZ}/som'):
    if f.endswith('.mp3') and f not in novos: os.remove(f'{RAIZ}/som/{f}')
open(f'{RAIZ}/js/sons.js', 'w').write('/* Gerado por tools/juntar.py. a = arquivo, n = bytes, i = código da fala:tamanho (base 36). */\nconst SONS = {\n' + ',\n'.join(linhas) + '\n};\n')
print(len(linhas), 'pacotes', sum(os.path.getsize(f'{RAIZ}/som/{f}') for f in novos) // 1000, 'KB')
