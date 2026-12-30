/* Estado, progresso, telas principais e lições. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mist = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sorteia = (a, n) => mist(a).slice(0, n);
const espera = ms => new Promise(r => setTimeout(r, ms));
const hoje = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const NOME = { fr: 'francês', it: 'italiano' }, OUTRO = { fr: 'it', it: 'fr' };

/* ---------- progresso ---------- */
const CHAVE = 'allora-voila.v1', CHAVE_ANTIGA = 'bonjour-ciao.v1'; /* nome anterior do app: aproveita o progresso salvo */
const vazio = () => ({ v: 1, zer: 0, cfg: { lang: 'fr', gen: '', nome: '', vel: .9, pron: true, som: true, viagem: '', voz: 'auto', ts: 0 }, it: {}, dia: { fr: {}, it: {} }, nov: { fr: {}, it: {} }, log: {}, fav: {}, rec: {} });
let S = vazio();
const completa = o => { const v = vazio(); return { ...v, ...o, cfg: { ...v.cfg, ...o?.cfg }, dia: { ...v.dia, ...o?.dia }, nov: { ...v.nov, ...o?.nov } }; };
try { const g = localStorage.getItem(CHAVE) || localStorage.getItem(CHAVE_ANTIGA); if (g) S = completa(JSON.parse(g)); } catch {}

/* Junta dois progressos sem perder nada: vale sempre o registro mais recente de cada item */
function junta(a, b) {
  a = completa(a); b = completa(b);
  if (a.zer != b.zer) { const novo = a.zer > b.zer ? a : b, velho = novo === a ? b : a; velho.log = {}; velho.fav = {}; velho.rec = {}; velho.it = Object.fromEntries(Object.entries(velho.it).filter(([, x]) => x[2] > novo.zer)); for (const k of ['dia', 'nov']) for (const l of ['fr', 'it']) velho[k][l] = Object.fromEntries(Object.entries(velho[k][l]).filter(([, x]) => (x.ts || 0) > novo.zer)); }
  const r = completa({ zer: Math.max(a.zer, b.zer), cfg: a.cfg.ts >= b.cfg.ts ? a.cfg : b.cfg });
  r.it = { ...a.it }; for (const k in b.it) if (!r.it[k] || b.it[k][2] > r.it[k][2]) r.it[k] = b.it[k];
  for (const k of ['dia', 'nov']) for (const l of ['fr', 'it']) { r[k][l] = { ...a[k][l] }; for (const n in b[k][l]) { const x = r[k][l][n] || {}, y = b[k][l][n]; r[k][l][n] = { f: x.f || y.f || 0, a: x.a || y.a || 0, c: Math.max(x.c || 0, y.c || 0), ts: Math.max(x.ts || 0, y.ts || 0) }; } }
  r.log = { ...a.log }; for (const d in b.log) { const x = r.log[d] || {}, y = b.log[d]; r.log[d] = { fr: Math.max(x.fr || 0, y.fr || 0), it: Math.max(x.it || 0, y.it || 0) }; }
  r.fav = { ...b.fav, ...a.fav }; r.rec = { ...a.rec }; for (const k in b.rec) r.rec[k] = Math.max(r.rec[k] || 0, b.rec[k]);
  return r;
}
let docNuvem = null, nuvemT, nuvemOcupada = false;
function salva() {
  try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch {}
  if (docNuvem) { clearTimeout(nuvemT); nuvemT = setTimeout(sobe, 1500); }
}
async function sobe() {
  if (!docNuvem) return; if (nuvemOcupada) { nuvemT = setTimeout(sobe, 1500); return; }
  nuvemOcupada = true; try { await docNuvem.set({ j: JSON.stringify(S), ts: Date.now() }); } catch {} nuvemOcupada = false;
}
let IA = null;
async function ligaClaude() {
  const c = window.claude; if (!c?.use) return;
  c.use('tts').then(t => { Voz.claude = t || null; Voz.preferClaude = S.cfg.voz == 'claude'; }).catch(() => {});
  c.use('sample').then(s => { IA = s || null; if (IA) pinta(); }).catch(() => {});
  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/progresso'), s = await doc.get();
    if (!s.exists && s.metadata?.fromCache) return;
    if (s.exists) { S = junta(S, JSON.parse(s.data().j)); prepara(); if (!$('.tela')) pinta(); }
    docNuvem = doc; salva();
  } catch {}
}
const conta = (l, n = 1) => { const d = hoje(); (S.log[d] ||= {})[l] = (S.log[d][l] || 0) + n; };
const marcaDia = (tipo, l, n, o) => { const x = S[tipo][l][n] ||= {}; for (const k in o) x[k] = Math.max(x[k] || 0, o[k]); x.ts = Date.now(); salva(); };

/* ---------- textos ---------- */
const tipo = s => s.replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’').replace(/ ([?!:;])/g, '\u00a0$1');
const aplica = (s, l, g = S.cfg.gen || 'm', g2) => tipo(s.replace(/\{([^/}]*)\/([^}]*)\}/g, (_, m, f) => g == 'f' ? f : m).replace(/\[([^/\]]*)\/([^\]]*)\]/g, (_, m, f) => g2 == 'f' ? f : m).replace(/<([^~>]*)~([^>]*)>/g, (_, a, b) => l == 'fr' ? a : b).replace(/@/g, () => S.cfg.nome || 'Alex'));
let F = {}, IDS = [];
function linhas(txt, pre) { return txt.trim().split('\n').map((l, j) => [pre + '.' + (j + 1), l.split('|')]); }
function prepara() {
  F = { fr: {}, it: {} }; IDS = [];
  const poe = (id, c, dia) => { IDS.push(id); for (const l of ['fr', 'it']) { const k = l == 'fr' ? 1 : 3; F[l][id] = { id, dia, pt: aplica(c[0], l), t: aplica(c[k], l), pr: aplica(c[k + 1], l).replace(/’/g, "'") }; } };
  DIAS.forEach((d, i) => linhas(d.f, i + 1).forEach(([id, c]) => poe(id, c, i + 1)));
  linhas(PLACAS, 'p').forEach(([id, c]) => poe(id, c, 0)); linhas(CARDAPIO, 'c').forEach(([id, c]) => poe(id, c, 0));
  document.body.dataset.lang = S.cfg.lang; Voz.preferClaude = S.cfg.voz == 'claude';
}
const doDia = n => IDS.filter(i => i.startsWith(n + '.'));
const L = () => S.cfg.lang;
const adiantaFrases = (l, ids) => Voz.adianta(l, ids.filter(id => F[l][id]).map(id => ['f', F[l][id].t]));
const diz = (id, l = L(), lento) => Voz.falar(F[l][id].t, l, { vel: lento ? .6 : S.cfg.vel });

