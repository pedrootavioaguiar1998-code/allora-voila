# Allora, Voilà

*Allora* é o "então" dos italianos e *voilà* é o "pronto!" dos franceses.

Aplicativo em português para aprender francês e italiano de viagem em 30 dias, começando do zero.

## O que tem

- **30 dias de lições** com as mesmas situações nos dois idiomas: cumprimentar, pedir no café, hotel, trem, farmácia, emergência. São 306 frases em cada idioma, com áudio, pronúncia escrita para brasileiros e revisão espaçada.
- **Cinema**: duas pessoas conversam em uma cena animada, cada personagem com a sua voz e os seus gestos. Primeiro você só escuta, depois responde o que entendeu e então revê com legenda. Há uma cena por dia e uma novelinha de 10 episódios.
- **Monte a sua cena**: escolha o lugar, os personagens e o assunto e assista ao diálogo.
- **Conversa**: você assume um dos papéis do diálogo, em três níveis (escolher, montar ou falar).
- **Quiz**: cinco perguntas de ouvir e escolher, ou cinco frases para dizer em voz alta. No quiz de fala, as palavras que não deram para entender aparecem sublinhadas. Depois de cada cena do Cinema há um quiz só dela.
- **Jogos**: francês ou italiano, quanto custa, painel da estação e pares contra o relógio.
- **Bolso**: todas as frases, placas e cardápio para consultar na viagem, com botão para mostrar em letra grande.
- **Passaporte**: carimbos por semana, calendário e ajustes.

## Rodar no computador

Não há nada para instalar nem compilar. Na pasta do projeto:

```
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Publicar no GitHub Pages

1. No repositório, abra **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Selecione a branch `main`, a pasta `/ (root)` e salve.

Depois que a página é aberta uma vez com internet, ela também funciona offline. No celular, use **Adicionar à tela de início** no menu do navegador para instalar.

## Voz e microfone

- As falas são gravadas e ficam na pasta `som/`. Cada um dos 12 personagens tem uma voz própria em cada idioma, e as frases das lições têm outra. Por isso tocam em qualquer aparelho, mesmo sem voz de francês ou italiano instalada.
- As gravações já saem em ritmo tranquilo, com as consoantes realçadas. Na velocidade “tranquila” o som toca sem ser esticado, que é quando fica mais nítido.
- Só o que não tem gravação (cenas criadas pelo Claude, conversa livre e frases com o seu nome) usa a voz do aparelho.
- Para usar sem internet, abra **Passaporte > Baixar o áudio para usar sem internet**.
- O reconhecimento de fala depende do navegador. Onde ele não existe, dá para responder escrevendo.

## Progresso

No GitHub Pages, o progresso fica guardado só no navegador. Para passar para outro aparelho, use **Passaporte > Copiar meu progresso** e, no outro, **Colar progresso de outro aparelho**. Os dois progressos são somados, nada se perde.

Na versão aberta dentro do Claude, a conversa livre acontece no próprio aplicativo, o Claude também escreve cenas novas e o progresso acompanha a sua conta. Fora dela, a conversa livre abre um chat do Claude com as instruções prontas, e o resto funciona igual.

## Editar o conteúdo

| Arquivo | O que guarda |
| --- | --- |
| `js/frases.js` | As frases dos 30 dias e as dicas |
| `js/cenas.js` | Personagens, cenas dos dias e a novelinha |
| `js/extras.js` | Placas, cardápio, papéis da conversa livre, lugares e semanas |
| `js/arte.js` | Cartazes, cenários e bonecos desenhados em SVG |
| `js/anima.js` | Movimento dos bonecos: gestos, expressões, passos e boca no ritmo da voz |
| `js/voz.js` | Fala, escuta e números por extenso |
| `js/sons.js` | Índice das gravações, gerado por `tools/juntar.py` |
| `js/app.js` | Progresso, telas e lições |
| `js/palco.js` | Palco e câmera do Cinema, montagem de cenas e conversa |
| `js/quiz.js` | Quiz rápido, quiz de fala e quiz da cena |
| `js/jogos.js` | Jogos e inicialização |

Cada frase é uma linha: `português|francês|como se lê|italiano|como se lê`. Corrija textos à vontade, mas acrescente linhas novas só no fim de cada dia, porque a posição identifica a frase no progresso salvo.

Se mudar uma frase, ela passa a usar a voz do aparelho até ser gravada de novo. Para gravar: liste as falas com `tools/falas.js`, grave com `tools/gravar.py` e junte com `tools/juntar.py`. O começo de cada arquivo explica o uso, e a voz de cada personagem está em `ELENCO`, dentro de `tools/gravar.py`.

O gesto de cada fala é escolhido pela tradução em português: a lista `SINAIS`, em `js/anima.js`, liga palavras a gestos ("obrigado" faz a mão no peito, uma pergunta em italiano faz a mão em pinça).

Ao publicar uma versão nova, aumente o número de `CACHE` em `sw.js`.

## Licenças

A fonte [Jost](https://github.com/indestructible-type/Jost) é distribuída sob a SIL Open Font License 1.1 (texto em `fonts/OFL.txt`). As ilustrações foram desenhadas para este projeto.

As gravações foram sintetizadas com:

- [Piper](https://github.com/rhasspy/piper), voz *siwis*, treinada com o [SIWIS French Speech Synthesis Database](https://datashare.ed.ac.uk/handle/10283/2353) (CC BY 4.0)
- [Piper](https://github.com/rhasspy/piper), voz *upmc*, treinada com o [corpus UPMC](https://github.com/marytts/upmc-pierre-data) (CC BY-SA 4.0)
- [Kokoro](https://github.com/hexgrad/kokoro) 82M, com misturas das vozes do modelo (Apache 2.0)
