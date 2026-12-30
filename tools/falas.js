/* Lista tudo que o app fala, usando o próprio app aberto no navegador.
   Uso: node tools/falas.js http://localhost:8000/ falas.json   (precisa do Playwright) */
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [url, saida] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage();
  await p.goto(url);
  const r = await p.evaluate(() => {
    const m = new Map(), poe = (pac, l, g, t) => { const k = Voz.chave(l, g, t); if (!m.has(k)) m.set(k, { k, pac: l + '-' + pac, l, g, t: Voz.limpa(t) }); else if (m.get(k).t != Voz.limpa(t) || m.get(k).l != l) throw Error('chave repetida: ' + t); };
    S.cfg.nome = '';
    for (const gen of ['m', 'f']) { S.cfg.gen = gen; prepara(); for (const l of ['fr', 'it']) IDS.forEach(id => poe(F[l][id].dia || 'placas', l, 'f', F[l][id].t)); }
    for (const l of ['fr', 'it']) {
      poe('placas', l, 'f', TESTE[l]);
      /* cada personagem com a sua voz; a fala da outra pessoa também sai com o gênero oposto, para as cenas montadas */
      CENAS.forEach((c, i) => { const g = ELENCO[c.n].g, o = g == 'f' ? 'm' : 'f'; for (const [b, voz] of [[g, c.n], [o, o]]) for (const a of ['m', 'f']) linhasDe(c.l, l, a, b).forEach(x => poe(i + 1, l, x.q == 'A' ? 'alex' + a : voz, x.t)); });
      NOVELA.forEach((_, i) => { const c = cenaNovela(i + 1, l); c.linhas.forEach(x => poe('novela', l, vozDe(c, x.q), x.t)); });
      for (let e = 1; e < 100; e++) poe('precos', l, 'f', partesPreco(e, 0, l)[0]);
      CENTAVOS.forEach(c => poe('precos', l, 'f', partesPreco(1, c, l)[1]));
      CIDADES_TREM[l].forEach(c => poe('trens', l, 'f', partesTrem({ c, h: 6, m: 5, v: 1 }, l)[0]));
      for (let h = 6; h < 22; h++) MINUTOS.forEach(m => poe('trens', l, 'f', partesTrem({ c: 'x', h, m, v: 1 }, l)[1]));
      for (let v = 1; v < 21; v++) poe('trens', l, 'f', partesTrem({ c: 'x', h: 6, m: 5, v }, l)[2]);
    }
    return [...m.values()];
  });
  fs.writeFileSync(saida, JSON.stringify(r)); console.log(r.length, 'falas'); await b.close();
})();
