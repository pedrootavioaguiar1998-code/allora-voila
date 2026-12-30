/* Fala e escuta. Primeiro toca a fala gravada (pasta som/); se não houver, usa a voz do aparelho ou a do Claude. */
const LOC = { fr: 'fr-FR', it: 'it-IT' };
const TESTE = { fr: 'Bonjour ! Bienvenue en France.', it: 'Buongiorno! Benvenuti in Italia.' };

/* Falas gravadas. Cada pacote junta vários MP3 seguidos; SONS (js/sons.js) diz quais falas estão nele e o tamanho de cada uma.
   Um único elemento de áudio toca tudo: o iPhone o libera no primeiro toque, e ele soa mesmo no modo silencioso. */
/* velocidade em que as gravações já foram feitas: nela o som toca sem ser esticado, que é quando sai mais nítido */
const RITMO = .9;
const Som = {
  el: new Audio(), solto: false, pac: {}, ix: null, url: '', env: null,
  tem(l) { return typeof SONS != 'undefined' && Object.keys(SONS).some(p => p.startsWith(l + '-')); },
  indice() {
    if (this.ix) return this.ix;
    this.ix = new Map(); if (typeof SONS == 'undefined') return this.ix;
    for (const p in SONS) { let o = 0; for (const x of SONS[p].i.split(' ')) { const [k, n] = x.split(':'), t = parseInt(n, 36); this.ix.set(k, [p, o, t]); o += t; } }
    return this.ix;
  },
  /* pedaços de áudio para as partes de uma fala, ou null se faltar algum. g = personagem; sem ele, a voz das lições.
     Se a fala não foi gravada com esse personagem (cena montada pela pessoa), usa outra voz do mesmo gênero e muda o tom */
  acha(l, g, partes) {
    const ix = this.indice(), q = ELENCO[g], gen = q ? q.g : 'f', vozes = q ? [g, gen, 'alex' + gen, ...Object.keys(ELENCO).filter(k => ELENCO[k].g == gen)] : ['f', 'alexf', 'alexm'];
    for (const v of vozes) { const r = partes.map(t => ix.get(Voz.chave(l, v, t))); if (r.every(Boolean)) { r.tom = v == g || !q ? 1 : q.tom; return r; } }
    return null;
  },
  busca(p) { return this.pac[p] ||= fetch(SONS[p].a).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(e => { delete this.pac[p]; throw e; }); },
  libera() {
    if (this.solto || !this.el.paused) return;
    this.el.src = this.vazio ||= URL.createObjectURL(new Blob([Uint8Array.from(atob(SILENCIO), c => c.charCodeAt(0))], { type: 'audio/mpeg' }));
    this.el.play().then(() => { this.solto = true; }, e => { if (e?.name == 'AbortError') this.solto = true; });
  },
  /* volume da fala, 50 vezes por segundo, para a boca dos personagens */
  async mede(buf) {
    this.env = null; try {
      const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, a = await new Promise((ok, no) => new O(1, 1, 24000).decodeAudioData(buf, ok, no)), d = a.getChannelData(0), n = Math.floor(a.sampleRate / 50), e = [];
      for (let i = 0; i + n <= d.length; i += n) { let s = 0; for (let k = i; k < i + n; k += 2) s += d[k] * d[k]; e.push(Math.sqrt(s * 2 / n)); }
      const m = [...e].sort((x, y) => x - y)[Math.floor(e.length * .93)] || 1; this.env = e.map(x => Math.min(1, x / m));
    } catch {}
  },
  async toca(es, vel, vale, aoComecar) {
    const bs = await Promise.all(es.map(([p, o, n]) => this.busca(p).then(b => new Uint8Array(b, o, n)))); if (!vale()) return;
    const a = this.el, blob = new Blob(bs, { type: 'audio/mpeg' }); URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(blob); this.env = null; blob.arrayBuffer().then(b => this.mede(b));
    await new Promise((ok, erro) => { a.onended = ok; a.onerror = erro; a.src = this.url; const muda = es.tom && es.tom != 1 && vel > .85; a.preservesPitch = a.webkitPreservesPitch = !muda; a.defaultPlaybackRate = a.playbackRate = muda ? es.tom : vel / RITMO; /* voz emprestada: mudar a velocidade sem corrigir o tom faz soar como outra pessoa */ a.play().then(() => { this.solto = true; aoComecar?.(); }, erro); });
  }
};
const SILENCIO = '//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';

