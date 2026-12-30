/* Palco animado, Cinema (assistir e entender), papel do aluno e conversa livre. */
const eu = () => S.cfg.gen == 'f' ? 'alexf' : 'alexm';
const ATENDE = /atend|garç|recep|vendedor$|feir|bilhet|farmac|funcion|cozin|agente|dono/;
const atendeNov = c => !['theo', 'lia', 'paul'].includes(c.b);

/* Uma cena pronta para o palco: {titulo,s,a,b,na,nb,atende,sem,lang,linhas:[{q,obj,t,pt}],perg:[{p,ops,c}],chave} */
function linhasDe(txt, l, gE, gN) {
  return txt.trim().split('\n').map(r => { const [q, fr, it, pt] = r.split('|'), [w, obj] = q.split('+'), f = s => aplica(s, l, gE, gN); return { q: w == 'E' || w == 'A' ? 'A' : 'B', obj, t: f(l == 'fr' ? fr : it), pt: f(pt) }; });
}
const perguntasDe = txt => txt.trim().split('\n').map(r => { const [p, c, ...e] = r.split('|'); return { p, c, ops: mist([c, ...e]) }; });
function cenaDoDia(n, l, at = {}) {
  const c = CENAS[n - 1], a = at.a || eu(), b = at.b || c.n;
  return { titulo: c.t, s: at.s || c.s, a, b, na: at.a ? ELENCO[a][l] : S.cfg.nome || 'Alex', nb: ELENCO[b][l], papel: c.p, atende: ATENDE.test(c.p), sem: at.sem ?? semDe(n), lang: l, linhas: linhasDe(c.l, l, ELENCO[a].g, ELENCO[b].g), perg: perguntasDe(c.q), chave: at.a ? null : ['dia', n] };
}
function cenaNovela(n, l) {
  const c = NOVELA[n - 1];
  return { titulo: `${n}. ${c.t}`, resumo: c.r, s: c.s, a: c.a, b: c.b, na: ELENCO[c.a][l], nb: ELENCO[c.b][l], atende: atendeNov(c), sem: (n - 1) % 4, lang: l, linhas: linhasDe(c.l, l, ELENCO[c.a].g, ELENCO[c.b].g), perg: perguntasDe(c.q), chave: ['nov', n] };
}

/* cada personagem tem a sua voz (tools/gravar.py) */
const vozDe = (c, q) => q == 'A' ? c.a : c.b;
const adiantaCena = c => Voz.adianta(c.lang, c.linhas.map(x => [vozDe(c, x.q), x.t]));

