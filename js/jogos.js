/* Quatro jogos rápidos. */
const JOGOS = [
  { id: 'qual', t: 'Francês ou italiano?', d: 'Aparece uma frase, você diz de que lado ela é. 45 segundos.', u: 'pontos' },
  { id: 'preco', t: 'Quanto custa?', d: 'Ouça o preço no caixa e toque no valor certo.', u: 'acertos' },
  { id: 'painel', t: 'Painel da estação', d: 'O alto-falante anuncia o trem. Ache a linha certa antes que ele saia.', u: 'acertos' },
  { id: 'par', t: 'Pares contra o relógio', d: 'Ligue seis frases às traduções o mais rápido que puder.', u: 'pontos' }
];
const capaJogo = id => ({
  qual: `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ret(0, 0, 160, 170, '#2447d8') + ret(160, 0, 160, 170, '#d9341f')}<g font-weight="700" font-size="30" fill="#fff" text-anchor="middle"><text x="78" y="96">oui</text><text x="242" y="96">sì</text></g>${cam('M160 0 176 34 150 68 174 102 148 136 160 170', '#fff0')}${lin('M160-4 174 34 148 68 172 102 146 136 160 174', '#fff', 6)}</svg>`,
  preco: `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ret(0, 0, 320, 170, '#ffd53d')}<g transform="translate(160 86) rotate(-6)">${ret(-92, -46, 184, 92, '#20151a', 12)}${ret(-80, -34, 160, 54, '#8fe0a8', 5)}<text y="8" text-anchor="middle" font-size="40" font-weight="700" fill="#20151a">12,50 €</text>${faz(6, i => ret(-76 + i * 27, 27, 20, 10, '#fff', 3))}</g></svg>`,
  painel: `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ret(0, 0, 320, 170, '#cfe4f5')}${ret(40, 18, 240, 88, '#1c1b26', 8)}${faz(4, i => ret(56, 32 + i * 18, 96, 9, '#ffd53d', 1) + ret(166, 32 + i * 18, 40, 9, '#ffd53d', 1) + ret(224, 32 + i * 18, 34, 9, i == 2 ? '#ff8b7a' : '#8fe0a8', 1))}<g transform="translate(-20 118)">${ret(0, 0, 300, 60, 'var(--main)', 18)}${faz(5, i => ret(20 + i * 52, 12, 36, 22, '#fff', 5))}</g></svg>`,
  par: `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ret(0, 0, 320, 170, 'var(--sup)')}${[[36, 28], [36, 74], [36, 120]].map(([x, y], i) => ret(x, y, 100, 32, '#fff', 8) + ret(x + 14, y + 13, 50 + i * 10, 6, '#20151a', 3) + ret(x + 148, y, 100, 32, 'var(--main)', 8) + ret(x + 162, y + 13, 70 - i * 12, 6, '#fff', 3)).join('')}${lin('M136 44 184 90M136 90 184 136M136 136 184 44', '#20151a', 4)}</svg>`
})[id];
function telaJogos() {
  return `<section class="topo"><h1>Quiz e jogos</h1><p>Partidas de um minuto para a fila do banco. Contam como treino do dia.</p></section><section class="faixa"><h2>Quiz</h2>${botoesQuiz()}</section><section class="faixa"><h2>Jogos</h2><div class="jogos">${JOGOS.map(j => { const r = S.rec[j.id + (j.id == 'qual' ? '' : ':' + L())]; return `<button class="jogo" data-a="jogar" data-v="${j.id}">${capaJogo(j.id)}<span><b>${j.t}</b><small>${j.d}</small><em>${r ? `Recorde: ${r} ${j.u}` : 'Ainda sem recorde'}</em></span></button>`; }).join('')}</div></section>`;
}
/* Preços e anúncios de trem em pedaços: cada pedaço tem uma gravação, e o app junta */
const CENTAVOS = [20, 50, 80, 90], MINUTOS = [5, 10, 15, 20, 30, 40, 45, 50];
const CIDADES_TREM = { fr: ['Paris', 'Lyon', 'Marseille', 'Nice', 'Bordeaux', 'Lille', 'Strasbourg', 'Toulouse'], it: ['Roma', 'Milano', 'Napoli', 'Firenze', 'Venezia', 'Torino', 'Bologna', 'Verona'] };
const partesPreco = (e, c, l) => l == 'fr' ? [`${numero(e, l)} euro${e > 1 ? 's' : ''}`, ...(c ? [numero(c, l)] : [])] : [`${e == 1 ? 'un' : numero(e, l)} euro`, ...(c ? ['e ' + numero(c, l)] : [])];
const partesTrem = ({ c, h, m, v }, l) => { const n = x => numero(x, l); return l == 'fr' ? [`Le train pour ${c},`, `départ ${h == 21 ? 'vingt et une' : n(h)} heures ${n(m)},`, `partira du quai numéro ${n(v)}.`] : [`Il treno per ${c},`, `delle ore ${n(h)} e ${n(m)},`, `parte dal binario ${n(v)}.`]; };
A.jogar = id => {
  const l = L(); let vivo = true, rel; const J = JOGOS.find(j => j.id == id); if (id != 'qual' && id != 'par') checaVoz(l);
  const d = tela('jogo-t', `<header class="cab-l"><button class="ico" data-a="fechar" aria-label="Fechar">${ic('x')}</button><b>${J.t}</b><span class="placar" aria-live="polite"></span></header><div class="corpo-l j-${id}"></div>`, () => { vivo = false; clearInterval(rel); });
  d.dataset.lang = l; const z = $('.corpo-l', d), pl = $('.placar', d);
  const fim = (n, frase) => { clearInterval(rel); vivo = false; Voz.parar(); const k = id + (id == 'qual' ? '' : ':' + l), nov = n > (S.rec[k] || 0); if (nov) S.rec[k] = n; salva(); S.cfg.som && bip([[523, 0, .15], [659, .12, .15], [784, .24, .3]]); z.innerHTML = `<div class="fim-j"><p class="num">${n}</p><h2>${J.u}${nov ? ', novo recorde' : ''}</h2><p>${frase}</p><div class="acoes c"><button class="bot" data-a="jogar" data-v="${id}">Jogar de novo</button><button class="bot claro" data-a="fechar">Sair</button></div></div>`; $('.bot', z).focus(); };
  const relogio = (s, acabou) => { const t0 = Date.now(); const f = () => { const r = Math.max(0, s - Math.floor((Date.now() - t0) / 1000)); pl.textContent = r + ' s'; if (!r) { clearInterval(rel); acabou(); } }; f(); rel = setInterval(f, 250); return () => s - (Date.now() - t0) / 1000; };
  const semSom = !Voz.tem(l);

  if (id == 'qual') {
    let n = 0, seq = 0, er = 0; const pool = mist(IDS.filter(i => normal(F.fr[i].t, 'x') != normal(F.it[i].t, 'x') && !/francese|italian|français|portug/i.test(F.fr[i].t + F.it[i].t))); let k = 0, at;
    z.innerHTML = `<p class="alvo gigante"></p><p class="pt"></p><div class="lados"><button data-l="fr">Francês</button><button data-l="it">Italiano</button></div>`;
    const nova = () => { at = [Math.random() < .5 ? 'fr' : 'it', pool[k++ % pool.length]]; const x = F[at[0]][at[1]], a = $('.alvo', z); a.textContent = x.t; a.className = 'alvo gigante'; $('.pt', z).innerHTML = '&nbsp;'; };
    const resp = q => { if (!vivo || !at) return; const c = q == at[0], a = $('.alvo', z); conta(at[0]); toca(c); if (c) { n += 1 + Math.min(4, Math.floor(++seq / 5)); a.classList.add('ok'); } else { seq = 0; er++; a.classList.add('no'); } $('.pt', z).textContent = F[at[0]][at[1]].pt; at = null; setTimeout(() => vivo && nova(), c ? 320 : 1100); };
    $$('[data-l]', z).forEach(b => b.onclick = () => resp(b.dataset.l)); d.addEventListener('keydown', e => { if (e.key == 'ArrowLeft') resp('fr'); if (e.key == 'ArrowRight') resp('it'); });
    nova(); relogio(45, () => fim(n, er ? `${er} ${er == 1 ? 'troca' : 'trocas'}. Pista: palavra que termina em vogal costuma ser italiana.` : 'Nenhuma troca entre os dois idiomas.')); return;
  }
  if (id == 'par') {
    const pool = aprendidas(l).length >= 12 ? aprendidas(l) : IDS.filter(i => F[l][i].dia && F[l][i].dia <= Math.max(3, proximo(l))), ids = sorteia([...new Map(pool.map(i => [F[l][i].t, i])).values()].filter(i => F[l][i].t.length < 34), 6), a = mist(ids), b = mist(ids);
    z.innerHTML = `<div class="pares"><div>${a.map(i => `<button class="op" data-p="${i}">${esc(F[l][i].pt)}</button>`).join('')}</div><div>${b.map(i => `<button class="op" data-p="${i}" lang="${l}">${esc(F[l][i].t)}</button>`).join('')}</div></div>`;
    const resta = relogio(60, () => fim(0, 'O tempo acabou. Tente de novo com calma.')); ligaPares(z, l, () => { conta(l, 6); const r = Math.max(1, Math.round(resta() * 2)); clearInterval(rel); setTimeout(() => fim(r, 'Quanto mais tempo sobra, mais pontos.'), 500); }); return;
  }
  let i = 0, ac = 0; const N = id == 'preco' ? 10 : 6, prox = () => { if (!vivo) return; if (i >= N) return fim(ac, `${ac} de ${N}. ${ac >= N * .8 ? 'Ouvido pronto para a viagem.' : 'Ouça de novo quantas vezes quiser, sem pressa.'}`); i++; pl.textContent = `${i}/${N}`; id == 'preco' ? preco() : painel(); };
  const respondido = (c, txt) => { conta(l); toca(c); if (c) ac++; $('.resp', z).innerHTML = `<p lang="${l}">${esc(txt)}</p><button class="bot">${i >= N ? 'Ver resultado' : 'Próximo'}</button>`; $('.resp .bot', z).onclick = prox; $('.resp .bot', z).focus({ preventScroll: true }); };
  function preco() {
    const max = i < 4 ? 20 : i < 7 ? 60 : 99, e = 1 + Math.floor(Math.random() * max), c = i > 4 && Math.random() < .6 ? sorteia(CENTAVOS, 1)[0] : 0, partes = partesPreco(e, c, l), txt = partes.join(' '), f = (e, c) => `${e},${String(c).padStart(2, '0')} €`, ops = new Set([f(e, c)]);
    while (ops.size < 4) { const m = sorteia([1, -1, 10, -10, 2, 20, -20, 6], 1)[0], x = e + m; if (x > 0 && x < 100) ops.add(f(x, c && Math.random() < .3 ? sorteia(CENTAVOS, 1)[0] : c)); }
    z.innerHTML = `<h2 class="ped">${semSom ? 'Quanto é?' : 'Quanto deu?'}</h2>${semSom ? `<p class="alvo" lang="${l}">${esc(txt)}</p>` : `<div class="sons"><button class="tocar gr" id="ouv" aria-label="Ouvir">${ic('som')}</button><button class="tocar" id="len" aria-label="Ouvir devagar">${ic('lento')}</button></div>`}<div class="ops precos">${mist(ops).map((o, k) => `<button class="op"><kbd>${k + 1}</kbd><span>${o}</span></button>`).join('')}</div><div class="resp"></div>`;
    const fala = v => Voz.falar(txt, l, { vel: v, partes }); if (!semSom) { $('#ouv', z).onclick = () => fala(S.cfg.vel); $('#len', z).onclick = () => fala(.6); fala(S.cfg.vel); }
    $$('.op', z).forEach(b => b.onclick = () => { if (z.dataset.r == i) return; z.dataset.r = i; const k = $('span', b).textContent == f(e, c); b.classList.add(k ? 'certa' : 'errada'); if (!k) $$('.op', z).find(o => $('span', o).textContent == f(e, c)).classList.add('certa'); respondido(k, txt); });
  }
  function painel() {
    const cs = sorteia(CIDADES_TREM[l], 3), H = () => 6 + Math.floor(Math.random() * 16), M = () => sorteia(MINUTOS, 1)[0], V = () => 1 + Math.floor(Math.random() * 20);
    const certo = { c: cs[0], h: H(), m: M(), v: V() }, outros = [{ c: cs[0], h: certo.h, m: certo.m == 15 ? 45 : 15, v: certo.v % 20 + 1 }, { c: cs[1], h: certo.h, m: certo.m, v: (certo.v + 9) % 20 + 1 }, { c: cs[0], h: (certo.h - 6 + 10) % 16 + 6, m: certo.m, v: (certo.v + 4) % 20 + 1 }, { c: cs[2], h: H(), m: M(), v: certo.v }], T = mist([certo, ...outros]).sort((a, b) => a.h * 60 + a.m - b.h * 60 - b.m);
    const partes = partesTrem(certo, l), txt = partes.join(' ');
    z.innerHTML = `<h2 class="ped">Qual trem foi anunciado?</h2>${semSom ? `<p class="pt" lang="${l}">${esc(txt)}</p>` : `<div class="sons"><button class="tocar gr" id="ouv" aria-label="Ouvir o anúncio">${ic('som')}</button><button class="tocar" id="len" aria-label="Ouvir devagar">${ic('lento')}</button></div>`}<div class="painel"><div class="pl-c"><span>${l == 'fr' ? 'Destination' : 'Destinazione'}</span><span>${l == 'fr' ? 'Heure' : 'Ora'}</span><span>${l == 'fr' ? 'Quai' : 'Bin.'}</span></div>${T.map((t, k) => `<button data-k="${k}"><span>${t.c}</span><span>${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}</span><span>${t.v}</span></button>`).join('')}</div><div class="resp"></div>`;
    const fala = v => Voz.falar(txt, l, { vel: v, partes }); if (!semSom) { $('#ouv', z).onclick = () => fala(S.cfg.vel); $('#len', z).onclick = () => fala(.65); fala(S.cfg.vel); }
    $$('.painel button', z).forEach(b => b.onclick = () => { if (z.dataset.r == i) return; z.dataset.r = i; const k = T[b.dataset.k] == certo; b.classList.add(k ? 'certa' : 'errada'); if (!k) $(`[data-k="${T.indexOf(certo)}"]`, z).classList.add('certa'); respondido(k, txt); });
  }
  prox();
};

/* ---------- partida ---------- */
Voz.carrega(); prepara(); rota(); ligaClaude();
setTimeout(() => adiantaFrases(L(), doDia(proximo(L()))), 1200);
{ const s = sessaoSalva(); if (s && Date.now() - s.ts < 120000) comecaLicao(s); }
if ('serviceWorker' in navigator && /github\.io$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