const Voz = {
  vozes: [], claude: null, mudo: false, solta: false, preferClaude: false, micOff: false, _fim: null, _u: null,
  carrega() {
    ['touchend', 'click', 'keydown'].forEach(t => addEventListener(t, () => Som.libera(), true));
    if (!('speechSynthesis' in window)) return;
    const pega = () => { this.vozes = speechSynthesis.getVoices() || []; };
    pega(); try { speechSynthesis.addEventListener('voiceschanged', pega); } catch { speechSynthesis.onvoiceschanged = pega; }
    /* O iPhone só libera a voz dentro de um toque de verdade (touchend ou click). Repete até a primeira fala sair. */
    const libera = () => {
      if (this.solta) return tipos.forEach(t => removeEventListener(t, libera, true));
      try { if (speechSynthesis.speaking) return; const u = new SpeechSynthesisUtterance('a'); u.volume = 0; u.rate = 2; u.onstart = () => { this.solta = true; }; speechSynthesis.speak(u); } catch {}
    }, tipos = ['touchend', 'click', 'keydown'];
    tipos.forEach(t => addEventListener(t, libera, true));
  },
  doIdioma(l) { return this.vozes.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(l)); },
  local(l) { return 'speechSynthesis' in window && !this.mudo && (this.vozes.length ? this.doIdioma(l).length > 0 : true); },
  tem(l) { return Som.tem(l) || !!this.claude || this.local(l); },
  escolhe(l, g) {
    const nov = /eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|compact/i;
    let vs = this.doIdioma(l); const bons = vs.filter(v => !nov.test(v.name)); if (bons.length) vs = bons;
    const reg = vs.filter(v => v.lang.replace('_', '-') == LOC[l]); if (reg.length) vs = reg;
    const homem = /thomas|nicolas|daniel|henri|paul|claude|jacques|luca|diego|giuseppe|cosimo|paolo|giorgio|male(?!.*fe)|-(frb|frd|itc|itd)-/i, mulher = /amelie|amélie|audrey|marie|virginie|aur[eé]lie|denise|hortense|julie|alice|federica|elsa|isabella|emma|female|google|-(fra|frc|ita|itb)-/i;
    const ord = v => (/natural|premium|enhanced|neural|google/i.test(v.name) ? 0 : 1);
    vs = [...vs].sort((a, b) => ord(a) - ord(b));
    return { v: g && vs.find(v => (g == 'm' ? homem : mulher).test(v.name)) || vs[0], certo: g && vs.some(v => (g == 'm' ? homem : mulher).test(v.name)) };
  },
  limpa(t) { return t.replace(/\.\.\./g, ' ').replace(/[()«»]/g, '').replace(/\u00a0/g, ' ').trim(); },
  /* código da fala: idioma, voz (personagem, ou f e m para as gerais) e texto */
  chave(l, g, t) { let h = 2166136261; for (const c of new TextEncoder().encode(`${l}|${g}|${this.limpa(t)}`)) h = Math.imul(h ^ c, 16777619); return (h >>> 0).toString(36); },
  /* em que ponto da fala estamos (p, de 0 a 1) e o volume agora (v) */
  compasso() {
    const e = Som.el; if (this.ritmo?.som) { const t = e.currentTime, d = e.duration; if (!(d > 0) || e.paused) return { p: 0, v: 0 }; return { p: t / d, v: Som.env ? Som.env[Math.floor(t * 50)] || 0 : .5 }; }
    if (!this.ritmo) return { p: 0, v: 0 }; const t = performance.now() - this.ritmo.de; return { p: Math.min(1, t / this.ritmo.dur), v: .5 + .5 * Math.sin(t / 48) * Math.sin(t / 131) };
  },
  /* deixa baixando o áudio que vai ser usado logo em seguida */
  adianta(l, falas) { if (this.preferClaude) return; for (const [g, t] of falas) Som.acha(l, g, [t])?.forEach(([p]) => Som.busca(p).catch(() => {})); },
  parar() {
    try { Som.el.pause(); } catch {}
    try { speechSynthesis.cancel(); } catch {}
    try { this.claude?.stop?.(); } catch {}
    const f = this._fim; this._fim = null; f?.(false);
  },
  /* resolve true quando terminou de falar, false se foi interrompida e null se não há como falar.
     partes: a mesma fala em pedaços, para juntar gravações (preços e trens) */
  async falar(texto, l, op = {}) {
    this.parar(); this.ritmo = null; const { g = '', partes = [texto] } = op, es = !this.preferClaude && Som.acha(l, g, partes);
    let r = es ? await this.grava(es, op) : null;
    if (r === null) r = await this.sintetiza(texto, l, op);
    if (r === null && !es && S.cfg.nome) { const alex = Som.acha(l, g, [texto.replaceAll(S.cfg.nome, 'Alex')]); if (alex) r = await this.grava(alex, op); }
    if (r === null) avisa('Não consegui tocar o som agora. Confira a internet e toque de novo.');
    return r;
  },
  grava(es, { vel = 1, aoComecar }) {
    return new Promise(ok => {
      let feito = false; const fim = r => { if (feito) return; feito = true; clearTimeout(limite); if (this._fim === fim) this._fim = null; ok(r); };
      this._fim = fim; const limite = setTimeout(() => { try { Som.el.pause(); } catch {} fim(null); }, 25000);
      this.ritmo = { som: 1 }; Som.toca(es, vel, () => !feito, aoComecar).then(() => fim(true), () => fim(null));
    });
  },
  sintetiza(texto, l, { vel = 1, g = '', aoComecar } = {}) {
    const quem = ELENCO[g], tom = quem?.tom || 1, dois = tom < .95; g = quem ? quem.g : g; texto = this.limpa(texto); const fala = aoComecar; aoComecar = () => { this.ritmo = { de: performance.now(), dur: texto.length * 68 / vel + 150, som: 0 }; fala?.(); };
    return new Promise(ok => {
      let feito = false; const fim = r => { if (feito) return; feito = true; clearTimeout(limite); if (this._fim === fim) this._fim = null; ok(r); };
      this._fim = fim;
      let limite = setTimeout(() => fim(true), 6000 + texto.length * 160 / vel);
      const peloClaude = () => {
        if (!this.claude) { return fim(null); }
        aoComecar?.();
        this.claude.speak(texto, { rate: Math.max(.7, Math.min(1.5, vel)), language: l, voice: g == 'm' ? (dois ? 'buttery' : 'rounded') : dois ? 'glassy' : 'airy' }).then(() => fim(true), e => { if (e?.code == 'not_granted') this.claude = null; fim(null); });
      };
      if (this.claude && (this.preferClaude || !this.local(l))) return peloClaude();
      if (!this.local(l)) return fim(null);
      const u = this._u = new SpeechSynthesisUtterance(texto), e = this.escolhe(l, g);
      u.lang = LOC[l]; if (e.v) u.voice = e.v; u.rate = vel; u.pitch = (!g || e.certo ? 1 : g == 'm' ? .72 : 1.22) * tom;
      let comecou = false; const vigia = setTimeout(() => { if (!comecou && !feito) { this.mudo = !this.vozes.length; try { speechSynthesis.cancel(); } catch {} this.claude ? peloClaude() : fim(null); } }, 3500);
      u.onstart = () => { comecou = this.solta = true; clearTimeout(vigia); aoComecar?.(); };
      u.onend = () => { clearTimeout(vigia); fim(true); };
      u.onerror = ev => { clearTimeout(vigia); if (feito) return; if (/interrupted|canceled/.test(ev.error)) return fim(false); if (ev.error == 'not-allowed') return fim(null); if (!this.vozes.length) this.mudo = true; this.claude ? peloClaude() : fim(null); };
      setTimeout(() => { if (!feito) try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch { fim(null); } }, 40);
    });
  },
  get podeOuvir() { return !this.micOff && !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  ouvir(l, parcial) {
    this.parar();
    return new Promise((ok, erro) => {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return erro('sem');
      const r = this._r = new R(); r.lang = LOC[l]; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
      let alts = [];
      r.onresult = e => { const x = e.results[e.results.length - 1]; alts = [...x].map(a => a.transcript); parcial?.(alts[0]); if (x.isFinal) { try { r.stop(); } catch {} } };
      r.onerror = e => { if (/not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error)) { this.micOff = true; erro('bloqueado'); } else erro(e.error); };
      r.onend = () => alts.length ? ok(alts) : erro('nada');
      try { r.start(); } catch { erro('nada'); }
    });
  },
  paraDeOuvir() { try { this._r?.stop(); } catch {} try { this._g?.(); } catch {} },
  /* grava até 7 segundos da voz da pessoa e devolve um endereço local; nada sai do aparelho */
  async gravaMinha(comecou) {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    try {
      const r = new MediaRecorder(s), p = []; r.ondataavailable = e => p.push(e.data); const fim = new Promise(ok => r.onstop = ok); r.start(); comecou?.();
      const t = setTimeout(() => this._g?.(), 7000); this._g = () => { clearTimeout(t); this._g = null; if (r.state != 'inactive') r.stop(); }; await fim;
      URL.revokeObjectURL(this._eu); return this._eu = URL.createObjectURL(new Blob(p, { type: r.mimeType }));
    } finally { s.getTracks().forEach(t => t.stop()); }
  },
  tocaMinha(url) { this.parar(); this.ritmo = null; const a = Som.el; a.onended = a.onerror = null; a.src = url; a.defaultPlaybackRate = a.playbackRate = 1; a.play().catch(() => {}); }
};