/* O palco tem três camadas: fundo, gente passando e personagens. A câmera move cada uma num ritmo, o que dá profundidade. */
class Palco {
  constructor(el, c) {
    const [f, p, xa, xb, yb] = cenario(c.s, c.lang, c.atende, c.sem), mesaNaFrente = c.s == 'resto' && c.atende; this.c = c; this.x = { A: xa, B: xb }; this.el = el;
    this.rua = /rua|estacao/.test(c.s) || !LUGARES[c.s] || c.s == 'aero' && c.atende;
    el.innerHTML = `<svg class="fundo" viewBox="0 0 800 450" aria-hidden="true">${f}</svg><svg class="passa" viewBox="0 0 800 450" aria-hidden="true"></svg><svg class="gente" viewBox="0 0 800 450" role="img" aria-label="${LUGARES[c.s]}: ${esc(c.na)} e ${esc(c.nb)}"><g class="cam"><g transform="translate(${xb} ${yb}) scale(-1 1)" class="ator B">${pessoa(c.b)}</g>${mesaNaFrente ? '' : p}<g transform="translate(${xa} 432)" class="ator A">${pessoa(c.a)}</g>${mesaNaFrente ? p : ''}</g></svg>`;
    this.cam = $('.cam', el); this.fundo = $('.fundo', el); this.passa = $('.passa', el);
    this.b = { A: new Boneco($('.ator.A', el), c.a), B: new Boneco($('.ator.B', el), c.b) }; this.fora = { A: -(xa + 110), B: c.atende ? 0 : -(910 - xb) }; this.b.A.x = this.fora.A; this.b.B.x = this.fora.B;
    this.v = { x: 400, y: 225, z: 1 }; this.alvo = { ...this.v }; this.quem = null; this.n = 0; this.bo = { a: 0, l: 1, r: 0 }; this.ant = 0; this.prox = 1.5; this.calmo = calmo(); el.classList.add('abre');
    const volta = ms => { if (this.ant && !el.isConnected) return; this.quadro(ms / 1000); requestAnimationFrame(volta); }; requestAnimationFrame(volta);
  }
  quadro(t) {
    const dt = Math.min(.05, this.ant ? t - this.ant : .016); this.ant = t; this.t = t; const b = this.boca(dt);
    for (const q of ['A', 'B']) {
      const m = this.b[q]; let anda = 0;
      if (this.anda) { const u = Math.min(1, (t - this.anda) / 1.9), x = this.fora[q] * Math.pow(1 - u, 1.7), v = (x - m.x) / dt; m.x = x; m.passo += Math.max(0, v) * dt * .052; anda = v > 34; }
      m.quadro(t, dt, { fala: this.quem == q, ouve: this.quem && this.quem != q, boca: b, anda });
    }
    /* câmera */
    const c = this.v, a = this.alvo, k = 1 - Math.exp(-3.200 * dt); if (this.quem) a.z += dt * .012; for (const i in c) c[i] += (a[i] - c[i]) * k;
    const lim = (v, z, meio) => Math.max(meio / z, Math.min(2 * meio - meio / z, v)), x = lim(c.x, c.z, 400), y = lim(c.y, c.z, 225);
    this.cam.setAttribute('transform', `translate(400 225) scale(${c.z.toFixed(4)}) translate(${(-x).toFixed(2)} ${(-y).toFixed(2)})`);
    for (const [e, p] of [[this.fundo, .68], [this.passa, .85]]) { const z = 1 + (c.z - 1) * p, X = lim(400 + (x - 400) * p, z, 400), Y = lim(225 + (y - 225) * p, z, 225); e.style.transform = `translate(${((400 - X) * z / 8).toFixed(3)}%,${((225 - Y) * z / 4.5).toFixed(3)}%) scale(${z.toFixed(4)})`; }
    if (this.rua && !this.calmo) this.vida(t, dt);
  }
  /* quem passa ao fundo, e pássaros */
  vida(t, dt) {
    if (!this.pa && t > (this.pa0 ??= t + 2.5)) {
      /* figurante: roupa apagada e tamanho menor, para não roubar a cena */
      const um = a => sorteia(a, 1)[0], g = um(['f', 'm']), id = { g, est: um(g == 'f' ? ['longo', 'coque', 'curto', 'chanel'] : ['curto', 'cacheado', 'careca']), pele: um(['#e8c4a2', '#c99a74', '#9b6b4d', '#7a5340']), cab: um(['#4a3f45', '#6b5650', '#8a7466', '#a39a9c']), cor: um(['#8d9bb5', '#a58f9f', '#93a596', '#b5a488', '#7f8fa0']), baixo: um(['#5b6076', '#6a6470', '#59636b']), saia: g == 'f' && Math.random() < .4 }, ida = Math.random() < .5;
      this.passa.innerHTML = `<g transform="translate(${ida ? -60 : 860} 388) scale(${ida ? .6 : -.6} .6)">${pessoa(id)}</g><g class="aves">${faz(3, i => `<path d="M0 0q5-7 10 0q5-7 10 0" transform="translate(${i * 34} ${(i % 2) * 14})" fill="none" stroke="#33303f" stroke-width="2.500" stroke-linecap="round"/>`)}</g>`;
      this.pa = new Boneco(this.passa.firstChild, id); this.pa.v.so = .6;
    }
    if (this.pa) { const m = this.pa; m.x += 66 * dt / .6; m.passo += 66 / .6 * dt * .058; m.quadro(t, dt, { boca: this.bo, anda: 1 }); if (m.x > 1560) { this.pa = null; this.pa0 = t + 3 + Math.random() * 5; this.passa.innerHTML = ''; } }
  }
  /* abertura da boca agora: volume do áudio + letra que está sendo dita */
  boca(dt) {
    const o = this.bo; let a = 0, l = 1, r = 0;
    if (this.quem) {
      const { p, v } = Voz.compasso(); this.p = p; const letra = this.letras[Math.min(this.letras.length - 1, Math.floor(p * this.letras.length))], g = VOGAL[letra] || [.34, 1, 0];
      if (p > 0 && p < 1) { a = v * (.25 + .85 * g[0]); l = g[1]; r = g[2]; }
      while (this.rot?.length && p >= this.rot[0][0] && p > 0) this.b[this.quem].faz(this.rot.shift()[1], this.t);
    }
    const k = Math.min(1, dt * 24); o.a += (a - o.a) * k; o.l += (l - o.l) * k * .6; o.r += (r - o.r) * k * .6; return o;
  }
  async entra() { if (this.calmo) return this.ja(); this.anda = this.ant || .001; await espera(2000); this.ja(); }
  ja() { this.anda = 0; this.b.A.x = this.b.B.x = 0; this.fora = { A: 0, B: 0 }; }
  objeto(q, o) { const m = this.b[q]; if (m.obj == (o || '')) return; m.obj = OBJ[o] ? o : ''; m.j.obj[0].innerHTML = OBJ[o] || ''; m.salto = 0; m.goles = /cafe|vinho/.test(o) ? (this.t || 0) + 2.5 : 0; }
  /* sem pessoa = plano aberto; perto = rosto e mãos */
  camera(q, perto) {
    const m = (this.x.A + this.x.B) / 2;
    this.alvo = this.calmo || !q ? { x: 400, y: 225, z: 1 } : q == 'dois' ? { x: m, y: 262, z: 1.22 } : { x: this.x[q] + (q == 'A' ? 62 : -62), y: perto ? 226 : 250, z: perto ? 1.95 : 1.5 };
  }
  fim() { this.quem = null; }
  /* despedida no fim da cena */
  final() { this.camera(); for (const q of ['A', 'B']) { const m = this.b[q]; m.humor = { so: 1 }; m.faz('aceno', this.t + (q == 'B' ? .001 : 0)); } }
  /* resolve true se a fala chegou ao fim */
  async fala(ln, { vel = S.cfg.vel, semVoz } = {}) {
    const o = ln.q == 'A' ? 'B' : 'A', n = this.n++, m = this.b[ln.q]; if (ln.obj) this.objeto(ln.q, ln.obj); if (this.c.s == 'fone') this.objeto(o, 'celular');
    this.letras = [...ln.t.toLowerCase().replace(/eau|au/g, 'o').replace(/ou/g, 'u').replace(/[^\p{L}]/gu, '')]; if (!this.letras.length) this.letras = ['a'];
    m.emo = emocao(ln.pt || ''); const e = m.emo; this.b[o].emo = { so: (e.so ?? .5) > .8 ? .8 : .4, sob: e.ol > 1 ? 1 : .2, ang: e.ang < 0 ? -.5 : 0 };
    this.rot = roteiroDe(ln.pt || ln.t, this.c.lang); this.p = 0; this.camera(n ? ln.q : 'dois', n % 3 == 2 || /\?|!/.test(ln.t) && n % 2); this.quem = ln.q;
    let ok = null; const dur = 1100 + ln.t.length * 62 / vel;
    if (Voz.tem(this.c.lang) && !semVoz) ok = await Voz.falar(ln.t, this.c.lang, { vel, g: vozDe(this.c, ln.q) });
    if (ok === null) { this.semSom?.(ln); Voz.ritmo = { de: performance.now(), dur, som: 0 }; await espera(dur); ok = true; }
    this.fim(); return ok;
  }
}

