/* Dá vida aos bonecos de js/arte.js: gestos, expressões, passos, boca no ritmo da voz e câmera.
   Cada parte do corpo persegue uma pose-alvo com suavidade; a pose vem do gesto do momento, da emoção da fala e de quem está ouvindo. */
const RAD = Math.PI, onda = (t, v, f = 0) => Math.sin(t * v + f), suave = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* bt/at = ombro e cotovelo do braço de trás; bf/af = do braço da frente (negativo vai para a frente). mt/mf = mão.
   cb = cabeça, cx = cabeça de lado, tr = tronco, y = altura, om = ombros. sob = sobrancelhas, ang = zanga (+) ou pena (-), ol = olhos, so = sorriso, gx/gy = olhar */
const DESCANSO = { bt: -8, at: -16, bf: 7, af: -14, mt: 'solta', mf: 'solta', cb: 0, cx: 0, tr: 0, y: 0, om: 0, sob: 0, ang: 0, ol: 1, so: .45, gx: 1.5, gy: .5 };
/* t = segundos desde o começo do gesto; o número é a duração */
const GESTOS = {
  aceno: [1.7, t => ({ bt: -138, at: -22 + 24 * onda(t, 13), mt: 'aberta', so: 1, cb: -4, sob: .7 })],
  peito: [1.5, t => ({ bf: -4, af: -112, mf: 'aberta', cb: 3, so: .6, sob: .3 })],
  oferece: [1.5, t => ({ bt: -52 + 4 * onda(t, 5), at: -38, mt: 'aberta', tr: 3, sob: .3 })],
  pergunta: [1.7, t => ({ bt: -34, at: -84 + 6 * onda(t, 6), mt: 'aberta', cb: -7, sob: 1, tr: 4 })],
  pinca: [1.8, t => ({ bt: -44 + 5 * onda(t, 9), at: -98 + 13 * onda(t, 9), mt: 'pinca', cb: -6, sob: .9, tr: 4 })],
  ombros: [1.6, t => ({ bt: -26, at: -98, bf: -14, af: -92, mt: 'aberta', mf: 'aberta', om: 7, cb: 7, sob: 1, so: -.5 })],
  nao: [1.3, t => ({ cx: 3.500 * onda(t, 15), cb: 2, bt: -48, at: -104 + 15 * onda(t, 15), mt: 'aponta', so: -.25, ang: .3 })],
  sim: [1.2, t => ({ cb: 8 * onda(t, 12), bt: -46, at: -78, mt: 'joia', so: .9, sob: .4 })],
  desculpa: [1.7, t => ({ bt: -44, at: -88, bf: -30, af: -86, mt: 'aberta', mf: 'aberta', cb: 9, ang: -1, sob: .6, so: .1, tr: 5 })],
  agradece: [1.6, t => ({ bf: -4, af: -114, mf: 'aberta', tr: 11 * Math.sin(Math.min(1, t / 1.3) * RAD), cb: 7, so: 1, ol: .7 })],
  frente: [1.6, t => ({ bt: -82, at: -10, mt: 'aponta', cb: 2, gx: 3, sob: .4 })],
  tras: [1.7, t => ({ bf: 62, af: -8, mf: 'aponta', cb: -5, gx: -3, sob: .4 })],
  cima: [1.5, t => ({ bt: -128, at: -28, mt: 'aponta', cb: -10, gy: -3, sob: .7 })],
  conta: [1.5, t => ({ bt: -48, at: -106, mt: 'aponta', sob: .4, cb: -2 })],
  susto: [1.5, t => ({ y: -13 * Math.max(0, Math.sin(Math.min(1, t / .32) * RAD)), bt: -84, at: -92, bf: -62, af: -104, mt: 'aberta', mf: 'aberta', ol: 1.35, sob: 1.6, tr: -7, so: -.1, cb: -5 })],
  pensa: [1.8, t => ({ bf: -26, af: -138, mf: 'punho', gx: -1, gy: -3.500, cb: -7, sob: .8, so: .1 })],
  ri: [1.5, t => ({ y: -2.500 * Math.abs(onda(t, 12)), cb: -9 + 3 * onda(t, 12), so: 1.2, ol: .28, bf: -4, af: -84, om: 2 * onda(t, 12) })],
  brinda: [1.5, t => ({ bt: -92, at: -40, mt: 'punho', so: 1, sob: .6, cb: -4 })],
  liga: [1.6, t => ({ bt: -52, at: -132, mt: 'punho', cb: 4 })],
  bravo: [1.6, t => ({ bt: -66, at: -60 + 14 * onda(t, 14), mt: 'aponta', ang: 1.1, so: -.8, tr: 6, sob: -.4 })],
  fala1: [1.6, t => ({ bt: -34 + 6 * onda(t, 4), at: -62 + 9 * onda(t, 5), mt: 'aberta' })],
  fala2: [1.5, t => ({ bt: -26, at: -76 + 10 * onda(t, 6), mt: 'solta', cb: 2 })],
  fala3: [1.6, t => ({ bt: -44, at: -46, bf: -16, af: -58 + 7 * onda(t, 5), mt: 'aberta', mf: 'aberta' })]
};
/* qual gesto combina com cada frase, lido na tradução em português */
const SINAIS = [
  [/^(olá|oi\b|bom dia|boa tarde|boa noite|tchau|até (logo|mais|amanhã|breve|já)|adeus|alô)/, 'aceno'],
  [/obrigad|agradeç|muito gentil/, 'agradece'],
  [/desculp|sinto muito|com licença|perdão|infelizmente|me perdi|que pena/, 'desculpa'],
  [/saúde!|brinde/, 'brinda'], [/meu deus|nossa|socorro|incrível|sério|não acredito|cuidado|roub|perdi |sumiu|quê\?|como assim|minha mala|ladr/, 'susto'],
  [/ha ha|engraçad|risos|brincadeira/, 'ri'],
  [/não sei|tanto faz|quem sabe|não entend/, 'ombros'],
  [/^não\b|^não,|proibid|nunca|acabou/, 'nao'], [/^sim\b|claro|perfeito|combinado|certo\b|com certeza|ótim|maravilh|fechad|concordo|está bem|tudo bem\./, 'sim'],
  [/à (direita|esquerda)|em frente|reto|ali\b|lá\b|fica (a|n)|por aqui|aquel/, 'frente'], [/atrás|voltar|de volta/, 'tras'], [/andar\b|lá em cima|céu|teto|torre|segundo andar/, 'cima'],
  [/hum|deixa eu ver|acho que|talvez|vejamos|pensar/, 'pensa'], [/telefon|lig(o|ar|ue)|celular|número/, 'liga'],
  [/\b(um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez)\b.*(euro|noite|pessoa|café|bilhete|passage|quilo|hora)|primeir|segund/, 'conta'],
  [/^(aqui está|aqui estão|pronto|toma|tome|pegue|para (você|o senhor|a senhora))|aqui está/, 'oferece'],
  [/\?$/, '?'], [/^eu\b|meu nome|me chamo|sou |estou |tenho |quero|queria|gostaria|preciso|gosto/, 'peito']
];
const ALEGRE = /!$|ótim|maravilh|perfeit|ador|amo |feliz|prazer|lind|gostos|delíci|obrigad|parabéns/, TRISTE = /infelizmente|dor|doente|triste|pena|desculp|sinto muito|perdi|quebrad|cansad|febre/, SUSTO = /meu deus|nossa|socorro|sério|não acredito|roub|sumiu|incrível/;
const emocao = pt => { pt = pt.toLowerCase(); return SUSTO.test(pt) ? { sob: 1.2, ol: 1.2, so: 0 } : TRISTE.test(pt) ? { ang: -.9, so: -.3, sob: .3 } : ALEGRE.test(pt) ? { so: .95, sob: .4 } : /\?/.test(pt) ? { sob: .6, so: .35 } : { so: .5 }; };
/* roteiro de gestos de uma fala: [momento de 0 a 1, gesto] */
function roteiroDe(pt, lang, cheia) {
  const fs = pt.match(/[^.!?]+[.!?…]*/g)?.map(x => x.trim()).filter(Boolean) || [pt], tot = fs.reduce((n, f) => n + f.length, 0); let pos = 0, ult = ''; const r = [];
  fs.forEach((f, i) => {
    let g = SINAIS.find(([re]) => re.test(f.toLowerCase()))?.[1]; if (g == '?') g = lang == 'it' ? 'pinca' : 'pergunta';
    if (!g || g == ult) g = ['fala1', 'fala2', 'fala3'][(f.length + i) % 3]; ult = g;
    r.push([pos / tot, g]); if (f.length > 34) r.push([(pos + f.length * .55) / tot, ['fala2', 'fala3', 'fala1'][(f.length + i) % 3]]); pos += f.length;
  });
  return r;
}