/* ---------- repetição espaçada ---------- */
const PASSOS = [1, 1, 3, 7, 14, 30];
function memoriza(l, id, certo) {
  const k = l + ':' + id, x = S.it[k] || [0, 0, 0], cx = certo ? Math.min(5, x[0] + 1) : Math.max(0, x[0] - 2);
  S.it[k] = [cx, hoje() + PASSOS[cx], Date.now()];
}
const vencidas = l => Object.entries(S.it).filter(([k, x]) => k.startsWith(l + ':') && x[1] <= hoje() && F[l][k.slice(3)]).sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1]).map(([k]) => k.slice(3));
const aprendidas = l => Object.keys(S.it).filter(k => k.startsWith(l + ':')).map(k => k.slice(3)).filter(id => F[l][id]);
const pronto = (l, n) => { const x = S.dia[l][n]; return !!(x && x.f && x.a && x.c); };
const feitos = l => DIAS.filter((_, i) => pronto(l, i + 1)).length;
const proximo = l => { for (let i = 1; i <= 30; i++) if (!pronto(l, i)) return i; return 30; };
const semDe = n => SEMANAS.findIndex(s => n >= s.de && n <= s.ate);
function sequencia() { let d = hoje(), n = 0; if (!S.log[d]) d--; while (S.log[d]) { n++; d--; } return n; }