/* Números por extenso, 0 a 100 */
function numero(n, l) {
  if (l == 'fr') {
    const u = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' ');
    if (n < 20) return u[n]; if (n == 100) return 'cent';
    const d = Math.floor(n / 10), r = n % 10, t = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
    if (d < 7) return r == 0 ? t[d] : r == 1 ? t[d] + ' et un' : t[d] + '-' + u[r];
    if (d == 7) return r == 1 ? 'soixante et onze' : 'soixante-' + u[10 + r];
    return n == 80 ? 'quatre-vingts' : 'quatre-vingt-' + u[n - 80];
  }
  const u = 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' ');
  if (n < 20) return u[n]; if (n == 100) return 'cento';
  const t = 'x x venti trenta quaranta cinquanta sessanta settanta ottanta novanta'.split(' ')[Math.floor(n / 10)], r = n % 10;
  return r == 0 ? t : r == 1 || r == 8 ? t.slice(0, -1) + u[r] : r == 3 ? t + 'tré' : t + u[r];
}

/* Comparação tolerante: ignora acento, pontuação, maiúscula e troca algarismo por palavra */
const normal = (s, l) => s.replace(/(\d+)\s*(€|euros?)/gi, '$1 euro').replace(/\d+/g, n => +n <= 100 ? ' ' + numero(+n, l) + ' ' : n).toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function parecido(a, b, l) {
  a = normal(a, l).replace(/ /g, ''); b = normal(b, l).replace(/ /g, ''); if (!a || !b) return 0;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1)); p = q; }
  return 1 - p[b.length] / Math.max(a.length, b.length);
}

/* Efeitos sonoros curtos */
let _ctx; const bip = (notas, tipo = 'triangle') => { try { _ctx ||= new (window.AudioContext || window.webkitAudioContext)(); _ctx.resume?.(); notas.forEach(([f, t, d]) => { const o = _ctx.createOscillator(), g = _ctx.createGain(), z = _ctx.currentTime + t; o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, z); g.gain.linearRampToValueAtTime(.12, z + .015); g.gain.exponentialRampToValueAtTime(.001, z + d); o.connect(g).connect(_ctx.destination); o.start(z); o.stop(z + d); }); } catch {} };
