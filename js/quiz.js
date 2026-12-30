/* Quizzes curtos: cinco perguntas de ouvir e escolher, ou cinco frases para falar. As perguntas saem do que a pessoa já viu e das cenas. */
const QUIZ = {
  rapido: { t: 'Quiz rápido', d: 'Cinco perguntas de ouvir e escolher.', i: 'quiz' },
  fala: { t: 'Quiz de fala', d: 'Cinco frases curtas para dizer em voz alta.', i: 'mic' }
};
const botoesQuiz = () => `<div class="quizes">${Object.entries(QUIZ).map(([k, q]) => { const r = S.rec[`quiz-${k}:${L()}`]; return `<button class="passo" data-a="quiz" data-v="${k}">${ic(q.i, 'g')}<span><b>${q.t}</b><small>${q.d}${r ? ` ${r} ${r == 1 ? 'acerto' : 'acertos'} até agora.` : ''}</small></span>${ic('vai')}</button>`; }).join('')}</div>`;

const deCena = (c, ln) => ({ t: ln.t, pt: ln.pt, g: vozDe(c, ln.q), nome: ln.q == 'A' ? c.na : c.nb, cara: ln.q == 'A' ? c.a : c.b });
const deFrase = (l, id) => ({ id, t: F[l][id].t, pt: F[l][id].pt, g: 'f' });
/* fala da pessoa do lugar e a resposta que vem logo depois */
const trocasDe = c => c.linhas.slice(1).map((r, i) => ({ c, a: c.linhas[i], r })).filter(({ a, r }) => a.q == 'B' && r.q == 'A' && palavras(r.t).length > 1);
/* opções erradas: nunca iguais à certa, e sem tradução quase igual, para não haver duas respostas boas */
const erradas = (x, pool, n) => { const v = new Set([x.t, x.pt]), o = []; for (const y of mist(pool)) { if (o.length >= n) break; if (v.has(y.t) || v.has(y.pt) || parecido(y.pt, x.pt, 'fr') > .55) continue; v.add(y.t); v.add(y.pt); o.push(y); } return o; };
const semPonto = w => w.replace(/[.,?!…]+$/, '');

function criaQuiz(tipo, l, cena) {
  const ate = Math.max(1, escolhido[l] || proximo(l)), curta = n => x => { const k = palavras(x.t).length; return k > 1 && k <= n; };
  const vistas = [...new Set([...aprendidas(l).filter(id => F[l][id].dia), ...doDia(ate)])].map(id => deFrase(l, id)), todas = IDS.filter(id => F[l][id].dia).map(id => deFrase(l, id));
  const cenas = cena ? [cena] : sorteia(Array.from({ length: ate }, (_, i) => i + 1), 4).map(n => cenaDoDia(n, l));
  const falas = cenas.flatMap(c => c.linhas.map(ln => deCena(c, ln))), trocas = mist(cenas.flatMap(trocasDe)), minhas = falas.filter(y => y.g == eu());
  const base = cena ? falas : vistas, usadas = new Set(), q = [];
  const pega = (pool, ok = () => true) => { const x = mist(pool).find(y => !usadas.has(y.t) && ok(y)) || mist([...pool, ...vistas]).find(y => !usadas.has(y.t) && ok(y)) || sorteia(pool, 1)[0]; usadas.add(x.t); return x; };
  const com = (x, pool) => { const o = erradas(x, pool, 2); return mist([x, ...o, ...(o.length < 2 ? erradas(x, todas, 2 - o.length) : [])]); };
  const ouve = x => q.push({ k: 'ouve', x, ops: com(x, base) }), escolhe = x => q.push({ k: 'escolhe', x, ops: com(x, base) });
  const repete = () => q.push({ k: 'repete', x: pega(base, curta(6)) }), diga = () => q.push({ k: 'diga', x: pega(cena && minhas.length ? minhas : base, curta(5)) });
  const responde = fala => {
    const t = trocas.find(t => !usadas.has(t.r.t) && (!fala || palavras(t.r.t).length <= 7)); if (!t) return fala ? diga() : escolhe(pega(base));
    const x = deCena(t.c, t.r); usadas.add(x.t); q.push({ k: fala ? 'dizresp' : 'responde', x, antes: deCena(t.c, t.a), ops: com(x, falas.filter(y => y.g == x.g)) });
  };
  const completa = x => {
    const w = palavras(x.t).map(semPonto), i = sorteia(w.map((_, i) => i).filter(i => normal(w[i], l).length > 2), 1)[0]; if (i === undefined) return escolhe(x);
    const o = [...new Set(mist([...base, ...todas]).flatMap(y => palavras(y.t)).map(p => semPonto(p).toLowerCase()))].filter(p => normal(p, l).length > 2 && !w.some(v => normal(v, l) == normal(p, l)));
    q.push({ k: 'lacuna', x, i, certa: w[i], ops: mist([w[i], ...sorteia(o, 2)]) });
  };
  if (tipo == 'fala') { repete(); diga(); responde(1); repete(); diga(); }
  else if (cena) { ouve(pega(falas, curta(12))); responde(); completa(pega(falas, curta(9))); repete(); ouve(pega(falas, curta(12))); }
  else { ouve(pega(vistas)); escolhe(pega(vistas)); responde(); ouve(pega(falas, curta(9))); completa(pega(vistas, curta(9))); }
  return { tipo, l, cena, q, i: 0, res: [] };
}