/* ---------- telas ---------- */
let escolhido = { fr: 0, it: 0 }, busca = '', aberto = '', aba = 'hoje';
const ABAS = [['hoje', 'Hoje', 'casa'], ['cinema', 'Cinema', 'filme'], ['conversa', 'Conversa', 'fala'], ['jogos', 'Jogos', 'jogo'], ['bolso', 'Bolso', 'bolso']];
const VISTAS = {
  hoje() {
    const l = L(), n = escolhido[l] || proximo(l), d = DIAS[n - 1], s = semDe(n), W = SEMANAS[s], x = S.dia[l][n] || {}, rev = vencidas(l).length, tot = feitos(l), o = OUTRO[l];
    const passo = !x.f ? 'f' : !x.a ? 'a' : !x.c ? 'c' : '';
    const P = [['f', 'licao', 'som', 'Frases', `${doDia(n).length} novas, com exercícios`], ['a', 'assistirDia', 'filme', 'Assista', 'Uma cena animada para entender de ouvido'], ['c', 'papelDia', 'fala', 'Sua vez', 'Faça o seu papel na mesma cena']];
    const faltaV = S.cfg.viagem ? Math.round((new Date(S.cfg.viagem + 'T12:00') - new Date().setHours(12, 0, 0, 0)) / 864e5) : null;
    return `<section class="heroi"><div class="heroi-t"><h1>Dia ${n}: ${esc(d.n)}</h1><p>Semana ${s + 1}, em ${W[l]}. ${W.d}.</p>
      ${sessaoSalva() ? `<button class="cta" data-a="retomar">${ic('play')}Continuar de onde parei</button>` : passo ? `<button class="cta" data-a="${P.find(p => p[0] == passo)[1]}" data-v="${n}">${ic('play')}${passo == 'f' ? 'Começar o dia' : passo == 'a' ? 'Assistir à cena' : 'Fazer o meu papel'}</button>` : `<button class="cta" data-a="verDia" data-v="${Math.min(30, n + 1)}">${ic('vai')}Ir para o dia ${Math.min(30, n + 1)}</button>`}
      <p class="peq">${tot} de 30 dias completos em ${NOME[l]}${sequencia() > 1 ? `, ${sequencia()} dias seguidos treinando` : ''}${faltaV > 0 ? `. Faltam ${faltaV} dias para a viagem` : ''}.</p></div>${cartaz(W[l])}</section>
      <section class="faixa passos">${P.map(([k, a, i, t, sub]) => `<button class="passo${x[k] ? ' feito' : k == passo ? ' vez' : ''}" data-a="${a}" data-v="${n}">${ic(i, 'g')}<span><b>${t}</b><small>${sub}</small></span>${x[k] ? ic('ok', 'g') : ic('vai')}</button>`).join('')}</section>
      <section class="faixa"><h2>Um quiz de um minuto</h2>${botoesQuiz()}</section>
      <section class="faixa dupla"><div class="rev"><h2>${rev ? `${rev} ${rev == 1 ? 'frase' : 'frases'} para revisar` : 'Revisão em dia'}</h2><p>${rev ? 'Elas voltam na hora em que você está prestes a esquecer. É isso que fixa.' : 'As frases que você aprender voltam aqui em 1, 3, 7, 14 e 30 dias.'}</p>${rev ? `<button class="bot" data-a="revisar">Revisar agora</button>` : ''}</div>
      <div class="dica"><h2>${l == 'fr' ? 'Na França' : 'Na Itália'}</h2><p>${esc(aplica(d['t' + l[0]], l))}</p></div></section>
      <section class="faixa ritmo"><div><h2>Um idioma de cada vez</h2><p>Faça 15 minutos de um pela manhã e 15 do outro à noite. Azul é francês, vermelho é italiano: a cor ajuda a cabeça a não misturar.</p></div>${equilibrio()}<button class="bot claro" data-a="lang" data-v="${o}">Ir para o dia ${proximo(o)} de ${NOME[o]}</button></section>
      <section class="faixa trilha"><h2>A viagem em 30 dias</h2>${SEMANAS.map((w, i) => `<div class="semana"><div class="sem-c">${cartaz(w[l])}<div><h3>${w[l]}</h3><p>${w.t}</p></div></div><div class="linha" style="--n:${w.ate - w.de + 1}">${faz(w.ate - w.de + 1, j => { const k = w.de + j, f = pronto(l, k), y = S.dia[l][k]; return `<button class="est${f ? ' f' : y ? ' m' : ''}${k == n ? ' at' : ''}" data-a="verDia" data-v="${k}" aria-label="Dia ${k}: ${esc(DIAS[k - 1].n)}${f ? ', completo' : ''}"><i>${f ? ic('ok') : k}</i><span>${esc(DIAS[k - 1].n)}</span></button>`; })}</div></div>`).join('')}</section>`;
  },
  cinema() {
    const l = L();
    return `<section class="topo"><h1>Cinema</h1><p>Duas pessoas conversam e você só escuta. Depois responde o que entendeu e revê a cena com legenda.</p></section>
      <section class="faixa"><h2>A mala trocada, novelinha em 10 episódios</h2><div class="filmes">${NOVELA.map((c, i) => `<button class="filme" data-a="assistirNov" data-v="${i + 1}">${miniCena(c.s, l, i % 4, c.a, c.b, atendeNov(c))}<span><b>${i + 1}. ${esc(c.t)}</b><small>${esc(c.r)}</small></span>${S.nov[l][i + 1]?.a ? `<em>${ic('ok')}</em>` : ''}</button>`).join('')}</div></section>
      <section class="faixa montar"><h2>Monte a sua cena</h2>${montador()}</section>
      <section class="faixa"><h2>Cenas dos 30 dias</h2><div class="lista">${CENAS.map((c, i) => linhaCena(c, i, 'assistirDia', S.dia[l][i + 1]?.a)).join('')}</div></section>`;
  },
  conversa() {
    const l = L();
    return `<section class="topo"><h1>Conversa</h1><p>Aqui você responde. Comece escolhendo a frase certa, depois monte, depois fale de cabeça.</p></section>
      <section class="faixa"><h2>Conversa livre ${IA ? '' : 'com o Claude'}</h2><p class="lar">${IA ? 'Fale o que quiser. O Claude faz o outro papel, responde curto e corrige seus erros em português.' : 'Escolha um papel. Abre uma conversa no Claude já com as instruções prontas; no aplicativo do Claude dá até para fazer por voz.'}</p><div class="papeis">${PAPEIS.map(p => `<${IA ? `button data-a="livre" data-v="${p.id}"` : `a href="https://claude.ai/new?q=${encodeURIComponent(convite(p, l))}" target="_blank" rel="noopener"`} class="papel">${rosto(p.a)}<span><b>${p.t}</b><small>${p.d}</small></span></${IA ? 'button' : 'a'}>`).join('')}</div></section>
      <section class="faixa"><h2>Sua vez na cena</h2><div class="lista">${CENAS.map((c, i) => linhaCena(c, i, 'papelDia', S.dia[l][i + 1]?.c, 1)).join('')}</div></section>`;
  },
  jogos() { return telaJogos(); },
  bolso() {
    return `<section class="topo"><h1>Bolso</h1><p>Todas as frases para consultar na viagem. Toque para ouvir ou mostre em letra grande para a pessoa ler.</p></section>
      <section class="faixa sos"><b>112</b><p>Emergência em qualquer país da União Europeia, de graça.</p><button class="bot claro" data-a="grupo" data-v="23">Frases de emergência</button></section>
      <section class="faixa"><label class="busca">${ic('busca')}<input id="busca" type="search" placeholder="Buscar: conta, banheiro, chave..." value="${esc(busca)}" autocomplete="off" aria-label="Buscar frase"></label><div id="achados">${listaBolso()}</div></section>`;
  },
  passaporte() {
    const l = L(), c = S.cfg;
    return `<section class="topo"><h1>Passaporte</h1><p>Um carimbo por semana completa em cada idioma.</p></section>
      <section class="faixa"><div class="carimbos">${['fr', 'it'].map(k => SEMANAS.map((w, i) => carimbo(k, i, Array.from({ length: w.ate - w.de + 1 }, (_, j) => pronto(k, w.de + j)).every(Boolean))).join('')).join('')}</div></section>
      <section class="faixa dupla"><div><h2>Onde você está</h2>${['fr', 'it'].map(k => `<div class="barra ${k}"><span>${NOME[k][0].toUpperCase() + NOME[k].slice(1)}</span><div><i style="width:${feitos(k) / .3}%"></i></div><b>${feitos(k)}/30</b></div>`).join('')}<p>${aprendidas('fr').length} frases de francês e ${aprendidas('it').length} de italiano na memória. ${sequencia()} ${sequencia() == 1 ? 'dia seguido' : 'dias seguidos'}.</p></div><div><h2>Últimos 30 dias</h2>${calendario()}</div></section>
      <section class="faixa ajustes"><h2>Ajustes</h2><form id="ajustes">
        <label>Seu nome nas cenas<input id="cfg-nome" maxlength="24" value="${esc(c.nome)}" placeholder="Alex" autocomplete="off"></label>
        <label>Você fala de si no<select id="cfg-gen"><option value="m"${c.gen != 'f' ? ' selected' : ''}>masculino (obrigado)</option><option value="f"${c.gen == 'f' ? ' selected' : ''}>feminino (obrigada)</option></select></label>
        <label>Data da viagem<input id="cfg-viagem" type="date" value="${esc(c.viagem)}"></label>
        <label>Velocidade da fala<select id="cfg-vel">${[[.7, 'bem devagar'], [.8, 'devagar'], [.9, 'tranquila'], [1, 'normal'], [1.15, 'rápida']].map(([v, t]) => `<option value="${v}"${c.vel == v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        ${Voz.claude ? `<label>Voz<select id="cfg-voz"><option value="auto"${c.voz != 'claude' ? ' selected' : ''}>gravada</option><option value="claude"${c.voz == 'claude' ? ' selected' : ''}>do Claude</option></select></label>` : ''}
        <label class="lig"><input id="cfg-pron" type="checkbox"${c.pron ? ' checked' : ''}> Mostrar como se lê</label><label class="lig"><input id="cfg-som" type="checkbox"${c.som ? ' checked' : ''}> Sons de acerto e erro</label></form>
        <div class="acoes"><button class="bot claro" data-a="testaVoz">${ic('som')}Testar a voz</button>${'serviceWorker' in navigator && navigator.serviceWorker.controller ? `<button class="bot claro" data-a="baixar">${ic('som')}Baixar o áudio para usar sem internet</button>` : ''}<button class="bot claro" data-a="copiar">${ic('copia')}Copiar meu progresso</button><button class="bot claro" data-a="colar">Colar progresso de outro aparelho</button><button class="bot claro" data-a="zerar">Apagar tudo</button></div><div id="aj-extra"></div></section>
      <section class="faixa leg"><h2>Como ler a pronúncia</h2><dl><dt>ü</dt><dd>boca de “u”, som de “i” (francês: tu, salut)</dd><dt>ö</dt><dd>boca de “o”, som de “ê” (je, deux)</dd><dt>ã ẽ õ</dt><dd>nasais, sem fechar com “m” no fim</dd><dt>r francês</dt><dd>raspado na garganta, como o “rr” carioca</dd><dt>MAIÚSCULA</dt><dd>sílaba forte em italiano; no francês a força fica sempre no fim</dd><dt>caf-FÉ</dt><dd>consoante dobrada em italiano: demore um pouco nela</dd></dl></section>`;
  }
};
const linhaCena = (c, i, a, feito, est) => `<button class="item" data-a="${a}" data-v="${i + 1}"><i>${i + 1}</i><span><b>${esc(c.t)}</b><small>${LUGARES[c.s]}, com ${ELENCO[c.n][L()]}</small></span>${est ? `<em class="est3">${faz(3, k => ic('estrela', k < (feito || 0) ? 'cheia' : ''))}</em>` : feito ? ic('ok', 'g') : ic('play')}</button>`;
function equilibrio() {
  let f = 0, i = 0; for (let d = hoje() - 6; d <= hoje(); d++) { f += S.log[d]?.fr || 0; i += S.log[d]?.it || 0; }
  const t = f + i, p = t ? Math.round(f / t * 100) : 50;
  return `<div class="equi"><div class="equi-b" role="img" aria-label="${t ? `francês ${p}%, italiano ${100 - p}%` : 'ainda sem treinos'}"><i style="flex:${Math.max(p, 4)}"></i><i style="flex:${Math.max(100 - p, 4)}"></i></div><p>${t ? `Nesta semana: ${p}% francês, ${100 - p}% italiano.` : 'O equilíbrio da sua semana aparece aqui.'}</p></div>`;
}
function calendario() {
  const h = hoje(); return `<div class="cal">${faz(30, i => { const d = h - 29 + i, x = S.log[d] || {}, dt = new Date(d * 864e5); return `<i class="${x.fr ? 'f' : ''}${x.it ? ' t' : ''}${d == h ? ' h' : ''}" title="${dt.getUTCDate()}/${dt.getUTCMonth() + 1}">${dt.getUTCDate()}</i>`; })}</div>`;
}
const itemFrase = id => { const x = F[L()][id], f = S.fav[id]; return `<div class="frase"><button class="tocar" data-a="diz" data-v="${id}" aria-label="Ouvir ${esc(x.t)}">${ic('som')}</button><div><small>${esc(x.pt)}</small><b lang="${L()}">${esc(x.t)}</b>${S.cfg.pron ? `<span>${esc(x.pr)}</span>` : ''}</div><button class="ico${f ? ' on' : ''}" data-a="fav" data-v="${id}" aria-label="Favorita" aria-pressed="${!!f}">${ic('estrela', f ? 'cheia' : '')}</button><button class="ico" data-a="mostrar" data-v="${id}" aria-label="Mostrar em letra grande">${ic('expande')}</button></div>`; };
function listaBolso() {
  const l = L(), b = normal(busca, 'x');
  if (b) { const r = IDS.filter(id => normal(F[l][id].pt + ' ' + F[l][id].t, 'x').includes(b)).slice(0, 60); return r.length ? r.map(itemFrase).join('') : '<p class="nada">Nada com essa palavra. Tente outra mais simples, como “trem” ou “conta”.</p>'; }
  const favs = Object.keys(S.fav).filter(id => S.fav[id] && F[l][id]);
  const G = [...(favs.length ? [['fav', 'Minhas favoritas', favs]] : []), ['p', 'Placas que você vai ver', IDS.filter(i => i.startsWith('p.'))], ['c', 'Decifrar o cardápio', IDS.filter(i => i.startsWith('c.'))], ...DIAS.map((d, i) => [String(i + 1), d.n, doDia(i + 1)])];
  return G.map(([k, t, ids]) => `<details class="grupo" data-g="${k}"${aberto == k ? ' open' : ''}><summary>${esc(t)}<small>${ids.length}</small></summary>${aberto == k ? ids.map(itemFrase).join('') : ''}</details>`).join('');
}
function pinta() {
  document.body.dataset.lang = L();
  $('#tudo').innerHTML = VISTAS[aba](); $('#tudo').dataset.aba = aba;
  $('#abas').innerHTML = ABAS.map(([k, t, i]) => `<a href="#${k}"${k == aba ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('');
  $('#troca').innerHTML = ['fr', 'it'].map(l => `<button data-a="lang" data-v="${l}" aria-pressed="${l == L()}">${l == 'fr' ? 'Français' : 'Italiano'}</button>`).join('');
  $('#sel').innerHTML = `<a class="ico" href="#passaporte" aria-label="Passaporte e ajustes"${aba == 'passaporte' ? ' aria-current="page"' : ''}>${ic('passa')}</a>`;
}
function rota() { const h = location.hash.slice(1); aba = VISTAS[h] ? h : 'hoje'; pinta(); scrollTo(0, 0); }

/* ---------- tela cheia ---------- */
let aoFechar = null, voltaFoco = null;
function tela(cls, html, fechar) {
  if (!$('.tela')) voltaFoco = document.activeElement; $('.tela')?.remove(); aoFechar = fechar || null;
  const d = document.createElement('div'); d.className = 'tela ' + cls; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.innerHTML = html; document.body.append(d); document.body.classList.add('preso'); return d;
}
function fecha() { Voz.parar(); Voz.paraDeOuvir(); const f = aoFechar; aoFechar = null; $('.tela')?.remove(); document.body.classList.remove('preso'); f?.(); pinta(); try { voltaFoco?.focus?.(); } catch {} }
const avisa = (t, ms = 4200) => { const a = $('#aviso'); a.textContent = t; a.classList.add('v'); clearTimeout(avisa.t); avisa.t = setTimeout(() => a.classList.remove('v'), ms); };
function checaVoz(l) { if (Voz.tem(l)) return; if (checaVoz.ok) return; checaVoz.ok = 1; avisa(`Este aparelho não tem voz em ${NOME[l]}. O texto aparece no lugar do som. Para ouvir, instale a voz nas configurações de fala do celular ou do computador.`, 8000); }

/* ---------- lições ---------- */
let ses = null;
const CHSES = 'allora-voila.licao';
const guardaSes = () => { try { ses ? localStorage.setItem(CHSES, JSON.stringify({ ...ses, ts: Date.now() })) : localStorage.removeItem(CHSES); } catch {} };
const sessaoSalva = () => { try { const s = JSON.parse(localStorage.getItem(CHSES)); return s && Date.now() - s.ts < 864e5 * 2 && s.i > 0 && s.i < s.q.length && s.lang == L() ? s : null; } catch { return null; } };
const palavras = t => t.replace(/\u00a0/g, ' ').split(/\s+/).filter(w => /[\p{L}\d]/u.test(w));
const opcoes = (l, id, pool, n = 4) => { const alvo = F[l][id], vistos = new Set([alvo.pt, alvo.t]); const o = []; for (const k of [...mist(pool), ...mist(IDS.filter(i => F[l][i].dia == alvo.dia)), ...mist(IDS)]) { const x = F[l][k]; if (o.length >= n - 1) break; if (vistos.has(x.pt) || vistos.has(x.t)) continue; vistos.add(x.pt); vistos.add(x.t); o.push(k); } return mist([id, ...o]); };
function exercicio(l, id, k, pool) {
  const n = palavras(F[l][id].t).length;
  if ((k == 'monta' || k == 'lacuna') && n < 3) k = 'digita'; if (k == 'digita' && n > 5) k = 'monta';
  return k == 'ouve' || k == 'escolhe' ? { k, id, ops: opcoes(l, id, pool) } : k == 'lacuna' ? lacuna(l, id, pool) : k == 'monta' ? monta(l, id, pool) : { k, id };
}
function monta(l, id, pool) { const p = palavras(F[l][id].t), ex = sorteia(pool.filter(i => i != id).flatMap(i => palavras(F[l][i].t)).filter(w => !p.some(q => normal(q, l) == normal(w, l))), p.length > 4 ? 2 : 3); return { k: 'monta', id, pecas: mist([...p, ...new Set(ex)]) }; }
function lacuna(l, id, pool) {
  const p = palavras(F[l][id].t), c = p.map((w, i) => [w, i]).filter(([w]) => normal(w, l).length > 2), [w, i] = sorteia(c.length ? c : p.map((w, i) => [w, i]), 1)[0], lim = x => x.replace(/[.,?!…]+$/g, '');
  const ex = [...new Set(mist([...pool, ...IDS.slice(0, 200)].filter(k => k != id).flatMap(k => palavras(F[l][k].t))).map(lim).filter(x => normal(x, l).length > 2 && !p.some(q => normal(q, l) == normal(x, l))).map(x => x.toLowerCase()))].slice(0, 3);
  return { k: 'lacuna', id, i, ops: mist([lim(w), ...ex]) };
}
function criaLicao(l, n) {
  const ids = doDia(n), q = [], fila = mist(['ouve', 'escolhe', 'fala']); let z = 0;
  for (let b = 0; b < ids.length; b += 4) { const g = ids.slice(b, b + 4); g.forEach(id => q.push({ k: 'apre', id })); mist(g).forEach(id => q.push(exercicio(l, id, fila[z++ % 3], ids))); }
  q.splice(Math.min(q.length, 16), 0, { k: 'pares', ids: sorteia(ids, 5) });
  mist(ids).slice(0, 8).forEach((id, i) => q.push(exercicio(l, id, ['monta', 'digita', 'lacuna', 'ouve'][i % 4], ids)));
  return { tipo: 'frases', lang: l, dia: n, q, i: 0, ok: 0, err: 0, mem: {}, nota: true };
}
function criaRevisao(l) {
  const ids = vencidas(l).slice(0, 15);
  return { tipo: 'revisao', lang: l, q: ids.map((id, i) => { const c = S.it[l + ':' + id][0]; return exercicio(l, id, c < 2 ? ['ouve', 'escolhe'][i % 2] : c < 3 ? ['monta', 'lacuna'][i % 2] : ['digita', 'diga'][i % 2], ids.length > 4 ? ids : IDS.slice(0, 100)); }), i: 0, ok: 0, err: 0, mem: {} };
}
function comecaLicao(s) {
  ses = s; checaVoz(s.lang);
  if (!S.cfg.gen) return perguntaGenero(() => { mostraPasso(); });
  mostraPasso();
}
function perguntaGenero(depois) {
  tela('licao', `<div class="corpo-l centro"><h2>Antes de começar</h2><p>Algumas frases mudam conforme quem fala. Como você fala de si?</p><div class="duas"><button class="op" data-g="m">Obrigado</button><button class="op" data-g="f">Obrigada</button></div><label class="campo">Seu nome, para usar nas cenas<input id="q-nome" maxlength="24" placeholder="Alex" autocomplete="off" value="${esc(S.cfg.nome)}"></label></div>`);
  $$('.tela [data-g]').forEach(b => b.onclick = () => { S.cfg.gen = b.dataset.g; S.cfg.nome = $('#q-nome').value.trim(); S.cfg.ts = Date.now(); salva(); prepara(); depois(); });
}
const barra = (i, n) => `<header class="cab-l"><button class="ico" data-a="fecharLicao" aria-label="Fechar">${ic('x')}</button><div class="trilho" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i><b style="left:${i / n * 100}%">${trenzinho}</b></div></header>`;
const botSom = id => `<div class="sons"><button class="tocar gr" data-a="diz" data-v="${id}" aria-label="Ouvir">${ic('som')}</button><button class="tocar" data-a="lento" data-v="${id}" aria-label="Ouvir devagar">${ic('lento')}</button></div>`;
const pron = x => S.cfg.pron ? `<p class="pron">${esc(x.pr)}</p>` : '';

function mostraPasso() {
  const s = ses; if (!s) return; if (s.i >= s.q.length) return fimLicao();
  guardaSes(); Voz.parar();
  const p = s.q[s.i], l = s.lang, x = p.id && F[l][p.id], mudo = !Voz.tem(l);
  adiantaFrases(l, s.q.slice(s.i, s.i + 6).map(q => q.id));
  let h = '', liga = () => {};
  if (p.k == 'apre') {
    const o = F[OUTRO[l]][p.id];
    h = `<p class="pt">${esc(x.pt)}</p><h2 class="alvo" lang="${l}">${esc(x.t)}</h2>${pron(x)}${botSom(p.id)}<details class="comp"><summary>Comparar com o ${NOME[OUTRO[l]]}</summary><p lang="${OUTRO[l]}">${esc(o.t)}</p><small>${esc(o.pr)}</small></details>${s.nota && s.i == 0 ? `<p class="nota">${esc(aplica(DIAS[s.dia - 1]['t' + l[0]], l))}</p>` : ''}`;
    liga = d => { rodape(d, 'Repita em voz alta', 'Continuar', () => { s.i++; mostraPasso(); }); diz(p.id, l); };
  } else if (p.k == 'ouve' || p.k == 'escolhe') {
    const ouve = p.k == 'ouve';
    h = `<h2 class="ped">${ouve ? (mudo ? 'O que quer dizer?' : 'O que você ouviu?') : 'Como se diz?'}</h2>${ouve ? (mudo ? `<p class="alvo" lang="${l}">${esc(x.t)}</p>` : botSom(p.id)) : `<p class="alvo">${esc(x.pt)}</p>`}<div class="ops">${p.ops.map((o, i) => `<button class="op" data-o="${o}"${ouve ? '' : ` lang="${l}"`}><kbd>${i + 1}</kbd>${esc(ouve ? F[l][o].pt : F[l][o].t)}</button>`).join('')}</div>`;
    liga = d => { if (ouve) diz(p.id, l); $$('.op', d).forEach(b => b.onclick = () => { if (d.dataset.fim) return; const c = b.dataset.o == p.id; b.classList.add(c ? 'certa' : 'errada'); if (!c) $(`.op[data-o="${p.id}"]`, d).classList.add('certa'); if (!ouve && c) diz(p.id, l); responde(d, c, p); }); };
  } else if (p.k == 'monta') {
    h = `<h2 class="ped">Monte a frase</h2><p class="alvo">${esc(x.pt)}</p><div class="monte" aria-live="polite"></div><div class="pecas">${p.pecas.map((w, i) => `<button class="peca" data-i="${i}" lang="${l}">${esc(w)}</button>`).join('')}</div>`;
    liga = d => ligaMonta(d, p.pecas, () => rodape(d, '', 'Conferir', () => { const t = $$('.monte .peca', d).map(b => b.textContent).join(' '); responde(d, normal(t, l) == normal(x.t, l), p); }, true));
  } else if (p.k == 'lacuna') {
    const w = palavras(x.t); h = `<h2 class="ped">Complete</h2><p class="pt">${esc(x.pt)}</p><p class="alvo" lang="${l}">${w.map((v, i) => i == p.i ? '<span class="vao">&nbsp;</span>' : esc(v)).join(' ')}</p><div class="ops">${p.ops.map((o, i) => `<button class="op" lang="${l}" data-o="${esc(o)}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
    liga = d => $$('.op', d).forEach(b => b.onclick = () => { if (d.dataset.fim) return; const c = normal(b.dataset.o, l) == normal(w[p.i], l); $('.vao', d).textContent = w[p.i]; b.classList.add(c ? 'certa' : 'errada'); if (!c) $$('.op', d).find(o => normal(o.dataset.o, l) == normal(w[p.i], l))?.classList.add('certa'); diz(p.id, l); responde(d, c, p); });
  } else if (p.k == 'digita') {
    h = `<h2 class="ped">Escreva em ${NOME[l]}</h2><p class="alvo">${esc(x.pt)}</p><form class="esc"><input id="resposta" lang="${l}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Sua resposta"><div class="acent">${(l == 'fr' ? 'é è ê à ç ô û' : 'è é à ò ù ì').split(' ').map(c => `<button type="button">${c}</button>`).join('')}</div></form><p class="aj">Acentos e pontuação não contam como erro.</p>`;
    liga = d => { const inp = $('#resposta', d), vai = () => { if (!inp.value.trim()) return inp.focus(); inp.disabled = true; diz(p.id, l); responde(d, parecido(inp.value, x.t, l) >= .88, p); }; $$('.acent button', d).forEach(b => b.onclick = () => { inp.setRangeText(b.textContent, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); }); $('form', d).onsubmit = e => { e.preventDefault(); if (!d.dataset.fim) vai(); }; rodape(d, '', 'Conferir', vai); inp.focus(); };
  } else if (p.k == 'fala' || p.k == 'diga') {
    const ve = p.k == 'fala'; h = `<h2 class="ped">${ve ? 'Leia em voz alta' : 'Diga em ' + NOME[l]}</h2><p class="${ve ? 'pt' : 'alvo'}">${esc(x.pt)}</p><p class="alvo${ve ? '' : ' oculto'}" lang="${l}">${esc(x.t)}</p>${ve ? pron(x) + botSom(p.id) : ''}<div class="falar"></div>`;
    liga = d => ligaFala(d, x, l, (c, pulou) => { $('.oculto', d)?.classList.remove('oculto'); pulou ? (s.i++, mostraPasso()) : responde(d, c, p); });
  } else if (p.k == 'pares') {
    const a = mist(p.ids), b = mist(p.ids);
    h = `<h2 class="ped">Ligue os pares</h2><div class="pares"><div>${a.map(i => `<button class="op" data-p="${i}">${esc(F[l][i].pt)}</button>`).join('')}</div><div>${b.map(i => `<button class="op" data-p="${i}" lang="${l}">${esc(F[l][i].t)}</button>`).join('')}</div></div>`;
    liga = d => ligaPares(d, l, () => { s.ok++; conta(l); toca(true); rodape(d, 'Todos certos', 'Continuar', () => { s.i++; mostraPasso(); }); });
  }
  const d = tela('licao', `${barra(s.i, s.q.length)}<div class="corpo-l k-${p.k}">${h}</div><footer class="rod"></footer>`, () => { ses = null; });
  d.dataset.lang = l; liga(d); if (p.k != 'digita') $('.op,.rod button,.tocar', d)?.focus({ preventScroll: true });
}
function ligaMonta(d, pecas, pronto) {
  const m = $('.monte', d);
  $$('.pecas .peca', d).forEach(b => b.onclick = () => { if (d.dataset.fim) return; const c = document.createElement('button'); c.className = 'peca'; c.lang = b.lang; c.textContent = b.textContent; b.disabled = true; c.onclick = () => { if (d.dataset.fim) return; b.disabled = false; c.remove(); }; m.append(c); });
  pronto();
}
function ligaPares(d, l, fim) {
  let sel = null, n = 0, tot = $$('.pares [data-p]', d).length / 2;
  $$('.pares .op', d).forEach(b => b.onclick = () => {
    if (b.lang) Voz.falar(b.textContent, l, { vel: S.cfg.vel });
    if (!sel || sel.parentNode == b.parentNode) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.p == b.dataset.p) { [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('certa'); x.disabled = true; }); sel = null; if (++n == tot) fim(); }
    else { const a = sel; [a, b].forEach(x => x.classList.add('errada')); a.classList.remove('sel'); sel = null; setTimeout(() => [a, b].forEach(x => x.classList.remove('errada')), 500); toca(false); }
  });
}
/* quais palavras da frase certa apareceram no que foi ouvido, na ordem */
function casaPalavras(dito, certa, l) {
  const alvo = palavras(certa).flatMap((w, i) => normal(w, l).split(' ').filter(Boolean).map(p => [p, i])), ouv = normal(dito, l).split(' ').filter(Boolean), igual = (a, b) => a == b || a.length > 3 && parecido(a, b, l) >= .7;
  const M = Array.from({ length: alvo.length + 1 }, () => new Array(ouv.length + 1).fill(0));
  for (let i = alvo.length - 1; i >= 0; i--) for (let j = ouv.length - 1; j >= 0; j--) M[i][j] = igual(alvo[i][0], ouv[j]) ? 1 + M[i + 1][j + 1] : Math.max(M[i + 1][j], M[i][j + 1]);
  const n = {}, t = {}; let i = 0, j = 0; alvo.forEach(([, k]) => t[k] = (t[k] || 0) + 1);
  while (i < alvo.length && j < ouv.length) if (igual(alvo[i][0], ouv[j]) && M[i][j] == 1 + M[i + 1][j + 1]) { n[alvo[i][1]] = (n[alvo[i][1]] || 0) + 1; i++; j++; } else M[i + 1][j] >= M[i][j + 1] ? i++ : j++;
  return palavras(certa).map((w, k) => [w, (n[k] || 0) >= (t[k] || 1) / 2]);
}
/* fala com correção. fim(certo, pulou). g = voz do modelo */
function ligaFala(d, x, l, fim, g = 'f') {
  const z = $('.falar', d); let tent = 0;
  const pinteDito = t => `<p class="ouvi" lang="${l}">${casaPalavras(t, x.t, l).map(([w, ok]) => `<span class="${ok ? 's' : 'n'}">${esc(w)}</span>`).join(' ')}</p>`, aMostra = () => !$('.oculto', d);
  /* sem reconhecimento de fala: a pessoa grava, compara com o modelo e decide */
  const semMic = () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { z.innerHTML = `<p class="aj">Microfone indisponível aqui. Diga a frase em voz alta e compare com o áudio.</p>`; return rodape(d, '', 'Já falei', () => { conta(l); fim(true, false); }); }
    z.innerHTML = `<button class="micro" aria-label="Gravar a minha voz">${ic('mic')}</button><p class="aj" aria-live="polite">Este aparelho não corrige a fala. Grave a sua voz e compare com o modelo.</p>`; rodape(d, '', 'Pular', () => fim(false, true), false, true);
    const m = $('.micro', z), aj = $('.aj', z);
    m.onclick = async () => {
      if (m.classList.contains('on')) return Voz.paraDeOuvir(); Voz.parar(); m.classList.add('on');
      try { const url = await Voz.gravaMinha(() => { aj.textContent = 'Gravando. Toque para parar.'; }); if (!document.contains(d) || d.dataset.fim) return; compara(url); }
      catch { if (document.contains(d)) { m.remove(); aj.textContent = 'O microfone está bloqueado. Diga a frase em voz alta e compare com o áudio.'; rodape(d, '', 'Já falei', () => { conta(l); fim(true, false); }); } }
    };
  };
  const compara = url => {
    $('.oculto', d)?.classList.remove('oculto');
    z.innerHTML = `<div class="acoes c"><button class="bot claro" id="g-eu">${ic('play')}Minha voz</button><button class="bot claro" id="g-ele">${ic('som')}Modelo</button><button class="bot claro" id="g-re">${ic('mic')}Gravar de novo</button></div>`;
    $('#g-eu', z).onclick = () => Voz.tocaMinha(url); $('#g-ele', z).onclick = () => Voz.falar(x.t, l, { vel: S.cfg.vel, g }); $('#g-re', z).onclick = semMic; Voz.tocaMinha(url);
    const r = $('.rod', d); r.className = 'rod par'; r.innerHTML = '<p>Ficou parecido?</p><div class="acoes"><button class="bot claro">Ainda não</button><button class="bot">Ficou bom</button></div>'; const [nao, sim] = $$('button', r); nao.onclick = () => fim(false); sim.onclick = () => fim(true);
  };
  if (!Voz.podeOuvir) return semMic();
  const pinta = (t, dito) => { z.innerHTML = `${dito && aMostra() ? pinteDito(dito) : ''}<button class="micro">${ic('mic')}</button><p class="aj" aria-live="polite">${t}</p>`; $('.micro', z).setAttribute('aria-label', 'Falar'); $('.micro', z).onclick = async () => {
    const m = $('.micro', z), a = $('.aj', z); if (m.classList.contains('on')) return Voz.paraDeOuvir(); m.classList.add('on'); a.textContent = 'Pode falar...';
    try {
      const alts = await Voz.ouvir(l, t => { a.textContent = t; }), [n, dito] = alts.map(t => [parecido(t, x.t, l), t]).sort((a, b) => b[0] - a[0])[0]; tent++; if (!document.contains(d) || d.dataset.fim) return;
      if (n >= .68) { z.innerHTML = pinteDito(dito) + `<p class="aj">${n > .92 ? 'Entendi tudo.' : 'Deu para entender. Capriche nas palavras sublinhadas.'}</p>`; fim(true); }
      else if (tent >= 3) { z.innerHTML = pinteDito(dito) + `<p class="aj">Ouvi: “${esc(dito)}”. ${x.id ? 'Essa volta na revisão.' : ''}</p>`; fim(false); }
      else pinta(`Ouvi: “${esc(dito)}”. Tente de novo, mais devagar.`, dito);
    } catch (e) { if (!document.contains(d)) return; e == 'bloqueado' ? semMic() : pinta('Não ouvi nada. Toque e fale perto do microfone.'); }
  }; };
  pinta('Toque no microfone e fale.'); rodape(d, '', 'Pular', () => fim(false, true), false, true);
}
function rodape(d, t, b, fn, quieto, fraco) { const r = $('.rod', d); r.className = 'rod'; r.innerHTML = `<p>${esc(t)}</p><button class="bot${fraco ? ' claro' : ''}">${esc(b)}</button>`; $('button', r).onclick = fn; }
const toca = c => S.cfg.som && bip(c ? [[660, 0, .12], [880, .09, .2]] : [[220, 0, .18]]);
function responde(d, certo, p) {
  if (d.dataset.fim) return; d.dataset.fim = 1; const s = ses, l = s.lang, x = F[l][p.id];
  toca(certo); conta(l); certo ? s.ok++ : s.err++;
  if (!(p.id in s.mem) || !certo) s.mem[p.id] = certo ? 1 : 0;
  if (!certo && !p.rep) s.q.push({ ...p, rep: 1, k: p.k, ...(p.ops && p.k != 'lacuna' ? { ops: mist(p.ops) } : {}) });
  const r = $('.rod', d); r.className = 'rod ' + (certo ? 'bom' : 'mal');
  r.innerHTML = `<div><b>${certo ? sorteia(l == 'fr' ? ['Parfait !', 'Très bien !', 'Bravo !', 'Super !'] : ['Perfetto!', 'Benissimo!', 'Bravo!', 'Ottimo!'], 1)[0] : 'Quase. O certo é:'}</b>${certo ? '' : `<p lang="${l}">${esc(x.t)}</p><small>${esc(x.pt)}</small>`}</div><button class="bot">Continuar</button>`;
  $('button', r).onclick = () => { s.i++; mostraPasso(); }; $('button', r).focus({ preventScroll: true }); salva();
}
function fimLicao() {
  const s = ses, l = s.lang; for (const id in s.mem) memoriza(l, id, s.mem[id]);
  if (s.tipo == 'frases') { doDia(s.dia).forEach(id => { if (!(id in s.mem)) memoriza(l, id, true); }); marcaDia('dia', l, s.dia, { f: 1 }); }
  const p = Math.round(s.ok / Math.max(1, s.ok + s.err) * 100), n = s.dia, tp = s.tipo; ses = null; guardaSes(); salva(); S.cfg.som && bip([[523, 0, .15], [659, .12, .15], [784, .24, .15], [1047, .36, .4]]);
  const d = tela('licao fim', `<div class="corpo-l centro"><div class="festa">${rosto(S.cfg.gen == 'f' ? 'alexf' : 'alexm')}${rosto(n ? CENAS[n - 1].n : 'theo', 'var(--acc)')}</div><h2>${tp == 'frases' ? 'Frases do dia ' + n + ' aprendidas' : 'Revisão feita'}</h2><p>${p}% de acerto. ${s.err ? 'As que você errou voltam amanhã.' : 'Nenhum erro.'}</p><div class="acoes c">${tp == 'frases' ? `<button class="bot" data-a="assistirDia" data-v="${n}">${ic('filme')}Assistir à cena do dia</button>` : ''}<button class="bot claro" data-a="fechar">Voltar ao início</button></div></div>`);
  d.dataset.lang = l; $('.bot', d).focus();
}