/* forma da boca pela letra que está sendo dita */
const VOGAL = { a: [1, 1, 0], à: [1, 1, 0], â: [1, 1, 0], e: [.72, 1.1, 0], é: [.72, 1.15, 0], è: [.85, 1.1, 0], ê: [.8, 1.1, 0], i: [.42, 1.3, 0], ì: [.42, 1.3, 0], y: [.42, 1.3, 0], o: [.8, 1, .75], ò: [.9, 1, .65], ô: [.75, 1, .85], œ: [.65, 1, .7], u: [.5, 1, 1], ù: [.5, 1, 1], û: [.5, 1, 1], m: [.02, 1, 0], b: [.04, 1, 0], p: [.04, 1, 0], f: [.16, 1.05, 0], v: [.16, 1.05, 0] };

class Boneco {
  constructor(el, id) {
    this.el = el; this.j = {}; for (const n of el.querySelectorAll('[data-j]')) (this.j[n.dataset.j] ||= []).push(n);
    this.p = ELENCO[id] || id; this.v = { ...DESCANSO }; this.x = 0; this.passo = 0; this.emo = {}; this.gesto = null; this.fila = []; this.obj = ''; this.fase = Math.random() * 9;
    this.prox = { pisca: 1 + Math.random() * 3, olha: 2, aceita: 1.5 }; this.pisca = 0; this.humor = {}; this.ultBoca = ''; this.maos = {}; this.nivel = 0;
  }
  faz(g, agora) { const d = GESTOS[g]; if (d) this.gesto = { f: d[1], ate: agora + d[0], de: agora }; }
  poe(n, t) { for (const e of this.j[n] || []) e.setAttribute('transform', t); }
  mao(n, forma) { if (this.maos[n] == forma) return; this.maos[n] = forma; for (const e of this.j[n] || []) e.innerHTML = MAOS[forma](this.p.pele); }
  quadro(t, dt, { fala, ouve, boca: b, anda }) {
    const alvo = { ...DESCANSO, ...this.humor, ...(fala || ouve ? this.emo : {}) }, v = this.v, w = t + this.fase;
    if (ouve) { alvo.cb = 3; alvo.tr = 1.5; if (t > this.prox.aceita) { this.aceno = t; this.prox.aceita = t + 1.6 + Math.random() * 2.2; } const a = t - (this.aceno ?? -9); if (a < .7) alvo.cb += 6 * Math.sin(a / .7 * RAD); }
    if (this.gesto) { if (t < this.gesto.ate) Object.assign(alvo, this.gesto.f(t - this.gesto.de)); else this.gesto = null; }
    /* objeto na mão da frente manda na pose desse braço */
    if (this.obj == 'mala') { alvo.bf = 12; alvo.af = 0; alvo.mf = 'punho'; } else if (this.obj == 'celular') { alvo.bf = 112; alvo.af = 108; alvo.mf = 'punho'; alvo.cb = (alvo.cb || 0) - 3; } else if (this.obj) { alvo.bf = -22; alvo.af = -66 + 2 * onda(w, 1.4); alvo.mf = 'punho'; if (this.goles && !fala && t > this.goles) { const g = t - this.goles; if (g < 1.5) { alvo.bf = -46; alvo.af = -112; alvo.cb = -8; } else this.goles = t + 5 + Math.random() * 5; } }
    /* respiração, balanço e ritmo da voz */
    alvo.y += .9 * onda(w, 1.9); alvo.tr += .8 * onda(w, .9); alvo.cb += .9 * onda(w, 1.1, 1);
    if (fala) { this.nivel += (b.a - this.nivel) * Math.min(1, dt * 7); alvo.cb += -5 * this.nivel + 2 * onda(w, 3.1); alvo.tr += 2.500 * this.nivel; alvo.sob += .7 * this.nivel; alvo.y -= 1.500 * this.nivel; }
    /* olhar: volta sempre para a outra pessoa */
    if (t > this.prox.olha) { this.desvio = Math.random() < .3 ? [-2.500 + Math.random() * 2, -1 + Math.random() * 2] : null; this.prox.olha = t + (this.desvio ? .5 : 1.8) + Math.random() * 1.500; }
    if (this.desvio && !ouve) { alvo.gx = this.desvio[0]; alvo.gy = this.desvio[1]; }
    if (t > this.prox.pisca) { this.pisca = t; this.prox.pisca = t + (Math.random() < .15 ? .28 : 2 + Math.random() * 3); }
    const fecha = Math.max(0, 1 - Math.abs(t - this.pisca - .07) / .08);
    const rap = { gx: 22, gy: 22, ol: 14, sob: 12, ang: 10, so: 9, cb: 10, cx: 26, tr: 7, y: 20, om: 11 };
    for (const k in DESCANSO) if (typeof v[k] == 'number') v[k] += ((alvo[k] ?? DESCANSO[k]) - v[k]) * (1 - Math.exp(-(rap[k] || 11.500) * dt)); else v[k] = alvo[k];
    /* pernas */
    let ct = -3, kt = 3, cf = 3, kf = 2, pt = 0, pf = 0, by = 0, bt = v.bt, bf = v.bf, at = v.at, af = v.af;
    this.anda = (this.anda || 0) + ((anda ? 1 : 0) - (this.anda || 0)) * Math.min(1, dt * 10);
    if (this.anda > .02) {
      const k = this.anda, f = this.passo, perna = f => { const s = Math.sin(f), jo = Math.max(0, Math.cos(f)); return [-30 * s, 6 + 46 * jo, -8 * s]; }, [a1, a2, a3] = perna(f), [b1, b2, b3] = perna(f + RAD);
      ct += (a1 - ct) * k; kt += (a2 - kt) * k; pt = a3 * k; cf += (b1 - cf) * k; kf += (b2 - kf) * k; pf = b3 * k; by = -4.500 * Math.abs(Math.cos(f)) * k + 2 * k;
      bt += (30 * Math.sin(f) - 4) * k; at -= 14 * k; if (!this.obj) { bf += (-30 * Math.sin(f)) * k; af -= 14 * k; } v.tr += (5 - v.tr) * k * .3;
    }
    const n = x => x.toFixed(2);
    this.poe('corpo', `translate(${n(this.x)} ${n(v.y + by)})`); this.poe('sombra', `translate(${n(this.x)} 0) scale(${n(1 + Math.min(0, v.y) * .012)} 1)`);
    this.poe('tronco', `rotate(${n(v.tr)} 0 -100)`); const cab = `translate(${n(v.cx)} ${n(-v.om * .15)}) rotate(${n(v.cb)})`; this.poe('cabeca', cab); this.poe('cabelo', cab);
    this.poe('bt', `translate(0 ${n(-v.om)}) rotate(${n(bt)})`); this.poe('at', `rotate(${n(at)})`); this.poe('bf', `translate(0 ${n(-v.om)}) rotate(${n(bf)})`); this.poe('af', `rotate(${n(af)})`);
    this.poe('ct', `rotate(${n(ct)})`); this.poe('kt', `rotate(${n(kt)})`); this.poe('pt', `rotate(${n(pt)})`); this.poe('cf', `rotate(${n(cf)})`); this.poe('kf', `rotate(${n(kf)})`); this.poe('pf', `rotate(${n(pf)})`);
    /* o objeto fica sempre em pé */
    if (this.obj) this.poe('obj', `rotate(${n(-(bf + af + v.tr) + (this.obj == 'celular' ? 14 : 0))}) translate(${this.obj == 'mala' ? '-4 -6' : this.obj == 'celular' ? '6 -2' : '2 0'}) scale(${n(this.salto = Math.min(1, (this.salto ?? 1) + dt * 5))})`);
    this.mao('mt', v.mt); this.mao('mf', v.mf);
    this.poe('s1', `translate(0 ${n(-v.sob * 4 + v.ang * 1.500)}) rotate(${n(v.ang * 13)})`); this.poe('s2', `translate(0 ${n(-v.sob * 4 + v.ang * 1.500)}) rotate(${n(-v.ang * 13)})`);
    const ab = Math.max(.06, Math.min(1.25, v.ol) * (1 - fecha)); this.poe('olho', `scale(1 ${n(ab)})`); this.poe('pup', `translate(${n(v.gx)} ${n(v.gy)})`); this.poe('palp', `translate(0 ${n((1 - Math.min(1, v.ol)) * 8 - (v.ol > 1 ? 6 : 0) - v.sob * 1.200)})`);
    const h = boca(fala ? b.a : v.so > 1 ? .3 : 0, fala ? b.l : 1, v.so, fala ? b.r : 0); if (h != this.ultBoca) { this.ultBoca = h; for (const e of this.j.boca || []) e.innerHTML = h; }
  }
}
