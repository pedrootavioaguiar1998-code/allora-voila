# Allora, Voilà

*Allora* é o "então" dos italianos e *voilà* é o "pronto!" dos franceses.

Aplicativo em português para aprender francês e italiano de viagem em 30 dias, começando do zero.

## O que tem

- **30 dias de lições** com as mesmas situações nos dois idiomas: cumprimentar, pedir no café, hotel, trem, farmácia, emergência. São 306 frases em cada idioma, com áudio, pronúncia escrita para brasileiros e revisão espaçada.
- **Cinema**: duas pessoas conversam em uma cena animada. Primeiro você só escuta, depois responde o que entendeu e então revê com legenda. Há uma cena por dia e uma novelinha de 10 episódios.
- **Monte a sua cena**: escolha o lugar, os personagens e o assunto e assista ao diálogo.
- **Conversa**: você assume um dos papéis do diálogo, em três níveis (escolher, montar ou falar).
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

- O áudio usa as vozes do próprio aparelho. Se não sair som, instale as vozes de francês e italiano nas configurações de fala do sistema. Sem elas, o texto aparece no lugar do som.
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
| `js/voz.js` | Fala, escuta e números por extenso |
| `js/app.js` | Progresso, telas e lições |
| `js/palco.js` | Cinema, montagem de cenas e conversa |
| `js/jogos.js` | Jogos e inicialização |

Cada frase é uma linha: `português|francês|como se lê|italiano|como se lê`. Corrija textos à vontade, mas acrescente linhas novas só no fim de cada dia, porque a posição identifica a frase no progresso salvo.

Ao publicar uma versão nova, aumente o número de `CACHE` em `sw.js`.

## Licenças

A fonte [Jost](https://github.com/indestructible-type/Jost) é distribuída sob a SIL Open Font License 1.1 (texto em `fonts/OFL.txt`). As ilustrações foram desenhadas para este projeto.