/* ---------- assistir e entender ---------- */
function assistir(c) {
  const l = c.lang; checaVoz(l); adiantaCena(c);
  const est = { i: 0, tk: 0, toca: false, leg: Voz.tem(l) ? 0 : 1, vel: S.cfg.vel, fase: 'pronto' };
  const d = tela('cine', `<header class="cab-l"><button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><b>${esc(c.titulo)}</b></header>
    <div class="cine-c"><div class="palco"></div><div class="legenda" aria-live="polite"></div>
    <div class="ctrl"><button class="bot" id="c-play"></button><button class="ico" id="c-volta" aria-label="Repetir a última fala">${ic('repete')}</button><i></i><button class="bot claro" id="c-leg"></button><button class="bot claro" id="c-vel"></button></div><div class="abaixo"></div></div>`, () => { est.tk++; });
  d.dataset.lang = l;
  const P = new Palco($('.palco', d), c), leg = $('.legenda', d), ab = $('.abaixo', d); let entrou = false;
  const legenda = ln => { leg.innerHTML = !ln ? '' : est.leg ? `<b>${esc(ln.q == 'A' ? c.na : c.nb)}</b><p lang="${l}">${esc(ln.t)}</p>${est.leg == 2 ? `<small>${esc(ln.pt)}</small>` : ''}` : `<b>${esc(ln.q == 'A' ? c.na : c.nb)}</b><p class="oc">está falando...</p>`; };
  const botoes = () => { $('#c-play', d).innerHTML = est.toca ? ic('pausa') + 'Pausar' : ic('play') + (est.fase == 'pronto' ? 'Assistir' : est.i > 0 && est.i < c.linhas.length ? 'Continuar' : 'Ver de novo'); $('#c-leg', d).innerHTML = ic('leg') + ['Sem legenda', 'Legenda', 'Legenda + tradução'][est.leg]; $('#c-vel', d).textContent = est.vel < .85 ? 'Devagar' : est.vel > .95 ? 'Normal' : 'Tranquila'; };
  P.semSom = ln => { if (!est.leg) { est.leg = 1; legenda(ln); botoes(); } };
  async function roda() {
    const tk = ++est.tk; est.toca = true; $('.palco', d).classList.add('roda'); if (est.fase == 'pronto') est.fase = 'vendo'; if (est.i >= c.linhas.length) est.i = 0; botoes(); if (est.fase == 'vendo') ab.innerHTML = '';
    if (!entrou) { entrou = true; await P.entra(); if (tk != est.tk) return; await espera(250); }
    while (est.i < c.linhas.length) { if (tk != est.tk) return; const ln = c.linhas[est.i]; est.ln = ln; legenda(ln); await P.fala(ln, { vel: est.vel }); if (tk != est.tk) return; est.i++; await espera(560); }
    if (tk != est.tk) return; est.toca = false; $('.palco', d).classList.remove('roda'); P.final(); legenda(); botoes();
    if (est.fase == 'vendo') { est.fase = 'perg'; perguntas(0, 0); }
  }
  const para = () => { est.tk++; est.toca = false; $('.palco', d).classList.remove('roda'); Voz.parar(); P.fim(); botoes(); };
  $('#c-play', d).onclick = $('.palco', d).onclick = () => est.toca ? para() : roda();
  $('#c-volta', d).onclick = () => { if (est.fase == 'pronto') return; const n = est.toca ? est.i : est.i - 1; para(); est.i = Math.max(0, Math.min(n, c.linhas.length - 1)); roda(); };
  $('#c-leg', d).onclick = () => { est.leg = (est.leg + 1) % 3; if (!est.leg && !Voz.tem(l)) est.leg = 1; botoes(); if (est.ln && (est.toca || est.i < c.linhas.length)) legenda(est.toca ? est.ln : null); };
  $('#c-vel', d).onclick = () => { est.vel = est.vel < .85 ? .9 : est.vel > .95 ? .7 : 1; botoes(); };
  function perguntas(n, certas) {
    if (n >= c.perg.length) return resultado(certas);
    const q = c.perg[n]; ab.innerHTML = `<h2 class="ped">${n ? '' : 'O que você entendeu? '}${esc(q.p)}</h2><div class="ops">${q.ops.map((o, i) => `<button class="op" data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
    ab.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    $$('.op', ab).forEach(b => b.onclick = () => { if (ab.dataset.t) return; const ok = q.ops[b.dataset.i] == q.c; ab.dataset.t = 1; b.classList.add(ok ? 'certa' : 'errada'); if (!ok) $$('.op', ab).find(o => q.ops[o.dataset.i] == q.c)?.classList.add('certa'); toca(ok); conta(l); setTimeout(() => { delete ab.dataset.t; if (document.contains(d)) perguntas(n + 1, certas + ok); }, ok ? 900 : 1900); });
  }
  function resultado(certas) {
    est.fase = 'fim'; if (c.chave) marcaDia(c.chave[0], l, c.chave[1], { a: 1 }); salva(); est.leg = Math.max(est.leg, 1); botoes();
    const T = c.perg.length, prox = c.chave?.[0] == 'nov' && c.chave[1] < NOVELA.length;
    ab.innerHTML = `<h2 class="ped">${certas == T ? 'Você entendeu tudo.' : `Você acertou ${certas} de ${T}.`} ${certas == T ? 'Agora confira cada fala.' : 'Leia as falas e assista de novo com legenda.'}</h2><div class="acoes">${c.chave?.[0] == 'dia' ? `<button class="bot" data-a="papelDia" data-v="${c.chave[1]}">${ic('fala')}Agora é a minha vez</button>` : prox ? `<button class="bot" data-a="assistirNov" data-v="${c.chave[1] + 1}">${ic('vai')}Próximo episódio</button>` : ''}${c.chave && /dia|nov/.test(c.chave[0]) ? `<button class="bot claro" data-a="quizCena" data-v="${c.chave.join('.')}">${ic('quiz')}Quiz da cena</button>` : ''}<button class="bot claro" data-a="fechar">Concluir</button></div>
      <div class="roteiro">${c.linhas.map((ln, i) => `<div class="frase"><button class="tocar" data-ln="${i}" aria-label="Ouvir">${ic('som')}</button><div><small>${esc(ln.q == 'A' ? c.na : c.nb)}</small><b lang="${l}">${esc(ln.t)}</b><span>${esc(ln.pt)}</span></div></div>`).join('')}</div>`;
    $$('[data-ln]', ab).forEach(b => b.onclick = () => { if (est.toca) para(); P.fala(c.linhas[b.dataset.ln], { vel: est.vel }).then(() => P.camera()); });
  }
  ab.innerHTML = `<p class="lar">${c.resumo ? esc(c.resumo) + ' ' : ''}${Voz.tem(l) ? 'Primeiro só ouça, sem legenda. Tente descobrir onde eles estão, o que querem e como termina.' : 'Sem voz neste aparelho, as falas aparecem escritas. Tente entender antes de ligar a tradução.'}</p>`;
  botoes(); $('#c-play', d).focus();
}

