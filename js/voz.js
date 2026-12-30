/* Fala e escuta. Usa a voz do próprio aparelho; dentro do Claude, usa a voz do Claude quando faltar. */
const LOC = { fr: 'fr-FR', it: 'it-IT' };
const Voz = {
  vozes: [], claude: null, mudo: false, solta: false, preferClaude: false, micOff: false, _fim: null, _u: null,
  carrega() {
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
  tem(l) { return !!this.claude || this.local(l); },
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
  parar() {
    try { speechSynthesis.cancel(); } catch {}
    try { this.claude?.stop?.(); } catch {}
    const f = this._fim; this._fim = null; f?.(false);
  },
  /* resolve true quando terminou de falar; false se foi interrompida ou não há voz */
  falar(texto, l, { vel = 1, g = '', aoComecar } = {}) {
    this.parar(); texto = this.limpa(texto);
    return new Promise(ok => {
      let feito = false; const fim = r => { if (feito) return; feito = true; clearTimeout(limite); if (this._fim === fim) this._fim = null; ok(r); };
      this._fim = fim;
      let limite = setTimeout(() => fim(true), 6000 + texto.length * 160 / vel);
      const peloClaude = () => {
        if (!this.claude) { return fim(false); }
        aoComecar?.();
        this.claude.speak(texto, { rate: Math.max(.7, Math.min(1.5, vel)), language: l, voice: g == 'm' ? 'rounded' : 'airy' }).then(() => fim(true), e => { if (e?.code == 'not_granted') this.claude = null; fim(false); });
      };
      if (this.claude && (this.preferClaude || !this.local(l))) return peloClaude();
      if (!this.local(l)) return fim(false);
      const u = this._u = new SpeechSynthesisUtterance(texto), e = this.escolhe(l, g);
      u.lang = LOC[l]; if (e.v) u.voice = e.v; u.rate = vel; u.pitch = !g || e.certo ? 1 : g == 'm' ? .72 : 1.22;
      let comecou = false; const vigia = setTimeout(() => { if (!comecou && !feito) { this.mudo = !this.vozes.length; try { speechSynthesis.cancel(); } catch {} this.claude ? peloClaude() : fim(false); } }, 3500);
      u.onstart = () => { comecou = this.solta = true; clearTimeout(vigia); aoComecar?.(); };
      u.onend = () => { clearTimeout(vigia); fim(true); };
      u.onerror = ev => { clearTimeout(vigia); if (feito) return; if (/not-allowed|interrupted|canceled/.test(ev.error)) return fim(false); if (!this.vozes.length) this.mudo = true; this.claude ? peloClaude() : fim(false); };
      setTimeout(() => { if (!feito) try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch { fim(false); } }, 40);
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
  paraDeOuvir() { try { this._r?.stop(); } catch {} }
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