function rodaQuiz(z) {
  const l = z.l, mudo = !Voz.tem(l); checaVoz(l);
  if (!S.cfg.gen) return perguntaGenero(() => rodaQuiz(criaQuiz(z.tipo, l, z.cena)));
  Voz.adianta(l, z.q.flatMap(p => [[p.x.g, p.x.t], ...(p.antes ? [[p.antes.g, p.antes.t]] : [])]));
  const diz = (x, v) => Voz.falar(x.t, l, { vel: v || S.cfg.vel, g: x.g });
  const sons = mudo ? '' : `<div class="sons"><button class="tocar gr" id="q-ouv" aria-label="Ouvir">${ic('som')}</button><button class="tocar" id="q-len" aria-label="Ouvir devagar">${ic('lento')}</button></div>`;
  const quem = x => x.cara ? `<div class="q-quem">${rosto(x.cara)}<b>${esc(x.nome)}</b></div>` : '';
  const ops = (p, f, lg) => `<div class="ops">${p.ops.map((o, i) => `<button class="op" data-i="${i}"${lg ? ` lang="${l}"` : ''}><kbd>${i + 1}</kbd>${esc(f(o))}</button>`).join('')}</div>`;
  const TELAS = {
    ouve: (p, x) => `<h2 class="ped" tabindex="-1">${mudo ? 'O que quer dizer?' : x.cara ? `O que ${esc(x.nome)} disse?` : 'O que você ouviu?'}</h2>${quem(x)}${mudo ? `<p class="alvo" lang="${l}">${esc(x.t)}</p>` : sons}${ops(p, o => o.pt)}`,
    escolhe: (p, x) => `<h2 class="ped" tabindex="-1">Como se diz em ${NOME[l]}?</h2><p class="alvo">${esc(x.pt)}</p>${ops(p, o => o.t, 1)}`,
    lacuna: (p, x) => `<h2 class="ped" tabindex="-1">Qual palavra falta?</h2>${sons}<p class="alvo" lang="${l}">${palavras(x.t).map((w, i) => i == p.i ? '<span class="vao">&nbsp;</span>' : esc(w)).join(' ')}</p><p class="pt">${esc(x.pt)}</p>${ops(p, o => o, 1)}`,
    responde: (p, x) => `${quem(p.antes)}<p class="q-antes" lang="${l}">“${esc(p.antes.t)}”</p>${sons}<h2 class="ped" tabindex="-1">Responda: ${esc(x.pt)}</h2>${ops(p, o => o.t, 1)}`,
    repete: (p, x) => `<h2 class="ped" tabindex="-1">Ouça e repita</h2>${quem(x)}<p class="alvo" lang="${l}">${esc(x.t)}</p><p class="pt">${esc(x.pt)}</p>${sons}<div class="falar"></div>`,
    diga: (p, x) => `<h2 class="ped" tabindex="-1">Diga em ${NOME[l]}</h2><p class="alvo">${esc(x.pt)}</p><p class="alvo oculto" lang="${l}">${esc(x.t)}</p><div class="falar"></div>`,
    dizresp: (p, x) => `${quem(p.antes)}<p class="q-antes" lang="${l}">“${esc(p.antes.t)}”</p>${sons}<h2 class="ped" tabindex="-1">Responda em voz alta: ${esc(x.pt)}</h2><p class="alvo oculto" lang="${l}">${esc(x.t)}</p><div class="falar"></div>`
  };
  function mostra() {
    Voz.parar(); Voz.paraDeOuvir(); if (z.i >= z.q.length) return fim();
    const p = z.q[z.i], x = p.x, fala = /repete|diz|diga/.test(p.k), som = p.antes || (/escolhe|diga/.test(p.k) ? null : x);
    const d = tela('licao quiz', `${barra(z.i, z.q.length)}<div class="corpo-l k-${p.k}">${TELAS[p.k](p, x)}</div><footer class="rod"></footer>`); d.dataset.lang = l;
    if ($('#q-ouv', d)) { $('#q-ouv', d).onclick = () => diz(som); $('#q-len', d).onclick = () => diz(som, .65); } if (som) diz(som);
    const pronto = ok => {
      if (d.dataset.fim) return; d.dataset.fim = 1; toca(ok); conta(l); z.res.push({ x, ok });
      /* errou: a frase entra na revisão de amanhã. acertou: só conta se a revisão dela já estava na hora */
      if (x.id) { const m = S.it[l + ':' + x.id]; if (!ok || m && m[1] <= hoje()) memoriza(l, x.id, ok); }
      salva(); const r = $('.rod', d); r.className = 'rod ' + (ok ? 'bom' : 'mal');
      r.innerHTML = `<div><b>${ok ? 'Isso!' : 'Quase. O certo é:'}</b><p lang="${l}">${esc(x.t)}</p><small>${esc(x.pt)}</small></div><button class="bot">${z.i + 1 < z.q.length ? 'Próxima' : 'Ver resultado'}</button>`;
      $('button', r).onclick = () => { z.i++; mostra(); }; $('button', r).focus({ preventScroll: true });
    };
    if (fala) ligaFala(d, x, l, (c, pulou) => { $('.oculto', d)?.classList.remove('oculto'); pronto(c && !pulou); if (p.k != 'repete') diz(x); }, x.g);
    else $$('.op', d).forEach(b => b.onclick = () => {
      if (d.dataset.fim) return; const certa = p.ops.indexOf(p.k == 'lacuna' ? p.certa : x), ok = +b.dataset.i == certa;
      b.classList.add(ok ? 'certa' : 'errada'); if (!ok) $(`.op[data-i="${certa}"]`, d).classList.add('certa');
      if (p.k == 'lacuna') $('.vao', d).textContent = p.certa; pronto(ok); if (p.k != 'ouve' || !ok) diz(x);
    });
    $('h2', d).focus({ preventScroll: true });
  }
  function fim() {
    const n = z.res.filter(r => r.ok).length, T = z.q.length, k = `quiz-${z.tipo == 'fala' ? 'fala' : 'rapido'}:${l}`, outro = z.tipo == 'fala' ? 'rapido' : 'fala';
    S.rec[k] = (S.rec[k] || 0) + n; salva(); S.cfg.som && bip([[523, 0, .15], [659, .12, .15], [784, .24, .3]]);
    const d = tela('licao quiz fim', `<header class="cab-l"><button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><b>${z.cena ? esc(z.cena.titulo) : QUIZ[z.tipo].t}</b></header><div class="corpo-l"><p class="q-nota"><b>${n}</b> de ${T}</p><h2>${n == T ? 'Tudo certo!' : n == T - 1 ? 'Faltou só uma.' : n >= T / 2 ? 'Bom começo.' : 'Ouça as frases abaixo e tente outra vez.'}</h2>
      <div class="roteiro">${z.res.map((r, i) => `<div class="frase ${r.ok ? 'sim' : 'nao'}"><button class="tocar" data-n="${i}" aria-label="Ouvir">${ic('som')}</button><div><b lang="${l}">${esc(r.x.t)}</b><span>${esc(r.x.pt)}</span></div>${ic(r.ok ? 'ok' : 'x')}</div>`).join('')}</div>
      <div class="acoes c"><button class="bot" id="q-mais">Mais cinco</button><button class="bot claro" id="q-outro">${ic(QUIZ[outro].i)}${QUIZ[outro].t}</button></div></div>`);
    d.dataset.lang = l; $$('[data-n]', d).forEach(b => b.onclick = () => diz(z.res[b.dataset.n].x));
    $('#q-mais', d).onclick = () => rodaQuiz(criaQuiz(z.tipo, l, z.cena)); $('#q-outro', d).onclick = () => rodaQuiz(criaQuiz(outro, l, outro == 'fala' ? z.cena : null)); $('#q-mais', d).focus({ preventScroll: true });
  }
  mostra();
}
A.quiz = v => rodaQuiz(criaQuiz(v, L()));
A.quizCena = v => { const [t, n] = v.split('.'), l = L(); rodaQuiz(criaQuiz('cena', l, t == 'nov' ? cenaNovela(+n, l) : cenaDoDia(+n, l))); };