/* ---------- monte a sua cena ---------- */
let mt = { s: 'rua', a: 'lia', b: 'theo', n: 9, txt: '' };
function montador() {
  const l = L(), at = ['lia', 'theo', ...Object.keys(ELENCO).filter(k => !/^alex|^lia|^theo/.test(k))];
  const fila = (k, t) => `<fieldset><legend>${t}</legend><div class="rostos">${at.map(i => `<button data-a="mt" data-v="${k}:${i}" aria-pressed="${mt[k] == i}" aria-label="${ELENCO[i][l]}">${rosto(i)}<span>${ELENCO[i][l].replace('Madame ', '').replace('Monsieur ', '').replace(/Signor(a)? /, '')}</span></button>`).join('')}</div></fieldset>`;
  return `<div class="mt"><div class="mt-v">${miniCena(mt.s, l, 1, mt.a, mt.b, ATENDE.test(CENAS[mt.n - 1].p) && mt.s != 'rua')}</div><div class="mt-f">
    <fieldset><legend>Onde</legend><div class="chips">${Object.keys(LUGARES).map(k => `<button data-a="mt" data-v="s:${k}" aria-pressed="${mt.s == k}">${LUGARES[k].replace(/^(Na|No|Ao) /, '')}</button>`).join('')}</div></fieldset>${fila('a', 'Primeira pessoa')}${fila('b', 'Segunda pessoa')}
    <label class="campo">Assunto<select id="mt-n">${CENAS.map((c, i) => [4, 29, 30].includes(i + 1) ? '' : `<option value="${i + 1}"${mt.n == i + 1 ? ' selected' : ''}>${esc(c.t)}</option>`).join('')}</select></label>
    ${IA ? `<label class="campo">Ou descreva a história e o Claude escreve<textarea id="mt-txt" rows="2" maxlength="300" placeholder="Ela quer devolver um guarda-chuva, ele jura que nunca viu">${esc(mt.txt)}</textarea></label>` : ''}
    <div class="acoes"><button class="bot" data-a="gravar">${ic('filme')}Assistir à minha cena</button>${IA ? `<button class="bot claro" data-a="gravarIA">Criar com o Claude</button>` : ''}</div><p class="aj" id="mt-msg" aria-live="polite"></p></div></div>`;
}
Object.assign(A, {
  mt(v) { const [k, x] = v.split(':'); if (k != 's' && mt[k == 'a' ? 'b' : 'a'] == x) mt[k == 'a' ? 'b' : 'a'] = mt[k]; mt[k] = x; const m = $('.mt'), y = $$('.rostos', m).map(r => r.scrollLeft); m.outerHTML = montador(); $$('.mt .rostos').forEach((r, i) => r.scrollLeft = y[i]); $(`[data-v="${v}"]`)?.focus({ preventScroll: true }); },
  gravar() { mt.n = +$('#mt-n').value; assistir(cenaDoDia(mt.n, L(), { a: mt.a, b: mt.b, s: mt.s, sem: 1 })); },
  async gravarIA(_, el) {
    const l = L(), na = ELENCO[mt.a][l], nb = ELENCO[mt.b][l], msg = $('#mt-msg'); mt.txt = $('#mt-txt').value.trim(); mt.n = +$('#mt-n').value;
    const hist = mt.txt || CENAS[mt.n - 1].t; el.disabled = true; msg.textContent = 'O Claude está escrevendo a cena. Leva alguns segundos...';
    try {
      const r = await IA.json(`Escreva um diálogo curto e engraçado em ${NOME[l]} para brasileiros iniciantes (nível A1), com frases úteis em viagem.\nLugar: ${LUGARES[mt.s]}. Pessoa A: ${na} (${ELENCO[mt.a].g == 'f' ? 'mulher' : 'homem'}). Pessoa B: ${nb} (${ELENCO[mt.b].g == 'f' ? 'mulher' : 'homem'}).\nHistória pedida pelo aluno: ${hist}\nRegras: 6 a 8 falas alternadas, cada uma com no máximo 10 palavras, vocabulário simples, gramática impecável, final com graça. Conteúdo adequado para todas as idades.\nDepois, 3 perguntas de compreensão em português do Brasil, com 1 resposta certa e 2 erradas plausíveis.\nResponda só com JSON: {"titulo":"em português","falas":[{"q":"A","t":"fala em ${NOME[l]}","pt":"tradução"}],"perguntas":[{"p":"...","certa":"...","erradas":["...","..."]}]}`, { cache: false });
      const falas = (r?.falas || []).filter(f => f && f.t && f.pt).slice(0, 10).map(f => ({ q: f.q == 'B' ? 'B' : 'A', t: tipo(String(f.t)), pt: String(f.pt) })); if (falas.length < 3) throw { code: 'invalid_json' };
      const perg = (r.perguntas || []).filter(p => p?.p && p.certa && Array.isArray(p.erradas)).slice(0, 4).map(p => ({ p: String(p.p), c: String(p.certa), ops: mist([String(p.certa), ...p.erradas.slice(0, 3).map(String)]) }));
      if (aba != 'cinema' || $('.tela')) return;
      assistir({ titulo: String(r.titulo || 'Minha cena'), s: mt.s, a: mt.a, b: mt.b, na, nb, atende: false, sem: 1, lang: l, linhas: falas, perg, chave: null });
    } catch (e) { const m = $('#mt-msg'); if (m) m.textContent = erroIA(e); }
    finally { el.disabled = false; const m = $('#mt-msg'); if (m && /escrevendo/.test(m.textContent)) m.textContent = ''; }
  }
});
const erroIA = e => e?.code == 'not_granted' ? 'Sem permissão para usar o Claude nesta página. As cenas prontas continuam funcionando.' : e?.code == 'rate_limited' ? 'Muitos pedidos agora. Espere um pouco e tente de novo.' : e?.code == 'refused' ? 'O Claude não quis escrever essa. Tente outra história.' : 'Não deu certo desta vez. Tente de novo.';

