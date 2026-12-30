/* Todo o desenho do app é SVG gerado aqui: cartazes das cidades, cenários, bonecos, objetos, ícones e carimbos. */
let _uid = 0;
const nid = () => 'g' + (++_uid);
const faz = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const grad = (id, a, b, h) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const ret = (x, y, w, h, c, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${r ? ` rx="${r}"` : ''} ${e}/>`;
const cir = (x, y, r, c, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e}/>`;
const cam = (d, c, e = '') => `<path d="${d}" fill="${c}" ${e}/>`;
const lin = (d, c, w, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const nuvem = (x, y, s, c) => `<g class="nuvem" fill="${c}"><path transform="translate(${x} ${y}) scale(${s})" d="M0 30C-8 12 14 4 24 12 30-8 60-8 66 10 84 2 100 16 92 30Z"/></g>`;

const TINTA = {
  fr: { m:'#2447d8', f:'#172f9c', c:'#8fa3f2', s:'#ffd0da', a:'#ffd53d' },
  it: { m:'#d9341f', f:'#9c2213', c:'#ff9f80', s:'#c4e9e1', a:'#ffe14d' }
};

/* Casario em sequência: base de várias cidades */
function casas(x, y, lista, cores, janela, venez) {
  let s = '';
  lista.forEach(([w, h], i) => {
    const c = cores[i % cores.length];
    s += ret(x, y - h, w, h, c) + ret(x, y - h, w * .22, h, '#00000018') + ret(x - 2, y - h - 6, w + 4, 8, '#00000030');
    const cols = Math.max(2, Math.round(w / 26)), lins = Math.floor((h - 30) / 38), g = w / cols;
    for (let a = 0; a < lins; a++) for (let b = 0; b < cols; b++) {
      const jx = x + g * b + g / 2 - 5, jy = y - h + 14 + a * 38;
      s += ret(jx, jy, 10, 20, (a * 3 + b + i) % 5 == 0 ? '#ffe9a0' : janela, 1);
      if (venez) s += ret(jx - 5, jy, 4, 20, venez) + ret(jx + 11, jy, 4, 20, venez);
    }
    x += w;
  });
  return s;
}
const palmeira = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${lin('M0 0C8-60 2-110 14-160', '#6b4a35', 11)}${lin('M3 0C11-60 5-110 17-160', '#8c6448', 4)}
  ${[-165,-130,-90,-50,-15,20].map(a => `<path transform="translate(14 -160) rotate(${a})" d="M0 0C24-20 58-18 80 8 54-2 28 2 0 0Z" fill="${a < -80 ? '#1f7a54' : '#2b9a68'}"/>`).join('')}</g>`;
const pinheiro = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${lin('M0 0C2-40-2-70 0-100', '#5d4030', 9)}${cam('M-62-92C-58-128 58-134 64-94 40-84-40-82-62-92Z', '#2c7a4c')}${cam('M-50-104C-40-128 40-130 54-106 20-116-20-114-50-104Z', '#43a067')}</g>`;
const cipreste = (x, y, h) => cam(`M${x} ${y}c-${h * .16}-${h * .2}-${h * .1}-${h * .8} 0-${h}c${h * .1} ${h * .2} ${h * .16} ${h * .8} 0 ${h}Z`, '#1f6b47') + cam(`M${x} ${y}c${h * .16}-${h * .2} ${h * .1}-${h * .8} 0-${h}Z`, '#2f8a5c');

const CIDADES = {
  Paris() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#ffb9c9', '#ffe9c4')}${grad(b, '#3c5df0', '#172f9c')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(560, 150, 74, '#ffd53d')}
    ${nuvem(90, 90, 1.1, '#ffffffb8')}${nuvem(600, 60, .8, '#ffffffb8')}
    ${cam('M0 330C120 300 200 316 300 300S560 316 800 290V450H0Z', '#c5b3e6')}
    ${casas(0, 372, [[70, 60], [60, 78], [80, 58], [64, 74]], ['#a9b4ee', '#9aa8ea'], '#e9edff')}${casas(530, 372, [[70, 70], [66, 56], [72, 80], [62, 62]], ['#a9b4ee', '#9aa8ea'], '#e9edff')}
    <path d="M400 26C404 130 420 236 486 392H438C430 356 416 342 400 342S370 356 362 392H314C380 236 396 130 400 26Z" fill="url(#${b})"/>
    <path d="M400 26C404 130 420 236 486 392H462C410 250 402 130 400 26Z" fill="#6f88ff"/>
    ${ret(352, 286, 96, 12, '#172f9c', 2)}${ret(374, 196, 52, 10, '#172f9c', 2)}${ret(393, 24, 14, 10, '#172f9c', 2)}${lin('M400 24V4', '#172f9c', 4)}
    ${lin('M372 280 416 214M428 280 384 214M386 190 408 130M414 190 392 130M346 356 366 304M454 356 434 304', '#b9c6ff', 3)}
    ${faz(9, i => { const x = i * 96 - 20; return ret(x, 378, 92, 80, i % 2 ? '#1c3bbd' : '#2447d8') + cam(`M${x - 2} 380l12-24h72l12 24Z`, '#172f9c') + ret(x + 58, 344, 16, 18, '#ff9d8a') + ret(x + 22, 362, 12, 14, '#ffe9a0', 2) + ret(x + 14, 394, 12, 22, '#ffe9a0', 1) + ret(x + 40, 394, 12, 22, '#8fa3f2', 1) + ret(x + 66, 394, 12, 22, i % 3 ? '#8fa3f2' : '#ffe9a0', 1); })}`;
  },
  Lyon() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#9fc4ff', '#ffe0e6')}${grad(b, '#4668ea', '#2447d8')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(170, 110, 52, '#ffd53d')}${nuvem(330, 70, 1, '#ffffffc0')}
    ${cam('M0 260C180 150 420 120 620 190 700 220 760 250 800 250V450H0Z', '#7fb08a')}${cam('M0 290C180 200 420 190 620 230 700 250 760 270 800 270V450H0Z', '#5f9a72')}
    <g>${ret(438, 100, 100, 64, '#fff6ee')}${ret(438, 100, 26, 64, '#e2d3de')}${[432, 520].map(x => ret(x, 62, 22, 102, '#fffaf4') + ret(x, 62, 7, 102, '#e2d3de') + ret(x - 3, 58, 28, 8, '#d9c7d6')).join('')}${cam('M454 100 487 78 520 100Z', '#c4a9c0')}${cam('M476 164V136a11 11 0 0 1 22 0V164Z', '#6b7fd0')}</g>
    ${casas(0, 372, [[74, 130], [64, 152], [82, 122], [70, 164], [78, 136], [66, 156], [84, 126], [72, 150], [80, 132], [70, 160], [70, 128]], ['#ffc27a', '#ff9d8a', '#ffe0a3', '#f58a6b', '#ffd0da'], '#3b4a8a', '#fff')}
    ${ret(0, 372, 800, 78, `url(#${b})`)}${faz(18, i => ret((i * 137) % 780, 384 + (i * 29) % 58, 40 + (i * 17) % 50, 4, i % 3 ? '#8fa3f2' : '#ffd0da', 2))}
    ${cam('M90 398h150l-18 24H112Z', '#fff')}${ret(120, 382, 84, 18, '#ffd53d', 3)}`;
  },
  Nice() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#7cc3ff', '#fff0cf')}${grad(b, '#2aa3d8', '#2447d8')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(610, 100, 58, '#ffd53d')}${nuvem(120, 60, 1.1, '#fff')}
    ${cam('M800 210C700 170 640 190 560 214 500 230 470 236 440 238H800Z', '#8d8fd6')}${cam('M800 226C720 196 660 212 600 232H800Z', '#6d74c9')}
    ${ret(0, 236, 800, 150, `url(#${b})`)}${faz(16, i => ret((i * 149) % 790, 250 + (i * 23) % 80, 30 + (i * 13) % 50, 3, '#ffffff80', 2))}
    ${cam('M470 244 500 180 500 244Z', '#fff')}${cam('M504 244V190L526 244Z', '#ffd0da')}${cam('M458 248h78l-12 14h-54Z', '#172f9c')}
    ${cam('M0 322C160 300 300 330 460 352S740 384 800 380V450H0Z', '#ffe7b8')}${cam('M0 322C160 300 300 330 460 352S740 384 800 380V390C700 392 560 376 440 360S160 312 0 334Z', '#fff')}
    ${[[230, 372, '#ff6f61'], [420, 398, '#2447d8'], [600, 418, '#ffd53d']].map(([x, y, c]) => lin(`M${x} ${y}V${y - 62}`, '#fff', 4) + cam(`M${x - 44} ${y - 54}C${x - 30} ${y - 88} ${x + 30} ${y - 88} ${x + 44} ${y - 54}Z`, c) + cam(`M${x - 14} ${y - 54}C${x - 10} ${y - 78} ${x + 10} ${y - 78} ${x + 14} ${y - 54}Z`, '#fff')).join('')}
    ${palmeira(76, 420, 1.55)}${palmeira(720, 440, 1.3)}`;
  },
  'Mont Saint-Michel'() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#5b6fe0', '#ffc6cf')}${grad(b, '#ffc6cf', '#8fa3f2')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(230, 170, 60, '#ffe27a')}${nuvem(520, 80, 1.2, '#ffffff80')}${nuvem(60, 100, .8, '#ffffff70')}
    ${ret(0, 320, 800, 130, `url(#${b})`)}
    ${cam('M250 322C300 296 316 262 350 246L372 200 392 190V150L402 60 412 150V190L436 200 454 246C490 262 510 298 556 322Z', '#2b3c9c')}
    ${cam('M402 60 412 150V190L436 200 454 246C490 262 510 298 556 322H440C430 270 410 240 404 190Z', '#4a60cf')}
    ${ret(374, 192, 58, 44, '#1d2c7d')}${faz(5, i => ret(379 + i * 11, 200, 5, 26, '#ffe9a0', 2))}${ret(388, 146, 28, 46, '#1d2c7d')}${ret(394, 156, 5, 18, '#ffe9a0', 2)}${ret(405, 156, 5, 18, '#ffe9a0', 2)}
    ${faz(13, i => { const x = 296 + i * 18, h = 18 + (i * 7) % 16; return ret(x, 312 - h, 15, h + 10, i % 2 ? '#38499f' : '#5468d6') + cam(`M${x - 2} ${313 - h}l9-11 10 11Z`, '#1d2c7d') + ret(x + 5, 318 - h, 4, 6, '#ffe9a0'); })}
    ${faz(9, i => { const x = 330 + i * 18; return ret(x, 262 + (i % 3) * 5, 14, 24, i % 2 ? '#4a60cf' : '#38499f') + ret(x + 5, 270 + (i % 3) * 5, 4, 6, '#ffe9a0'); })}
    ${ret(264, 316, 282, 12, '#1d2c7d', 3)}<g opacity=".35" transform="matrix(1 0 0 -.4 0 455)">${cam('M264 322C300 296 316 262 350 246L372 200 402 60 436 200 454 246C490 262 510 298 546 322Z', '#2b3c9c')}</g>
    ${cam('M0 360C200 344 300 372 480 366S720 392 800 380V450H0Z', '#f4d3b0')}${cam('M0 400C220 384 420 410 800 396V450H0Z', '#e6b98f')}${lin('M560 326C640 340 700 352 800 356', '#f4d3b0', 9)}`;
  },
  Roma() {
    const a = nid(), b = nid();
    const and = (y, n, x0, x1, h) => faz(n, i => { const w = (x1 - x0) / n, x = x0 + w * i, k = Math.sin((i + .5) / n * Math.PI), d = 14 * k; return cam(`M${x + w * .2} ${y + d + h}V${y + d + h * .42}a${w * .3} ${w * .34} 0 0 1 ${w * .6} 0V${y + d + h}Z`, i < n * .55 ? '#8a2c18' : '#a83a20'); });
    return `<defs>${grad(a, '#8fd9cf', '#fff0b8')}${grad(b, '#f2a066', '#ffd29a', 1)}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(180, 120, 62, '#ffe14d')}${nuvem(560, 50, 1, '#ffffffc0')}${nuvem(320, 90, .7, '#ffffffa0')}
    ${cam('M0 320C120 280 260 300 400 290S700 270 800 300V450H0Z', '#6fbf9a')}
    <path d="M226 178C260 150 330 132 420 132 470 132 500 138 524 150L560 186 600 214V378C520 400 300 400 226 376Z" fill="url(#${b})"/>
    ${cam('M226 178C260 150 330 132 420 132 470 132 500 138 524 150 480 146 330 150 250 186Z', '#c9653a')}
    ${and(172, 9, 236, 528, 40)}${and(232, 11, 232, 596, 46)}${and(296, 11, 232, 598, 58)}
    ${lin('M228 224C340 246 500 246 598 226M228 288C340 310 500 310 600 288', '#c9653a', 5)}${lin('M228 180C340 204 470 200 540 172', '#ffe6c0', 5)}
    ${pinheiro(120, 392, 1.5)}${pinheiro(690, 400, 1.75)}${pinheiro(40, 410, 1.05)}
    ${cam('M0 380C200 368 600 372 800 384V450H0Z', '#d9341f')}${cam('M0 402C200 392 600 394 800 404V450H0Z', '#b52a18')}`;
  },
  Napoli() {
    const a = nid(), b = nid(), c = nid();
    return `<defs>${grad(a, '#ffd36b', '#ffb09a')}${grad(b, '#2fa79c', '#1c6f78')}${grad(c, '#b8443a', '#e27a5c')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(640, 96, 56, '#fff3b0')}
    <path d="M60 280C180 250 250 150 310 122 330 114 340 130 358 130S392 108 410 118C470 150 560 250 720 280Z" fill="url(#${c})"/>
    ${cam('M410 118C470 150 560 250 720 280H470C450 220 420 160 392 118 398 114 404 114 410 118Z', '#f29a78')}${nuvem(330, 78, .8, '#ffffffc8')}${nuvem(120, 70, 1, '#ffffffa0')}
    ${ret(0, 276, 800, 174, `url(#${b})`)}${faz(16, i => ret((i * 151) % 790, 288 + (i * 19) % 70, 30 + (i * 13) % 50, 3, '#ffffff66', 2))}
    ${[[330, 312, '#fff', '#d9341f'], [520, 334, '#ffe14d', '#2447d8']].map(([x, y, k, f]) => cam(`M${x} ${y}c20 14 60 14 80 0l-6 20h-66Z`, k) + ret(x + 26, y - 14, 26, 16, f, 2)).join('')}
    ${casas(560, 450, [[60, 92], [56, 118], [66, 100], [60, 128]], ['#ffb27a', '#ffe0a3', '#ff8f7a', '#fff0d8'], '#7a3b2e', '#2b8f88')}${casas(0, 450, [[62, 110], [58, 86], [60, 66]], ['#ffe0a3', '#ff8f7a', '#ffb27a'], '#7a3b2e', '#2b8f88')}
    ${lin('M-10 20C90 10 170 40 240 30', '#6b4a35', 9)}${[[40, 24, -20], [96, 26, 20], [150, 36, -10], [200, 36, 30]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C20-22 50-20 62 0 44 14 18 14 0 0Z" fill="#2f8a5c"/>`).join('')}
    ${[[70, 62], [128, 74], [186, 66]].map(([x, y]) => lin(`M${x} ${y - 34}V${y - 18}`, '#2f8a5c', 4) + `<ellipse cx="${x}" cy="${y}" rx="17" ry="22" fill="#ffe14d"/><path d="M${x - 8} ${y - 14}c-8 10-6 22 0 28" stroke="#fff6b8" stroke-width="4" fill="none" stroke-linecap="round"/>` + cam(`M${x - 5} ${y + 20}l5 8 5-8Z`, '#e8c21c')).join('')}`;
  },
  Venezia() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#9fe0d6', '#ffd9c2')}${grad(b, '#3fb3a8', '#176a72')}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(250, 130, 56, '#ffe14d')}${nuvem(380, 60, 1, '#ffffffc0')}${nuvem(80, 80, .7, '#ffffffa0')}
    ${casas(0, 300, [[60, 70], [70, 88], [56, 64], [66, 80], [70, 70]], ['#ff9f80', '#ffd29a', '#e8694c', '#fff0d8'], '#8a3c2c')}
    ${ret(560, 72, 38, 230, '#d9583a')}${ret(560, 72, 12, 230, '#b5432b')}${ret(554, 96, 50, 26, '#fff4e4')}${cam('M556 72 579 14 602 72Z', '#2b8f88')}${cam('M579 14 602 72H584Z', '#4fb3a8')}${faz(3, i => ret(560 + i * 14, 100, 8, 18, '#8a3c2c', 4))}
    ${ret(640, 210, 150, 92, '#fff0e0')}${cam('M664 212C660 156 760 156 756 212Z', '#7fcabf')}${cam('M710 170C740 172 756 190 756 212H716Z', '#a9e0d8')}${ret(704, 146, 12, 18, '#fff0e0')}${cam('M702 148l8-20 8 20Z', '#2b8f88')}${faz(4, i => cam(`M${650 + i * 35} 302V262a12 12 0 0 1 24 0V302Z`, '#c06a4c'))}
    ${ret(0, 300, 800, 150, `url(#${b})`)}${faz(20, i => ret((i * 143) % 790, 312 + (i * 31) % 120, 30 + (i * 17) % 60, 4, i % 4 ? '#ffffff55' : '#ffb09a88', 2))}
    ${cam('M170 330C190 366 230 376 330 376S500 372 540 312C546 304 536 300 530 308 506 344 440 350 330 350S210 346 186 322C176 314 166 320 170 330Z', '#231a24')}${cam('M186 322C210 346 230 350 330 350S506 344 530 308C500 352 440 358 330 358S210 356 186 322Z', '#4b3a4c')}${ret(300, 334, 70, 18, '#d9341f', 5)}
    ${lin('M452 344 430 412', '#8c6448', 5)}<g>${ret(440, 262, 18, 50, '#fff', 7)}${faz(4, i => ret(440, 268 + i * 11, 18, 5, '#d9341f'))}${ret(441, 306, 7, 42, '#231a24')}${ret(450, 306, 7, 42, '#231a24')}${cir(449, 248, 12, '#eab98f')}${cam('M432 242h34l-6-6h-22Z', '#ffe14d')}${lin('M456 274 460 318', '#fff', 8)}</g>
    ${[[60, 240], [104, 262], [700, 250], [750, 230]].map(([x, y]) => ret(x, y, 14, 210, '#fff', 4) + faz(9, i => cam(`M${x} ${y + 10 + i * 22}l14-8v10l-14 8Z`, '#d9341f')) + cir(x + 7, y - 2, 9, '#ffe14d')).join('')}`;
  },
  Firenze() {
    const a = nid(), b = nid();
    return `<defs>${grad(a, '#ffd36b', '#ffe9d0')}${grad(b, '#c43a22', '#ef7350', 1)}</defs>${ret(0, 0, 800, 450, `url(#${a})`)}${cir(150, 120, 58, '#fff6c4')}${nuvem(600, 60, 1, '#ffffffc0')}
    ${cam('M0 270C100 220 220 230 330 250S600 200 800 240V450H0Z', '#9fcfa0')}${cam('M0 300C160 260 300 290 460 280S700 260 800 280V450H0Z', '#6fb583')}
    ${cipreste(60, 300, 90)}${cipreste(92, 306, 70)}${cipreste(716, 292, 96)}${cipreste(752, 296, 76)}
    <path d="M296 236C296 130 350 86 412 86S528 130 528 236Z" fill="url(#${b})"/>${lin('M412 88C380 120 360 176 356 236M412 88C420 120 424 180 424 236M412 88C452 116 480 170 488 236', '#fff0e0', 5)}
    ${ret(398, 54, 28, 36, '#fff6ea', 2)}${cam('M396 56 412 26 428 56Z', '#c43a22')}${cir(412, 22, 6, '#ffe14d')}
    ${ret(288, 234, 248, 100, '#fff6ea')}${ret(288, 234, 60, 100, '#ead6c8')}${ret(284, 230, 256, 10, '#c9a48e')}${faz(6, i => cir(312 + i * 40, 266, 12, '#2f7f6a') + cir(312 + i * 40, 266, 7, '#fff6ea'))}${lin('M290 296H534', '#2f7f6a', 4)}
    ${ret(566, 96, 56, 238, '#fff6ea')}${ret(566, 96, 16, 238, '#ead6c8')}${ret(560, 88, 68, 12, '#c9a48e')}${faz(4, i => ret(572, 116 + i * 52, 44, 3, '#2f7f6a') + ret(580, 126 + i * 52, 10, 28, '#8a3c2c', 5) + ret(600, 126 + i * 52, 10, 28, '#8a3c2c', 5))}
    ${faz(10, i => { const x = i * 88 - 30, y = 336 + (i % 3) * 14; return ret(x, y, 90, 120, ['#ffd9a3', '#ffc27a', '#ffe9c8'][i % 3]) + cam(`M${x - 6} ${y + 4}L${x + 20} ${y - 22}H${x + 74}L${x + 98} ${y + 4}Z`, i % 2 ? '#d9341f' : '#b52a18') + ret(x + 18, y + 20, 14, 24, '#8a3c2c', 2) + ret(x + 54, y + 20, 14, 24, '#2f7f6a', 2); })}`;
  }
};
const cartaz = (nome, vb = '0 0 800 450') => `<svg class="cartaz" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CIDADES[nome]()}</svg>`;

/* Objetos de mão, desenhados em torno de 0,0 */
const OBJ = {
  cafe: ret(-13, -14, 24, 20, '#fff', 4) + lin('M11-10c10 0 10 12 0 12', '#fff', 4) + ret(-10, -13, 18, 4, '#6b3f25', 2) + ret(-18, 7, 36, 5, '#e3e3ea', 2) + `<g class="vapor">${lin('M-5-20c-4-5 4-8 0-14M5-20c-4-5 4-8 0-14', '#ffffffb0', 3)}</g>`,
  vinho: cam('M-10-34H10C12-14 4-10 2-8V8H8V12H-8V8H-2V-8C-4-10-12-14-10-34Z', '#ffffffb8') + cam('M-9.500-24H9.500C9-13 3-11 0-11S-9-13-9.500-24Z', '#a3163a'),
  chave: `<g transform="rotate(20)">${cir(0, -6, 9, '#ffd53d')}${cir(0, -6, 4, '#8a6a00')}${ret(-3, 2, 6, 24, '#ffd53d')}${ret(3, 16, 7, 4, '#ffd53d')}${ret(3, 22, 5, 4, '#ffd53d')}</g>`,
  bilhete: `<g transform="rotate(-10)">${ret(-22, -14, 44, 24, '#fff', 3)}${ret(-22, -14, 44, 7, '#2447d8', 2)}${ret(-16, -2, 20, 3, '#9aa')}${ret(-16, 3, 14, 3, '#9aa')}${lin('M10-6V9', '#9aa', 2, 'stroke-dasharray="2 4"')}</g>`,
  sacola: cam('M-18-2H18L22 40H-22Z', '#fff') + cam('M4-2H18L22 40H8Z', '#e6dfe6') + lin('M-9-2C-9-20 9-20 9-2', '#8c6448', 4) + cir(-4, 20, 7, '#ff6f61'),
  mapa: `<g transform="rotate(-6)">${cam('M-30-20 -10-14 10-20 30-14V18L10 12-10 18-30 12Z', '#fff')}${cam('M-10-14 10-20V12L-10 18Z', '#d8ecd9')}${lin('M-22 4C-10-10 4 10 20-6', '#ff6f61', 3, 'stroke-dasharray="4 5"')}</g>`,
  pao: `<g transform="rotate(-24)">${ret(-34, -8, 68, 16, '#e0a050', 8)}${lin('M-20-4l8 8M-4-4l8 8M12-4l8 8', '#a8672a', 3)}</g>`,
  celular: ret(-9, -20, 18, 34, '#20202b', 4) + ret(-6, -16, 12, 24, '#8fd0ff', 2),
  mala: ret(-20, 14, 40, 52, '#ff8a3d', 6) + ret(-20, 14, 12, 52, '#d96a22', 5) + lin('M-9 14V0H9V14', '#444455', 4) + cir(-12, 70, 5, '#333') + cir(12, 70, 5, '#333') + lin('M0 22V58M9 22V58', '#d96a22', 3),
  remedio: ret(-12, -14, 24, 28, '#fff', 3) + ret(-12, -14, 24, 8, '#0c8a5a', 3) + ret(-2.5, -2, 5, 13, '#0c8a5a') + ret(-6.500, 2, 13, 5, '#0c8a5a'),
  conta: ret(-13, -22, 26, 38, '#fff', 1) + faz(4, i => ret(-8, -16 + i * 7, i == 3 ? 10 : 16, 2.5, i == 3 ? '#20202b' : '#99a')) + cam('M-13 16l5 5 4-5 4 5 4-5 4 5 5-5Z', '#fff')
};

/* Boneco articulado: origem nos pés, olhando para a direita, ~290 de altura.
   Cada parte móvel é um <g data-j="..."> que js/anima.js gira; parado, fica na pose de descanso abaixo. */
const JUNTAS = { bt: [22, -188, -8], at: [0, 38, -16], bf: [-20, -188, 7], af: [0, 38, -14], ct: [11, -102, -3], kt: [0, 46, 3], cf: [-11, -102, 3], kf: [0, 46, 2] };
const MAOS = {
  solta: p => cam('M-8-3C-9 8-7 17 0 18 8 17 9 6 8-3Z', p) + lin('M7 1c5 3 6 7 4 10', p, 6),
  aberta: p => cam('M-9-3C-10 8-6 13 0 13S10 8 9-3Z', p) + lin('M-7 9-9 21M-2 11-2.500 25M3 11 4.500 24M7 8 11 19', p, 5.500) + lin('M8 1 16 7', p, 6),
  aponta: p => cam('M-9-3C-10 9-6 14 0 14S10 9 9-3Z', p) + lin('M3 10 5 29', p, 6) + lin('M8 1 13 8', p, 6),
  pinca: p => cam('M-9-3C-9 6-7 11-3 22H3C7 11 9 6 9-3Z', p) + lin('M-5 8-1 23M0 9 0 24M5 8 1 23', '#00000022', 1.500),
  joia: p => cam('M-9-3C-10 9-6 15 0 15S10 9 9-3Z', p) + lin('M7 4 19 1', p, 7),
  punho: p => cam('M-9-3C-11 9-7 15 0 15S11 9 9-3Z', p)
};
/* boca: a = abertura (0 a 1), l = largura, s = sorriso (-1 a 1), r = arredondada (0 a 1) */
function boca(a, l = 1, s = .5, r = 0) {
  const w = (9.500 * l) * (1 - r * .48), y = -222, x = 14;
  if (a < .07) return `<path d="M${x - w} ${y - s * 2.500}Q${x} ${y + s * 7} ${x + w} ${y - s * 3}" fill="none" stroke="#7a2230" stroke-width="3" stroke-linecap="round"/>`;
  const h = 3 + a * 13 * (1 - r * .12), c = y - s * 1.500, t = c + h, f = n => n.toFixed(1);
  return `<path d="M${f(x - w)} ${f(c)}Q${x} ${f(c - 2 - r * 4)} ${f(x + w)} ${f(c - s)}Q${f(x + w * .8)} ${f(t)} ${x} ${f(t)}T${f(x - w)} ${f(c)}Z" fill="#6b1626"/>` + (r < .5 ? `<path d="M${f(x - w * .72)} ${f(c - .4)}Q${x} ${f(c - 1.500)} ${f(x + w * .74)} ${f(c - s)}L${f(x + w * .55)} ${f(c + 2.800)}Q${x} ${f(c + 3.600)} ${f(x - w * .55)} ${f(c + 2.800)}Z" fill="#fff"/>` : '') + (a > .35 ? `<ellipse cx="${x}" cy="${f(t - 2.400)}" rx="${f(w * .46)}" ry="2.200" fill="#ff8b8b"/>` : '');
}
/* id do elenco, ou um objeto com a mesma forma (figurantes) */
function pessoa(id) {
  const p = ELENCO[id] || id, som = c => `style="fill:color-mix(in srgb,${c} 80%,#20123c)"`, escuro = c => `color-mix(in srgb,${c} 82%,#20123c)`;
  const cab = p.cab, clp = nid(), cl2 = nid(), velho = p.est == 'careca' || p.est == 'chanel', solto = p.est == 'longo' || p.est == 'chanel';
  const franja = cam('M-31-240C-40-294 34-302 37-258 24-268 4-272-8-266-18-261-22-252-23-240Z', cab);
  const E = {
    curto: ['', franja + lin('M-12-282C0-290 18-288 26-278', '#ffffff1c', 4)],
    careca: ['', cam('M-31-238C-36-262-30-268-25-268-20-262-23-248-23-238Z', cab) + lin('M4-279C12-280 20-276 24-270', '#ffffff60', 4)],
    longo: [cam('M-32-250C-42-304 42-304 37-250 42-215 36-186 24-166-4-156-34-160-44-172-46-200-38-225-32-250Z', cab), franja + lin('M-14-282C0-290 18-288 26-278', '#ffffff1c', 4)],
    chanel: [cam('M-33-250C-44-304 44-304 38-250 42-228 38-216 34-210 14-202-18-202-38-210-42-222-38-236-33-250Z', cab), franja],
    coque: [cir(-22, -288, 16, cab), franja + lin('M-12-282C0-290 18-288 26-278', '#ffffff1c', 4)],
    cacheado: [[[-30, -246, 14, -32, -262, 14, -24, -278, 15, -8, -288, 15, 10, -290, 15, 26, -280, 14, 35, -264, 12], p.g == 'f' ? [-34, -228, 14, -32, -212, 13] : []].flat().reduce((s, v, i, a) => i % 3 ? s : s + cir(a[i], a[i + 1], a[i + 2], cab), ''), cam('M-30-246C-34-288 32-296 36-262 28-258 24-268 14-262 8-270-2-268-6-260-16-264-20-252-22-240Z', cab)]
  }[p.est];
  const manga = p.jaleco ? '#fff' : p.cor, j = (n, dentro) => { const [x, y, a] = JUNTAS[n]; return `<g transform="translate(${x} ${y})"><g data-j="${n}" transform="rotate(${a})">${dentro}</g></g>`; };
  const mao = q => `<g transform="translate(0 32)"><g data-j="${q == 'f' ? 'mf' : 'mt'}" data-mao="solta">${MAOS.solta(p.pele)}</g></g>`;
  const braco = q => { const cor = q == 't' ? escuro(manga) : manga; return j('b' + q, `${q == 'f' ? '<path d="M3 2V38" stroke="#20123c26" stroke-width="24" stroke-linecap="round"/>' : ''}<path d="M0 0V37" style="stroke:${cor}" stroke-width="22" stroke-linecap="round"/>` + j('a' + q, `${q == 'f' ? '<path d="M3 1V23" stroke="#20123c26" stroke-width="21" stroke-linecap="round"/>' : ''}<path d="M0 0V22" style="stroke:${cor}" stroke-width="19" stroke-linecap="round"/>` + lin('M0 25V33', p.pele, 14) + mao(q) + (q == 'f' ? '<g transform="translate(0 42)"><g class="mao" data-j="obj"></g></g>' : ''))); };
  const pc = p.saia ? p.pele : p.baixo, gr = p.saia ? 15 : 24;
  const perna = q => { const cor = q == 't' ? escuro(pc) : pc; return j('c' + q, `<path d="M0 0V44" style="stroke:${cor}" stroke-width="${gr}" stroke-linecap="round"/>` + j('k' + q, `<path d="M0 0V42" style="stroke:${cor}" stroke-width="${gr - 2}" stroke-linecap="round"/><g transform="translate(0 44)"><g data-j="p${q}">${cam('M-11 10C-12-6 5-8 10 0 20 2 25 5 25 10Z', '#2a2230')}${ret(-11, 8, 36, 4, '#00000050', 2)}</g></g>`)); };
  const olho = (x, r, n, cil) => `<g transform="translate(${x} -248)"><clipPath id="${n}"><ellipse rx="${r}" ry="${r + 1.600}"/></clipPath><g data-j="olho"><ellipse rx="${r}" ry="${r + 1.600}" fill="#fff"/><g clip-path="url(#${n})"><g data-j="pup" transform="translate(1.500 .5)"><circle r="4.200" fill="#2a1a20"/><circle cx="1.500" cy="-1.700" r="1.400" fill="#fff"/></g><path data-j="palp" d="M-10-22H10V-5H-10Z" style="fill:${escuro(p.pele)}"/></g>${lin(`M${-r} -2C${-r + 1}-${r + 3} ${r - 1}-${r + 3} ${r}-2`, '#2a1a20', p.g == 'f' ? 3 : 2)}${cil && p.g == 'f' ? lin(`M${1 - r}-4l-3.500-2.500`, '#2a1a20', 2) : ''}</g></g>`;
  const csob = p.est == 'careca' ? '#a9a5b0' : p.est == 'chanel' ? '#8f8b98' : cab, esp = p.g == 'f' ? 3 : 4;
  return `<ellipse data-j="sombra" cx="0" cy="2" rx="52" ry="8" fill="#00000026"/><g data-j="corpo">
  ${perna('t')}${perna('f')}<g data-j="tronco">
  ${solto ? `<g transform="translate(0 -212)"><g data-j="cabelo"><g transform="translate(0 212)">${E[0]}</g></g></g>` : ''}${p.mochila ? ret(-52, -196, 34, 74, '#e8553d', 12) + ret(-52, -160, 20, 34, '#c23f2a', 8) : ''}
  ${braco('t')}
  ${p.saia ? cam('M-32-118H32L42-52C20-46-20-46-42-52Z', p.baixo) + `<path d="M-32-118H-10L-20-48C-30-49-36-50-42-52Z" ${som(p.baixo)}/>` : ''}
  <clipPath id="${clp}"><path d="M-37-190C-37-206-24-210-12-211H14C28-210 37-204 37-190L33-96C10-88-12-88-33-96Z"/></clipPath>
  <g clip-path="url(#${clp})">${ret(-40, -214, 80, 128, p.cor)}<path d="M-40-214H-14L-8-86H-40Z" ${som(p.cor)}/>${p.avental ? ret(-22, -170, 50, 90, p.avental, 4) + lin('M-22-168-10-212M28-168 18-212', p.avental, 6) + ret(-8, -128, 26, 18, '#ffffff22', 4) : ''}${p.jaleco ? ret(-40, -214, 34, 128, '#fff') + ret(22, -214, 20, 128, '#fff') + ret(-6, -214, 28, 128, '#4fb3a8') + lin('M-6-210V-90M22-210V-90', '#d5dbe4', 3) : ''}${p.mochila ? lin('M-18-212C-14-180-18-160-24-140', '#e8553d', 9) : ''}${!p.avental && !p.jaleco && !p.saia ? ret(-40, -100, 80, 20, '#00000022') : ''}</g>
  ${ret(-10, -226, 20, 22, p.pele, 6)}<path d="M-10-216H10V-210C4-206-4-206-10-208Z" ${som(p.pele)}/>
  <g transform="translate(0 -212)"><g data-j="cabeca"><g transform="translate(0 212)">${solto ? '' : E[0]}<ellipse cx="3" cy="-246" rx="32" ry="35" fill="${p.pele}"/>${cir(-27, -242, 7, p.pele)}${lin('M-29-244c3-2 5 0 4 4', '#00000030', 2)}
   <circle cx="-7" cy="-231" r="6.500" fill="#ff6f6138"/><circle cx="31" cy="-231" r="4.500" fill="#ff6f6138"/>
   ${p.barba ? cam('M-29-240C-30-206 0-204 14-209 30-214 36-230 35-242 30-232 26-234 14-235 2-236-6-228-14-232-22-236-24-240-29-240Z', cab) : ''}
   ${olho(2, 6.400, nid(), 1)}${olho(24, 5.700, nid())}
   <g transform="translate(2 -262)"><g data-j="s1">${lin('M-8 2C-4-2 3-2 8 0', csob, esp)}</g></g><g transform="translate(25 -262)"><g data-j="s2">${lin('M-6 0C-2-2 4-2 7 2', csob, esp)}</g></g>
   ${lin('M15-244C19-238 21-236 14-234', '#00000040', 2.500)}
   ${velho ? lin('M-10-236c2 3 5 4 8 4M36-238c-1 3-2 4-4 4', '#00000022', 2) : ''}
   <g data-j="boca">${boca(0)}</g>
   ${p.bigode ? cam('M-3-227C3-237 11-234 15-231 18-234 26-236 31-226 25-227 20-227 15-227 10-227 3-226-3-227Z', p.est == 'careca' ? '#c9c6cf' : cab) : ''}
   ${E[1]}${p.oculos ? `<g fill="#ffffff30" stroke="#3b2a4a" stroke-width="2.500"><circle cx="2" cy="-248" r="11.500"/><circle cx="25" cy="-248" r="10"/></g>${lin('M-9-249-26-246M13.500-249H15', '#3b2a4a', 2.500)}` : ''}
   ${p.chapeu ? cam('M-34-262C-42-300 40-308 42-266 20-274-12-274-34-262Z', '#3a4b3f') + cam('M20-272C44-276 58-266 56-260 44-264 30-266 20-264Z', '#2a382f') : ''}</g></g></g>
  ${braco('f')}</g></g>`;
}
const rosto = (id, cor) => `<svg class="rosto" viewBox="-62 -314 128 128" aria-hidden="true">${ret(-62, -314, 128, 128, cor || 'var(--sup)')}${pessoa(id)}</svg>`;

/* Cenários: [fundo, frente, x de A, x de B, y de B] */
const luzes = xs => xs.map(x => lin(`M${x} 0V54`, '#3a3040', 3) + cam(`M${x - 26} 78C${x - 22} 50 ${x + 22} 50 ${x + 26} 78Z`, '#3a3040') + cir(x, 80, 9, '#ffe9a0')).join('');
const balcao = (c, topo, dec = '') => ret(450, 316, 350, 134, c) + ret(450, 316, 60, 134, '#00000022') + ret(436, 302, 374, 18, topo, 4) + dec;
const mesa = (x, w, dec = '') => cam(`M${x - w / 2} 372C${x - w / 2 + 6} 410 ${x - w / 2 - 4} 430 ${x - w / 2} 452H${x + w / 2}C${x + w / 2 + 4} 430 ${x + w / 2 - 6} 410 ${x + w / 2} 372Z`, '#fff') + cam(`M${x - w / 2} 372C${x - w / 2 + 6} 410 ${x - w / 2 - 4} 430 ${x - w / 2} 452H${x - w / 4}V372Z`, '#e4e0ea') + `<ellipse cx="${x}" cy="372" rx="${w / 2}" ry="17" fill="#fff"/><ellipse cx="${x}" cy="374" rx="${w / 2 - 10}" ry="12" fill="#f3eff5"/>` + dec;
const moldura = (x, y, w, h, cid, i) => { const c = nid(); return ret(x - 8, y - 8, w + 16, h + 16, '#fff', 4) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="150 0 500 400" preserveAspectRatio="xMidYMid slice">${CIDADES[cid]()}</svg>` + (i ? lin(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`, '#fff', 6) : ''); };
const piso = (c, d) => ret(0, 384, 800, 66, c) + ret(0, 384, 800, 7, d);

function cenario(s, lang, atende, sem = 0) {
  const T = TINTA[lang], cid = SEMANAS[sem][lang];
  switch (s) {
    case 'cafe': case 'bar': {
      const noite = s == 'bar', par = noite ? '#4a2348' : T.s;
      const f = ret(0, 0, 800, 450, par) + (noite ? '' : ret(0, 230, 800, 160, T.m) + faz(20, i => ret(i * 40 + 18, 236, 3, 150, '#00000018'))) + (noite ? faz(3, y => ret(400, 118 + y * 66, 380, 8, '#8c5a3a') + faz(12, i => ret(412 + i * 30, 118 + y * 66 - 34 - (i * 7 + y * 5) % 12, 13, 34 + (i * 7 + y * 5) % 12, ['#2f8a5c', '#c98d2b', '#a3163a', '#4fb3a8'][(i + y) % 4], 3) + ret(416 + i * 30, 118 + y * 66 - 46 - (i * 7 + y * 5) % 12, 5, 14, ['#2f8a5c', '#c98d2b', '#a3163a', '#4fb3a8'][(i + y) % 4]))) + moldura(60, 90, 220, 150, cid, 1) + cir(690, 60, 20, '#ff6f61') : moldura(60, 86, 200, 156, cid, 1) + ret(440, 84, 170, 120, '#26323a', 6) + faz(4, i => ret(458, 104 + i * 22, 90 - i * 9, 5, '#ffffffcc', 2) + ret(572, 104 + i * 22, 22, 5, '#ffe9a0', 2)) + ret(640, 170, 150, 8, '#8c5a3a') + faz(5, i => ret(650 + i * 28, 150, 18, 20, ['#fff', T.a][i % 2], 4))) + luzes([330, 420, 690]) + piso(noite ? '#2c1430' : '#6b3f2c', noite ? '#3d1d42' : '#83503a');
      return atende ? [f, balcao('#8c4a30', '#f3e3d0', ret(690, 244, 84, 60, '#c9ccd6', 6) + ret(690, 244, 84, 16, '#8f94a3', 6) + ret(706, 270, 14, 14, '#555b6b') + ret(740, 270, 14, 14, '#555b6b') + ret(470, 278, 56, 24, '#ffffff90', 4) + cam('M478 300c4-14 18-14 20 0Z', '#e0a050') + cam('M500 300c4-14 18-14 20 0Z', '#d08a3a')), 270, 600, 424] : [f, mesa(400, 200, OBJTR('cafe', 360, 362) + OBJTR(noite ? 'vinho' : 'cafe', 446, 362)), 232, 568, 432];
    }
    case 'resto': {
      const f = ret(0, 0, 800, 450, T.f) + ret(0, 240, 800, 150, T.m) + ret(0, 236, 800, 8, '#ffffff55') + moldura(70, 66, 170, 130, cid) + moldura(560, 66, 170, 130, SEMANAS[(sem + 1) % 4][lang]) + luzes([310, 490]) + faz(2, i => ret(300 + i * 130, 300, 70, 10, '#fff', 4) + ret(332 + i * 130, 310, 7, 76, '#00000040')) + piso('#4a2a24', '#633a30');
      return [f, atende ? mesa(250, 250, OBJTR('vinho', 180, 362) + `<ellipse cx="290" cy="366" rx="36" ry="9" fill="#fff" stroke="#d9d3e0" stroke-width="2"/>`) : mesa(400, 250, OBJTR('vinho', 330, 362) + OBJTR('vinho', 474, 362) + ret(396, 330, 8, 34, '#fff', 2) + cir(400, 324, 6, '#ffd53d')), atende ? 236 : 216, atende ? 520 : 584, 432];
    }
    case 'hotel': {
      const f = ret(0, 0, 800, 450, lang == 'fr' ? '#e6e9fb' : '#fbe7dc') + faz(14, i => ret(i * 60, 0, 26, 390, '#ffffff66')) + moldura(80, 70, 190, 150, cid, 1) + (atende ? ret(520, 90, 200, 140, '#8c5a3a', 6) + faz(3, y => faz(6, i => ret(532 + i * 31, 102 + y * 42, 24, 32, '#6b3f2c', 2) + ((i + y) % 2 ? cir(544 + i * 31, 112 + y * 42, 4, '#ffd53d') + ret(542 + i * 31, 114 + y * 42, 4, 12, '#ffd53d') : ''))) : ret(500, 230, 260, 160, '#fff', 14) + ret(500, 290, 260, 100, T.m, 12) + ret(520, 244, 90, 50, T.s, 12) + ret(640, 244, 90, 50, T.s, 12)) + luzes([400]) + piso(T.f, T.m) + cam('M160 450 210 392H560L640 450Z', T.c);
      return atende ? [f, balcao('#6b3f2c', '#f3e3d0', cam('M480 300c0-18 32-18 32 0Z', '#ffd53d') + cir(496, 282, 3, '#8a6a00') + ret(700, 236, 10, 66, '#2f8a5c') + cir(706, 232, 20, '#ff6f61') + cir(690, 246, 14, '#ffd53d')), 270, 600, 424] : [f, '', 270, 540, 432];
    }
    case 'estacao': case 'trem': {
      if (s == 'trem') return [ret(0, 0, 800, 450, '#e9e6f0') + `<svg x="180" y="50" width="440" height="220" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><g class="corre">${CIDADES[cid]()}</g></svg>` + `<rect x="172" y="42" width="456" height="236" rx="22" fill="none" stroke="#fff" stroke-width="18"/>` + ret(0, 0, 800, 24, T.m) + ret(30, 170, 120, 230, T.m, 26) + ret(30, 170, 36, 230, T.f, 26) + ret(650, 170, 120, 230, T.m, 26) + ret(48, 160, 84, 50, '#fff', 14) + ret(668, 160, 84, 50, '#fff', 14) + piso('#5a5670', '#76728c'), ret(290, 352, 220, 14, '#c9a27e', 5) + ret(392, 364, 16, 90, '#7d7990') + OBJTR('cafe', 350, 344), 170, 630, 430];
      const f = ret(0, 0, 800, 450, '#cfe4f5') + `<g opacity=".9">${faz(9, i => lin(`M${i * 100} 0V96`, '#5a6480', 5) + cam(`M${i * 100} 96c0-50 100-50 100 0Z`, '#eaf4fb'))}</g>` + ret(0, 92, 800, 12, '#5a6480') + `<g class="tremzao">${ret(-40, 176, 760, 150, T.m, 26)}${ret(-40, 262, 760, 14, T.a)}${faz(7, i => ret(16 + i * 92, 200, 62, 46, '#dff1ff', 8) + cam(`M${22 + i * 92} 244l22-42h14l-22 42Z`, '#ffffffa0'))}${cam('M640 176H694C716 176 724 216 724 262V326H640Z', T.f)}${cam('M654 198h32c12 0 16 24 18 44h-50Z', '#dff1ff')}</g>` + ret(0, 326, 800, 16, '#4b4a5c') + ret(0, 340, 800, 110, '#b9b4c6') + ret(0, 340, 800, 10, '#ffd53d') + ret(300, 60, 200, 74, '#1c1b26', 6) + faz(3, i => ret(314, 72 + i * 19, 86, 9, '#ffd53d', 1) + ret(412, 72 + i * 19, 34, 9, '#ffd53d', 1) + ret(460, 72 + i * 19, 24, 9, i == 1 ? '#ff8b7a' : '#8fe0a8', 1)) + lin('M340 0V60M460 0V60', '#1c1b26', 4);
      return atende ? [f + ret(470, 120, 330, 300, '#f4efe8') + ret(470, 120, 330, 34, T.f) + ret(490, 166, 290, 150, '#d9ecf5'), ret(470, 120, 20, 330, T.m) + balcao(T.m, '#fff', `<path d="M500 300 580 160H620L540 300Z" fill="#ffffff40"/>`), 270, 630, 424] : [f, '', 260, 540, 432];
    }
    case 'aero': {
      const c = nid();
      const f = `<defs>${grad(c, '#8fd0ff', '#fff2dc')}</defs>` + ret(0, 0, 800, 300, `url(#${c})`) + nuvem(120, 60, 1, '#fff') + nuvem(560, 40, .8, '#fff') + `<g transform="translate(250 170)"><g class="aviao">${cam('M0 40C10 20 40 16 80 16H250C290 16 310 34 312 46 300 58 270 60 240 60H40C10 60-4 54 0 40Z', '#fff')}${cam('M10 38-20-20H14L50 22Z', T.m)}${cam('M130 44 90 100H126L200 48Z', '#c9d3e6')}${faz(9, i => cir(80 + i * 20, 34, 4, '#5a79b8'))}${ret(268, 26, 26, 10, '#5a79b8', 5)}</g></g>` + ret(0, 262, 800, 40, '#a9b7c4') + faz(6, i => ret(i * 160 - 4, 0, 10, 302, '#fff')) + ret(0, 296, 800, 14, '#fff') + ret(0, 310, 800, 140, '#dcdfe8') + ret(0, 310, 800, 80, '#c3c9d8') + (atende ? '' : ret(120, 330, 560, 44, '#3a3b4a', 22) + faz(9, i => ret(140 + i * 60, 338, 40, 6, '#5a5c70', 3)) + OBJTR('mala', 390, 268) + OBJTR('mala', 600, 268)) + ret(300, 20, 200, 60, '#1c1b26', 6) + cam('M322 50l30-14 8 4-18 14 16 6-4 5-24-6Z', '#ffd53d') + ret(380, 38, 100, 8, '#ffd53d') + ret(380, 54, 70, 8, '#8fe0a8');
      return atende ? [f, balcao(T.m, '#fff', ret(456, 170, 330, 134, '#ffffff38', 6) + ret(640, 250, 60, 40, '#2a2b38', 4)), 270, 610, 424] : [f, '', 270, 540, 432];
    }
    case 'mercado': {
      const f = `<svg x="0" y="0" width="800" height="400" viewBox="0 0 800 400">${CIDADES[cid]()}</svg>` + ret(0, 340, 800, 110, '#d8c3a8') + ret(0, 340, 800, 8, '#bfa585') + ret(436, 60, 10, 320, '#8c5a3a') + ret(780, 60, 10, 320, '#8c5a3a');
      const fr = (cor, x, y) => faz(7, i => cir(x + 12 + (i % 4) * 22 + (i > 3 ? 11 : 0), y - (i > 3 ? 16 : 0), 12, cor) + cir(x + 8 + (i % 4) * 22 + (i > 3 ? 11 : 0), y - 4 - (i > 3 ? 16 : 0), 3.500, '#ffffff80'));
      return [f, (atende ? faz(9, i => cam(`M${424 + i * 42} 60h42v44a21 18 0 0 1-42 0Z`, i % 2 ? '#fff' : T.m)) : '') + ret(420, 350, 390, 100, '#8c5a3a') + ret(420, 350, 390, 12, '#a87048') + fr('#ff5a47', 430, 338) + fr('#ffd53d', 528, 338) + fr('#7cc25a', 626, 338) + fr('#ff9d3d', 716, 338), 250, 600, 420];
    }
    case 'loja': {
      const roupa = (x, c) => lin(`M${x} 156v10`, '#5a5670', 3) + cam(`M${x - 24} 172 ${x} 164 ${x + 24} 172 ${x + 34} 206 ${x + 20} 210V262H${x - 20}V210L${x - 34} 206Z`, c) + cam(`M${x - 24} 172 ${x - 34} 206 ${x - 20} 210V262H${x - 8}V168Z`, '#00000018');
      const f = ret(0, 0, 800, 450, T.s) + ret(0, 0, 800, 40, T.m) + lin('M40 156H380M560 156H770', '#5a5670', 6) + [70, 130, 190, 250, 310].map((x, i) => roupa(x, [T.m, '#fff', T.a, '#2f8a7e', T.c][i])).join('') + [600, 660, 720].map((x, i) => roupa(x, ['#fff', T.f, '#ff9d3d'][i])).join('') + ret(410, 80, 120, 306, '#fff', 60) + ret(420, 92, 100, 294, '#d9ecf5', 50) + cam('M430 300 500 120h14L444 330Z', '#ffffff90') + ret(560, 60, 180, 52, T.a, 6) + `<text x="650" y="95" text-anchor="middle" font-size="30" font-weight="700" fill="#20151a">${lang == 'fr' ? 'SOLDES' : 'SALDI'}</text>` + piso('#e8dccb', '#cfc0aa');
      return [f, '', 270, 560, 432];
    }
    case 'farmacia': {
      const f = ret(0, 0, 800, 450, '#eef7f3') + faz(3, y => ret(40, 150 + y * 72, 330, 8, '#a9c9bd') + faz(11, i => ret(50 + i * 29, 118 + y * 72 + (i * 5) % 9, 20, 32 - (i * 5) % 9, ['#4fb3a8', '#fff', '#ff9d8a', '#ffd53d', '#8fa3f2'][(i * 3 + y) % 5], 2))) + ret(520, 60, 130, 130, '#0c8a5a', 14) + ret(568, 76, 34, 98, '#fff', 3) + ret(536, 108, 98, 34, '#fff', 3) + ret(0, 0, 800, 30, '#0c8a5a') + piso('#cfe3da', '#a9c9bd');
      return [f, balcao('#cfe3da', '#0c8a5a', OBJTR('remedio', 490, 288) + OBJTR('remedio', 524, 288)), 270, 610, 424];
    }
    case 'museu': {
      const est = `<g transform="translate(400 370)">${ret(-44, -50, 88, 60, '#d9d3cc')}${ret(-54, -56, 108, 10, '#ece7e1')}${cam('M-18-56C-24-100-34-120-30-150-28-170-16-176 0-176S28-168 30-150C34-120 22-100 18-56Z', '#f4f0eb')}${cam('M-18-56C-24-100-34-120-30-150-28-170-16-176-6-176-14-140-10-100-6-56Z', '#d4ccc4')}<ellipse cx="0" cy="-200" rx="17" ry="21" fill="#f4f0eb"/>${cam('M-18-198C-20-228 18-230 18-200 8-212-8-212-18-198Z', '#e0d9d1')}</g>`;
      const f = ret(0, 0, 800, 450, lang == 'fr' ? '#3a3f8f' : '#7a2b35') + ret(0, 0, 800, 26, '#ffffff30') + `<rect x="66" y="66" width="188" height="148" fill="#e0b040"/>` + moldura(80, 80, 160, 120, SEMANAS[(sem + 2) % 4][lang]) + `<rect x="556" y="66" width="188" height="148" fill="#e0b040"/>` + moldura(570, 80, 160, 120, SEMANAS[(sem + 1) % 4][lang]) + piso('#c9a27e', '#a87c58') + est;
      return atende ? [f, balcao('#5a3a2a', '#e8d6c0'), 230, 610, 424] : [f, '', 200, 610, 432];
    }
    case 'fone': return [ret(0, 0, 400, 450, T.s) + ret(400, 0, 400, 450, T.m) + `<svg x="0" y="0" width="400" height="450" viewBox="0 0 400 450">${moldura(40, 60, 150, 130, cid, 1)}${ret(0, 384, 400, 66, '#c9a27e')}${ret(230, 250, 170, 140, '#fff', 14)}${ret(230, 300, 170, 90, T.c, 10)}</svg><svg x="400" y="0" width="400" height="450" viewBox="0 0 400 450">${luzes([80, 320])}${ret(200, 150, 180, 8, '#ffffff90')}${faz(5, i => ret(214 + i * 34, 116, 14, 34, ['#2f8a5c', '#a3163a', '#c98d2b'][i % 3], 3))}${ret(0, 384, 400, 66, T.f)}</svg>` + lin('M430-10 370 460', '#fff', 10), '', 170, 640, 432];
    default: return [`<svg x="0" y="0" width="800" height="400" viewBox="0 0 800 400">${CIDADES[cid]()}</svg>` + ret(0, 376, 800, 74, '#c8c2d2') + ret(0, 376, 800, 8, '#aaa3b8') + faz(10, i => lin(`M${i * 90 - 10} 450 ${i * 90 + 20} 386`, '#b5aec2', 3)) + lin('M716 390V170', '#33303f', 9) + cam('M698 172h36l-6-40h-24Z', '#ffe9a0') + cam('M694 132h44l-22-16Z', '#33303f') + ret(700, 382, 32, 12, '#33303f', 3), '', 270, 540, 434];
  }
}
function OBJTR(n, x, y) { return `<g transform="translate(${x} ${y})">${OBJ[n]}</g>`; }
const miniCena = (s, lang, sem, a, b, atende) => { const [f, p, xa, xb, yb] = cenario(s, lang, atende, sem); return `<svg class="mini" viewBox="100 90 620 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f}${b ? `<g transform="translate(${xb} ${yb}) scale(-1 1)">${pessoa(b)}</g>` : ''}${p}${a ? `<g transform="translate(${xa} 432)">${pessoa(a)}</g>` : ''}</svg>`; };

/* Ícones de traço */
const IC = {
  quiz:'M4 5h16v11H11l-5 4v-4H4zM10 8.700a2.100 2.100 0 1 1 3 1.900c-.7.4-1 .7-1 1.200M12 13.800h.01',
  casa:'M3 11 12 4l9 7M6 9.500V20h12V9.500', filme:'M4 6h16v12H4zM4 10h16M8 6l2 4M13 6l2 4', fala:'M4 5h16v11H11l-5 4v-4H4z', jogo:'M7 8h10a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2h-4a4 4 0 0 1-7-2v-1a4 4 0 0 1 4-4zM8 10.500v3M6.500 12h3M16 12h.01',
  bolso:'M5 4h14v7a7 7 0 0 1-14 0zM9 10l3 3 3-3', passa:'M6 3h12v18H6zM12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6M9 17.500h6', som:'M4 9.500v5h3.500L12 18V6L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', lento:'M4 9.500v5h3.500L12 18V6L7.500 9.500zM16 12h4.500',
  mic:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4', ok:'M5 12.500 10 17.500 19.500 7', x:'M6 6l12 12M18 6 6 18', volta:'M14.500 5 7.500 12l7 7', vai:'M9.500 5l7 7-7 7', busca:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500 20 20',
  estrela:'M12 3.500l2.600 5.500 6 .8-4.400 4.100 1.100 6L12 17l-5.300 2.900 1.100-6L3.400 9.800l6-.8z', play:'M8 5v14l11-7z', pausa:'M8 5v14M16 5v14', repete:'M5 12a7 7 0 1 1 2 5M5 18v-5h5', leg:'M4 6h16v12H4zM7 14.500h5M14 14.500h3M7 11h3M12 11h5', expande:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', envia:'M4 12 20 5l-5 15-3-6z', ajuste:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4', copia:'M8 8h11v12H8zM5 16V4h10', fogo:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z', dado:'M4 4h16v16H4zM8.500 8.500h.01M15.500 15.500h.01M12 12h.01'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* Carimbo do passaporte */
function carimbo(lang, i, ganho) {
  const s = SEMANAS[i], n = s[lang], rot = [-8, 6, -4, 9][i], cor = ganho ? (lang == 'fr' ? '#2447d8' : '#d9341f') : '#9a96a6';
  const forma = [`<circle cx="80" cy="80" r="70"/><circle cx="80" cy="80" r="60" stroke-width="2"/>`, `<rect x="10" y="26" width="140" height="108" rx="10"/><rect x="18" y="34" width="124" height="92" rx="5" stroke-width="2"/>`, `<path d="M46 14h68l34 34v64l-34 34H46L12 112V48Z"/><path d="M50 24h60l28 28v56l-28 28H50L22 108V52Z" stroke-width="2"/>`, `<ellipse cx="80" cy="80" rx="74" ry="56"/><ellipse cx="80" cy="80" rx="65" ry="47" stroke-width="2"/>`][i];
  return `<svg class="carimbo${ganho ? '' : ' vazio'}" viewBox="0 0 160 160" role="img" aria-label="${n}, semana ${i + 1}: ${ganho ? 'carimbado' : 'ainda não'}"><g transform="rotate(${rot} 80 80)" fill="none" stroke="${cor}" stroke-width="5">${forma}<g fill="${cor}" stroke="none" text-anchor="middle" font-weight="700"><text x="80" y="66" font-size="13">SEMANA ${i + 1}</text><text x="80" y="90" font-size="${n.length > 8 ? 13 : 23}">${n}</text><text x="80" y="110" font-size="13">${lang == 'fr' ? 'FRANCE' : 'ITALIA'}</text></g></g></svg>`;
}
const trenzinho = '<svg class="trenzinho" viewBox="0 0 44 24" aria-hidden="true"><path d="M2 5a3 3 0 0 1 3-3h24c8 0 13 7 13 14v2H2z" fill="var(--main)"/><path d="M2 14h40v2H2z" fill="var(--acc)"/><path d="M6 6h7v5H6zM16 6h7v5h-7zM27 6h4c3 0 5 2 6 5H27z" fill="#fff"/><circle cx="10" cy="20" r="3" fill="var(--ink)"/><circle cx="32" cy="20" r="3" fill="var(--ink)"/></svg>';