/* ---------- ações ---------- */
const A = {
  lang(v) { S.cfg.lang = v; S.cfg.ts = Date.now(); salva(); prepara(); pinta(); },
  verDia(v) { escolhido[L()] = +v; pinta(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  licao(v) { comecaLicao(criaLicao(L(), +v)); }, revisar() { comecaLicao(criaRevisao(L())); },
  retomar() { const s = sessaoSalva(); if (s) comecaLicao(s); },
  fechar() { fecha(); }, fecharLicao() { fecha(); },
  diz(v) { diz(v, $('.tela')?.dataset.lang || L()); checaVoz(L()); }, lento(v) { diz(v, $('.tela')?.dataset.lang || L(), true); },
  assistirDia(v) { assistir(cenaDoDia(+v, L())); }, assistirNov(v) { assistir(cenaNovela(+v, L())); }, papelDia(v) { papel(+v, L()); }, livre(v) { conversaLivre(v, L()); },
  fav(v, el) { S.fav[v] = S.fav[v] ? 0 : 1; salva(); el.outerHTML = `<button class="ico${S.fav[v] ? ' on' : ''}" data-a="fav" data-v="${v}" aria-label="Favorita" aria-pressed="${!!S.fav[v]}">${ic('estrela', S.fav[v] ? 'cheia' : '')}</button>`; },
  mostrar(v) { const x = F[L()][v]; const d = tela('grande', `<button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><div><p lang="${L()}">${esc(x.t)}</p><small>${esc(x.pt)}</small>${botSom(v)}</div>`); $('.ico', d).focus(); },
  grupo(v) { aberto = v; busca = ''; pinta(); $(`[data-g="${v}"]`)?.scrollIntoView({ block: 'start' }); },
  testaVoz() { const l = L(); checaVoz.ok = 0; checaVoz(l); Voz.falar(TESTE[l], l, { vel: S.cfg.vel }).then(r => { if (r) avisa('A voz tocou. Se não ouviu, aumente o volume com os botões laterais durante a fala e veja se não há fone Bluetooth ligado.', 9000); }); },
  /* guarda todos os pacotes de fala no aparelho; o sw.js fica com a cópia */
  async baixar(_, el) {
    const ps = Object.values(SONS), total = ps.reduce((n, p) => n + p.n, 0); let feito = 0; el.disabled = true;
    try { for (const p of ps) { el.textContent = `Baixando ${Math.round(feito / total * 100)}% de ${Math.round(total / 1e6)} MB`; const r = await fetch(p.a); if (!r.ok) throw r.status; await r.arrayBuffer(); feito += p.n; } el.textContent = 'Áudio guardado no aparelho'; }
    catch { el.disabled = false; el.textContent = 'Parou no meio. Tocar para continuar'; }
  },
  async copiar() { const t = 'BC1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(t); avisa('Progresso copiado. No outro aparelho, abra o Passaporte e toque em “Colar progresso”.'); } catch { $('#aj-extra').innerHTML = `<label class="campo">Copie este texto<textarea readonly rows="4">${t}</textarea></label>`; $('#aj-extra textarea').select(); } },
  colar() { $('#aj-extra').innerHTML = `<label class="campo">Cole aqui o texto copiado<textarea id="cola" rows="4"></textarea></label><button class="bot" data-a="importa">Juntar ao meu progresso</button>`; $('#cola').focus(); },
  importa() { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#cola').value.trim().replace(/^BC1:/, ''))))); if (o.v != 1) throw 0; S = junta(S, o); salva(); prepara(); pinta(); avisa('Pronto, progresso juntado.'); } catch { avisa('Esse texto não é um progresso válido. Copie de novo no outro aparelho.'); } },
  zerar() { $('#aj-extra').innerHTML = `<p>Isso apaga dias, carimbos e revisões nos dois idiomas. Não dá para desfazer.</p><button class="bot" data-a="zerarMesmo">Sim, apagar tudo</button>`; },
  zerarMesmo() { const c = S.cfg; S = vazio(); S.cfg = { ...c, ts: Date.now() }; S.zer = Date.now(); ses = null; guardaSes(); salva(); prepara(); pinta(); avisa('Progresso apagado.'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const f = A[b.dataset.a]; if (f) { if (b.tagName != 'A') e.preventDefault(); f(b.dataset.v, b, e); } });
document.addEventListener('toggle', e => { const g = e.target; if (!g.matches?.('.grupo')) return; const k = g.dataset.g; if (g.open && aberto != k) { aberto = k; const y = g; $('#achados').innerHTML = listaBolso(); $(`[data-g="${k}"]`)?.scrollIntoView({ block: 'nearest' }); } else if (!g.open && aberto == k) aberto = ''; }, true);
document.addEventListener('input', e => { if (e.target.id == 'busca') { busca = e.target.value; $('#achados').innerHTML = listaBolso(); } });
document.addEventListener('change', e => {
  const t = e.target, k = t.id?.startsWith('cfg-') && t.id.slice(4); if (!k) return;
  S.cfg[k] = t.type == 'checkbox' ? t.checked : k == 'vel' ? +t.value : t.value.trim(); S.cfg.ts = Date.now(); salva(); prepara();
});
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('keydown', e => {
  const d = $('.tela'); if (!d) return;
  if (e.key == 'Escape') return fecha();
  if (e.key == 'Tab') { const f = $$('button:not(:disabled),a[href],input,textarea,select,summary', d).filter(x => x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement == a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement == z) { e.preventDefault(); a.focus(); } return; }
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (/^[1-4]$/.test(e.key)) $$('.ops .op', d)[+e.key - 1]?.click();
});
addEventListener('hashchange', () => { if ($('.tela')) { aoFechar = null; Voz.parar(); $('.tela').remove(); document.body.classList.remove('preso'); } rota(); });