/* ---------- agora é a sua vez ---------- */
function papel(n, l) {
  const c = cenaDoDia(n, l), feito = S.dia[l][n]?.c || 0; checaVoz(l);
  const NV = [['Escolher', 'Três opções, você toca na certa'], ['Montar', 'As palavras estão embaralhadas'], ['Falar', 'Só a dica em português, você fala ou escreve']];
  adiantaCena(c); let nivel = Math.min(3, feito + 1), tk = 0, erros = 0;
  const d = tela('cine', `<header class="cab-l"><button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><b>${esc(c.titulo)}</b></header><div class="cine-c"><div class="palco"></div><div class="legenda" aria-live="polite"></div><div class="abaixo"></div></div>`, () => { tk++; });
  d.dataset.lang = l; const P = new Palco($('.palco', d), c), leg = $('.legenda', d), ab = $('.abaixo', d); P.ja();
  ab.innerHTML = `<p class="lar">Você contracena com ${esc(c.nb)}, ${esc(c.papel)}. Como quer responder?</p><div class="niveis">${NV.map(([t, s], i) => `<button class="op" data-n="${i + 1}"><b>${t}</b><small>${s}</small><em class="est3">${faz(3, k => ic('estrela', k <= i ? 'cheia' : ''))}</em></button>`).join('')}</div>`;
  $$('[data-n]', ab).forEach(b => { b.onclick = () => { nivel = +b.dataset.n; roda(); }; if (+b.dataset.n == nivel) { b.classList.add('sel'); b.focus(); } });
  const mostra = (ln, tr) => { leg.innerHTML = `<b>${esc(ln.q == 'A' ? c.na : c.nb)}</b><p lang="${l}">${esc(ln.t)}</p>${tr ? `<small>${esc(ln.pt)}</small>` : ln.q == 'B' ? '<button class="lk">Ver tradução</button>' : ''}`; const k = $('.lk', leg); if (k) k.onclick = () => mostra(ln, 1); };
  async function roda() {
    const me = ++tk; ab.innerHTML = ''; await espera(250);
    for (const ln of c.linhas) {
      if (me != tk) return;
      if (ln.q == 'B') { ab.innerHTML = ''; mostra(ln); await P.fala(ln); await espera(200); }
      else { P.camera(); await vez(ln, me); if (me != tk) return; mostra(ln, 1); ab.innerHTML = ''; await P.fala(ln); await espera(200); }
    }
    if (me != tk) return; P.final(); leg.innerHTML = ''; marcaDia('dia', l, n, { c: nivel }); S.cfg.som && bip([[523, 0, .15], [659, .12, .15], [784, .24, .3]]);
    const tudo = pronto(l, n);
    ab.innerHTML = `<h2 class="ped">${tudo ? `Dia ${n} completo.` : 'Cena feita.'} ${erros ? `Você tropeçou ${erros} ${erros == 1 ? 'vez' : 'vezes'}, e a conversa seguiu mesmo assim.` : 'Sem nenhum tropeço.'}</h2><em class="est3 gr">${faz(3, k => ic('estrela', k < nivel ? 'cheia' : ''))}</em><div class="acoes">${nivel < 3 ? `<button class="bot" id="mais">${NV[nivel][0]}: próximo nível</button>` : ''}<button class="bot claro" data-a="fechar">Concluir</button></div>`;
    const m = $('#mais', ab); if (m) m.onclick = () => { nivel++; erros = 0; roda(); }; $('.bot', ab)?.focus({ preventScroll: true });
  }
  const vez = (ln, me) => new Promise(ok => {
    const cab = `<p class="vez-t">Sua vez. Diga: <b>${esc(ln.pt)}</b></p>`, certo = () => { toca(true); conta(l); ok(); }, errou = () => { toca(false); conta(l); erros++; };
    if (nivel == 1) {
      const outras = [...new Set([...c.linhas.filter(x => x.q == 'A' && x.t != ln.t).map(x => x.t), ...doDia(n).map(i => F[l][i].t).filter(t => t != ln.t)])];
      ab.innerHTML = cab + `<div class="ops">${mist([ln.t, ...sorteia(outras, 2)]).map((o, i) => `<button class="op" lang="${l}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
      $$('.op', ab).forEach(b => b.onclick = () => { if ($('span', b).textContent == ln.t) { b.classList.add('certa'); certo(); } else { b.classList.add('errada'); b.disabled = true; errou(); } });
    } else if (nivel == 2) {
      ab.innerHTML = cab + `<div class="monte"></div><div class="pecas">${mist(palavras(ln.t)).map(w => `<button class="peca" lang="${l}">${esc(w)}</button>`).join('')}</div><div class="acoes"><button class="bot" id="conf">Conferir</button></div>`;
      ligaMonta(ab, 0, () => {}); $('#conf', ab).onclick = () => { const t = $$('.monte .peca', ab).map(b => b.textContent).join(' '); if (normal(t, l) == normal(ln.t, l)) certo(); else { errou(); const m = $('.monte', ab); m.classList.remove('treme'); void m.offsetWidth; m.classList.add('treme'); } };
    } else {
      const avalia = t => parecido(t, ln.t, l) >= .66; let tent = 0;
      ab.innerHTML = cab + `${Voz.podeOuvir ? `<button class="micro" aria-label="Falar">${ic('mic')}</button>` : ''}<p class="aj" aria-live="polite">${Voz.podeOuvir ? 'Toque no microfone e fale, ou escreva.' : 'Escreva a sua resposta, falando em voz alta.'}</p><form class="esc lado"><input id="r-papel" lang="${l}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Sua resposta"><button class="bot">Enviar</button></form><button class="lk" id="cola">Mostrar a frase</button>`;
      const aj = $('.aj', ab), erra = t => { errou(); aj.textContent = `Entendi “${t}”. ${++tent > 1 ? 'Toque em “Mostrar a frase” se travar.' : 'Tente de novo.'}`; };
      $('form', ab).onsubmit = e => { e.preventDefault(); const t = $('#r-papel', ab).value.trim(); if (t) avalia(t) ? certo() : erra(t); };
      $('#cola', ab).onclick = e => { e.target.outerHTML = `<p class="alvo" lang="${l}">${esc(ln.t)}</p>`; };
      const m = $('.micro', ab); if (m) m.onclick = async () => { if (m.classList.contains('on')) return Voz.paraDeOuvir(); m.classList.add('on'); aj.textContent = 'Pode falar...'; try { const a = await Voz.ouvir(l, t => { aj.textContent = t; }); if (me != tk) return; a.some(avalia) ? certo() : erra(a[0]); } catch (e) { if (me != tk) return; if (e == 'bloqueado') { m.remove(); aj.textContent = 'Microfone indisponível aqui. Escreva a resposta, falando em voz alta.'; } else aj.textContent = 'Não ouvi nada. Tente de novo.'; } m.classList.remove('on'); };
    }
    ab.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}

/* ---------- conversa livre ---------- */
const convite = (p, l) => `Vamos treinar ${NOME[l]} para viagem. Sou brasileir${S.cfg.gen == 'f' ? 'a' : 'o'} e iniciante (nível A1). Faça o papel de ${p.t.toLowerCase()} e converse comigo em ${NOME[l]}, uma fala curta por vez (até 12 palavras). Depois de cada resposta minha, corrija em português só o erro mais importante, em uma linha, e continue a cena. Se eu travar, me dê duas sugestões de resposta com tradução. Comece você, com a primeira fala.`;
function conversaLivre(id, l) {
  const p = PAPEIS.find(x => x.id == id), c = { titulo: p.t, s: p.s, a: eu(), b: p.a, na: S.cfg.nome || 'Alex', nb: ELENCO[p.a][l], atende: !['rua', 'bar'].includes(p.s), sem: 1, lang: l }; let vivo = true, ocup = false; const hist = [];
  const regra = `Você interpreta ${ELENCO[p.a][l]}, ${p.t.toLowerCase()}, numa conversa de treino em ${NOME[l]} com ${S.cfg.nome || 'Alex'}, brasileir${S.cfg.gen == 'f' ? 'a' : 'o'}, iniciante (A1), que vai viajar. Fique no papel. Cada fala sua: 1 ou 2 frases, no máximo 14 palavras, vocabulário simples, terminando com algo que peça resposta. ${p.id == 'amigo' ? 'Use tratamento informal.' : 'Use tratamento formal.'} Se a pessoa escrever em português ou travar, ajude com simplicidade. Mantenha tudo adequado para todas as idades.\nResponda SEMPRE só com JSON: {"fala":"sua fala em ${NOME[l]}","pt":"tradução em português do Brasil","correcao":"se a última mensagem do aluno teve erro relevante, a forma certa e o porquê em uma frase curta em português; senão, vazio","sugestoes":[{"t":"resposta possível em ${NOME[l]}","pt":"tradução"},{"t":"...","pt":"..."}]}`;
  const d = tela('cine livre', `<header class="cab-l"><button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><b>${esc(p.t)}</b></header><div class="cine-c"><div class="palco"></div><div class="papo" aria-live="polite"></div><div class="sug"></div><form class="esc lado">${Voz.podeOuvir ? `<button type="button" class="micro p" aria-label="Falar">${ic('mic')}</button>` : ''}<input id="r-livre" lang="${l}" autocomplete="off" placeholder="Responda em ${NOME[l]}" aria-label="Sua resposta" maxlength="300"><button class="ico cheio" aria-label="Enviar">${ic('envia')}</button></form></div>`, () => { vivo = false; });
  d.dataset.lang = l; const P = new Palco($('.palco', d), c), papo = $('.papo', d), sug = $('.sug', d), inp = $('#r-livre', d); P.entra();
  const poe = (cls, html) => { const x = document.createElement('div'); x.className = cls; x.innerHTML = html; papo.append(x); papo.scrollTop = papo.scrollHeight; return x; };
  async function pede() {
    ocup = true; sug.innerHTML = ''; const w = poe('msg B', '<p class="oc">pensando...</p>');
    try {
      const r = await IA.json([{ role: 'user', content: regra + '\n\nComece a cena com a sua primeira fala.' }, ...hist.slice(-16)], { cache: false }); if (!vivo) return;
      const f = tipo(String(r?.fala || '')); if (!f) throw {}; hist.push({ role: 'assistant', content: JSON.stringify({ fala: f }) });
      if (r.correcao) w.insertAdjacentHTML('beforebegin', `<div class="corr">${esc(r.correcao)}</div>`);
      w.innerHTML = `<p lang="${l}">${esc(f)}</p><small hidden>${esc(r.pt)}</small><button class="lk">Ver tradução</button>`; $('.lk', w).onclick = e => { $('small', w).hidden = false; e.target.remove(); };
      sug.innerHTML = (Array.isArray(r.sugestoes) ? r.sugestoes : []).slice(0, 2).filter(x => x?.t).map(x => `<button class="chip" data-t="${esc(x.t)}"><b lang="${l}">${esc(tipo(String(x.t)))}</b><small>${esc(x.pt)}</small></button>`).join('');
      $$('.chip', sug).forEach(b => b.onclick = () => manda(b.dataset.t)); papo.scrollTop = papo.scrollHeight; ocup = false; await P.fala({ q: 'B', t: f }); P.camera();
    } catch (e) { if (!vivo) return; w.innerHTML = `<p>${esc(erroIA(e))}</p>`; if (e?.code != 'not_granted') { const b = document.createElement('button'); b.className = 'lk'; b.textContent = 'Tentar de novo'; b.onclick = () => { w.remove(); pede(); }; w.append(b); } ocup = false; }
  }
  function manda(t) { t = t.trim(); if (!t || ocup) return; hist.push({ role: 'user', content: t }); poe('msg A', `<p lang="${l}">${esc(t)}</p>`); inp.value = ''; conta(l, 2); salva(); pede(); }
  $('form', d).onsubmit = e => { e.preventDefault(); manda(inp.value); };
  const m = $('.micro', d); if (m) m.onclick = async () => { if (m.classList.contains('on')) return Voz.paraDeOuvir(); m.classList.add('on'); try { const a = await Voz.ouvir(l, t => { inp.value = t; }); if (vivo) { inp.value = a[0]; inp.focus(); } } catch (e) { if (e == 'bloqueado') { m.remove(); avisa('Microfone indisponível aqui. Escreva a resposta.'); } } m.classList.remove('on'); };
  hist.push({ role: 'user', content: '(início da cena)' }); pede();
}
