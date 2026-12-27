// All drawings: Nila at every age, the places she passes, the tree rings.
const SKIN = '#b8744a', SKIN2 = '#a3633c', HAIR = '#241a22';

// Nila, facing right, feet at y=300. Legs swing when .walk is on.
function nila(o = {}) {
  const { top = '#ff5d73', bottom = '#23306b', hair = HAIR, style = 'pony', dress = '', sad = 0, baby = 0, bag = 0, tag = 0, glasses = 0, scale = 1 } = o;
  const hairBack = {
    pony: `<path d="M62 34C38 30 30 48 34 66C22 74 18 100 26 122C36 112 42 92 46 72Z" fill="${hair}"/>`,
    open: `<path d="M72 26C40 22 30 50 34 74C34 96 30 108 28 118C44 124 58 116 62 100L66 60Z" fill="${hair}"/>`,
    bun: `<circle cx="36" cy="48" r="15" fill="${hair}"/><path d="M70 28C46 24 36 44 42 70L60 72Z" fill="${hair}"/>`
  }[style];
  const legs = dress === 'saree'
    ? `<path d="M50 172L96 172C100 214 108 258 112 292L40 292C40 256 44 214 50 172Z" fill="${bottom}"/><path d="M40 280L111 280L112 292L40 292Z" fill="#ffb21a"/><path d="M70 176C68 220 66 256 62 280M82 176C84 220 88 256 90 280" stroke="#0002" stroke-width="3" fill="none"/>
       <g class="leg a"><path d="M58 290h20q6 6 4 10H56Z" fill="${SKIN2}"/></g><g class="leg b"><path d="M80 290h20q6 6 4 10H78Z" fill="${SKIN}"/></g>`
    : `<g class="leg a"><path d="M56 170L76 170L74 284L56 284Z" fill="${bottom}"/><path d="M56 170L76 170L74 284L56 284Z" fill="#0003"/><path d="M54 282h22q12 4 12 16H54Z" fill="#fff"/></g>
       <g class="leg b"><path d="M66 170L90 170L86 284L67 284Z" fill="${bottom}"/><path d="M65 282h22q12 4 12 16H65Z" fill="#fff"/></g>`;
  const body = `<path d="M52 100C60 92 80 92 88 100C94 124 94 150 94 180L48 180C48 150 46 124 52 100Z" fill="${top}"/>` +
    (dress === 'kurta' ? `<path d="M48 170L94 170L98 218L44 218Z" fill="${top}"/><path d="M44 212L98 212L98 218L44 218Z" fill="#fff8"/>` : '') +
    (dress === 'saree' ? `<path d="M54 100C74 118 92 140 96 178L48 182C46 160 48 140 50 120Z" fill="${bottom}"/><path d="M56 98C48 130 34 170 30 214L46 218C52 180 62 140 72 108Z" fill="${bottom}"/><path d="M30 206L46 210L45 218L29 214Z" fill="#ffb21a"/>` : '');
  const arm = baby
    ? `<path d="M64 108C58 134 66 152 104 146" stroke="${top}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M92 128C104 114 128 116 130 132C130 150 100 160 88 148Z" fill="#fff3d6"/><circle cx="121" cy="125" r="11" fill="${SKIN}"/><path d="M112 118Q121 108 131 119Q122 116 112 118" fill="${HAIR}"/><circle cx="108" cy="147" r="7" fill="${SKIN}"/>`
    : `<g class="arm"><path d="M68 110C66 130 68 146 72 168" stroke="${top}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M68 110C66 130 68 146 72 168" stroke="#0001" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="73" cy="176" r="8" fill="${SKIN}"/></g>`;
  return `<svg class="nila" viewBox="0 0 150 304" style="--s:${scale}" aria-hidden="true">
  ${hairBack}${bag ? '<rect x="28" y="102" width="34" height="58" rx="13" fill="#1f8a5b"/><rect x="32" y="128" width="20" height="24" rx="6" fill="#146343"/>' : ''}${legs}${body}
  <path d="M62 80h18v22q-9 8-18 0Z" fill="${SKIN2}"/>
  <path d="M50 54C50 32 66 24 80 27C96 30 100 44 99 58C98 78 90 90 76 90C60 90 50 74 50 54Z" fill="${SKIN}"/>
  <path d="M46 62C40 30 62 16 82 20C98 22 104 36 100 46C88 46 74 42 68 38C66 50 60 60 54 66Z" fill="${hair}"/>
  <ellipse cx="56" cy="64" rx="5" ry="8" fill="${SKIN2}"/><circle cx="56" cy="74" r="2.6" fill="#ffb21a"/>
  <g fill="#241a22"><ellipse cx="80" cy="58" rx="2.8" ry="${sad ? 2 : 3.8}"/><ellipse cx="94" cy="58" rx="2.4" ry="${sad ? 2 : 3.8}"/></g>
  <path d="${sad ? 'M75 52L84 49M91 49L98 52' : 'M75 50Q80 46 85 49M91 49Q95 46 98 49'}" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M89 60Q94 68 88 69" stroke="${SKIN2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="${sad ? 'M80 80Q86 75 92 79' : 'M78 75Q86 84 93 75'}" stroke="#6b2b2b" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <circle cx="88" cy="46" r="1.9" fill="#c2183a"/>
  ${glasses ? '<g fill="none" stroke="#3b2c3a" stroke-width="2"><circle cx="79" cy="59" r="7.5"/><circle cx="95" cy="59" r="6.5"/><path d="M58 60L71 58"/></g>' : ''}
  ${tag ? '<path d="M62 98L74 138L84 98" stroke="#ffb21a" stroke-width="3" fill="none"/><rect x="66" y="136" width="17" height="23" rx="3" fill="#fff"/><rect x="70" y="141" width="9" height="8" fill="#1c2350"/>' : ''}
  ${arm}</svg>`;
}

// ---- Tree rings. weights = one number per year.
function rings(weights, size = 240, opt = {}) {
  const cols = opt.cols || ['#ffd36b', '#ffb21a', '#ff8a5c', '#ff5d73', '#1f8a5b', '#4fb7a5'];
  const total = weights.reduce((a, b) => a + b, 0), R = 96, core = 9;
  const grown = R * (.42 + .58 * Math.min(1, (weights.length - 1) / 7));  // the tree fills out by 25
  const unit = (grown - core) / total;
  let r = core + total * unit, out = '';
  const blob = (r, s) => {
    const p = []; for (let i = 0; i < 40; i++) {
      const a = i / 40 * 6.28318, k = 1 + .035 * Math.sin(a * 3 + 1 + s * .07) + .02 * Math.sin(a * 5 + s * .13);
      p.push(`${(100 + Math.cos(a) * r * k).toFixed(1)} ${(100 + Math.sin(a) * r * k).toFixed(1)}`);
    } return 'M' + p.join('L') + 'Z';
  };
  for (let i = weights.length - 1; i >= 0; i--) {
    const c = weights[i] < 1 ? '#8c93bd' : cols[i % cols.length];
    out += `<path d="${blob(r, i)}" fill="${c}" ${i === weights.length - 1 ? 'class="newring"' : ''}/>`;
    r -= weights[i] * unit;
  }
  return `<svg class="rings" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${weights.length} rings, one for each year">${out}<path d="${blob(core, 0)}" fill="${opt.core || '#1c2350'}"/></svg>`;
}

// ---- Faces for My Circle
function face(who) {
  const f = {
    Amma: ['#a9663f', '#2c1f28', 'bun'], Appa: ['#9a5a36', '#6d6670', 'dad'], Arjun: ['#c08352', '#1d1720', 'boy'], Daughter: ['#c17d52', '#241a22', 'kid'], Nila: [SKIN, HAIR, 'pony']
  }[who], [s, h, t] = f, bg = { Amma: '#ffd36b', Appa: '#9fdcf0', Arjun: '#ffb9a3', Daughter: '#ff9ab0', Nila: '#bfe6c8' }[who];
  return `<svg class="face" viewBox="0 0 80 80" aria-hidden="true"><defs><clipPath id="c${who}"><circle cx="40" cy="40" r="40"/></clipPath></defs><g clip-path="url(#c${who})"><rect width="80" height="80" fill="${bg}"/>
  ${t === 'bun' ? `<circle cx="40" cy="13" r="10" fill="${h}"/>` : ''}${t === 'pony' ? `<path d="M20 30Q10 60 22 76H60Q70 56 60 30Z" fill="${h}"/>` : ''}${t === 'kid' ? `<circle cx="17" cy="32" r="9" fill="${h}"/><circle cx="63" cy="32" r="9" fill="${h}"/>` : ''}
  <path d="M12 84Q14 62 40 62Q66 62 68 84Z" fill="${{ Amma: '#c2183a', Appa: '#fff', Arjun: '#23306b', Daughter: '#1f8a5b', Nila: '#ff5d73' }[who]}"/><rect x="33" y="52" width="14" height="15" rx="6" fill="${s}"/>
  <ellipse cx="40" cy="41" rx="17" ry="20" fill="${s}"/><path d="M22 40Q20 18 40 17Q60 18 58 40Q54 28 ${t === 'boy' ? '46 27Q34 32 28 28L' : '40 26Q28 28'} 22 40Z" fill="${h}"/>
  <circle cx="33" cy="42" r="2.3" fill="#241a22"/><circle cx="47" cy="42" r="2.3" fill="#241a22"/><path d="M34 51Q40 56 46 51" stroke="#5c2525" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  ${t === 'dad' ? `<path d="M31 49Q40 43 49 49Q40 47 31 49Z" fill="${h}"/>` : ''}${t === 'bun' || t === 'pony' ? '<circle cx="40" cy="32" r="1.8" fill="#c2183a"/>' : ''}</g></svg>`;
}

// ---- Places. Each is drawn on a 1600x900 stage; the ground line is y=760.
const tree = (x, y, s, c = '#1f8a5b', c2 = '#146343') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-6 -90L6 -90L10 0Z" fill="#7a4a35"/><ellipse cx="0" cy="-130" rx="62" ry="58" fill="${c}"/><ellipse cx="-28" cy="-108" rx="40" ry="34" fill="${c2}"/><ellipse cx="26" cy="-150" rx="30" ry="26" fill="#fff" opacity=".12"/></g>`;
const win = (x, y, w, h, nx, ny, gap, c) => { let s = ''; for (let i = 0; i < nx; i++)for (let j = 0; j < ny; j++)s += `<rect x="${x + i * (w + gap)}" y="${y + j * (h + gap)}" width="${w}" height="${h}" rx="3" fill="${c}"/>`; return s };
const person = (x, y, s, shirt, pants, hair = '#1d1720', skin = '#a9663f') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-86" width="13" height="86" fill="${pants}"/><rect x="2" y="-86" width="13" height="86" fill="${pants}"/><path d="M-22 -160Q0 -174 22 -160L20 -80L-20 -80Z" fill="${shirt}"/><circle cx="0" cy="-190" r="21" fill="${skin}"/><path d="M-22 -188Q-22 -216 0 -214Q24 -214 22 -188Q10 -202 -22 -188Z" fill="${hair}"/></g>`;

const SCENES = [
  '', // prologue is separate
  // 1 college gate
  `<rect x="60" y="430" width="640" height="330" fill="#c4573f"/><rect x="60" y="430" width="640" height="26" fill="#fff6e6"/>${win(100, 490, 52, 72, 7, 2, 34, '#5b1f22')}<path d="M300 760V600Q380 520 460 600V760Z" fill="#fff6e6"/><path d="M322 760V608Q380 548 438 608V760Z" fill="#5b1f22"/><path d="M260 430L380 350L500 430Z" fill="#fff6e6"/><circle cx="380" cy="402" r="17" fill="#c4573f"/>
   ${tree(800, 760, 1.5)}${tree(30, 760, 1.2)}<g fill="none" stroke="#1c2350" stroke-width="6"><circle cx="776" cy="732" r="26"/><circle cx="858" cy="732" r="26"/><path d="M776 732L804 690L842 690L858 732M804 690L822 732L776 732M842 690L836 674h14"/></g>${tree(1420, 760, 1.8)}${tree(1000, 760, 1)}`,
  // 2 quiet years: bus stop, four seasons of trees
  `${tree(90, 760, 1.5, '#ff8fb0', '#f06f96')}${tree(290, 760, 1.7, '#1f8a5b')}${tree(500, 760, 1.5, '#ff9d3c', '#ec7d1c')}${tree(700, 760, 1.6, '#4fb7a5', '#2d9483')}
   <g transform="translate(810 0)"><rect x="0" y="590" width="10" height="170" fill="#1c2350"/><rect x="190" y="590" width="10" height="170" fill="#1c2350"/><rect x="-16" y="566" width="232" height="28" rx="6" fill="#ff5d73"/><rect x="20" y="700" width="160" height="14" fill="#fff"/></g>${tree(1160, 760, 1.4, '#ffb21a', '#e8930c')}${tree(1500, 760, 1.8)}`,
  // 3 offices
  `<rect x="40" y="380" width="210" height="380" fill="#fff"/>${win(66, 410, 40, 46, 3, 5, 20, '#4fb3d9')}<rect x="270" y="470" width="260" height="290" fill="#1c2350"/>${win(296, 500, 44, 34, 4, 4, 16, '#ffd36b')}<rect x="550" y="410" width="190" height="350" fill="#ff5d73"/>${win(574, 440, 60, 28, 2, 7, 18, '#fff3ee')}
   <rect x="850" y="350" width="240" height="410" fill="#fff"/>${win(876, 380, 40, 46, 4, 6, 14, '#4fb3d9')}<rect x="1220" y="430" width="280" height="330" fill="#1f8a5b"/>${win(1250, 460, 44, 34, 4, 5, 16, '#d8f3df')}<g transform="translate(560 690)"><rect width="190" height="52" rx="14" fill="#ffb21a"/><path d="M26 0L48 -34H142L164 0Z" fill="#1c2350"/><circle cx="44" cy="54" r="17" fill="#1c2350"/><circle cx="146" cy="54" r="17" fill="#1c2350"/></g>`,
  // 4 rain, bench, street lamp
  `<path d="M330 330L180 760H560L346 330Z" fill="#ffd36b" opacity=".16"/><rect x="200" y="330" width="12" height="430" fill="#0f1535"/><path d="M206 334Q206 300 340 322" stroke="#0f1535" stroke-width="12" fill="none"/><ellipse cx="340" cy="330" rx="34" ry="13" fill="#ffd36b"/>
   <g fill="#7a4a35"><rect x="620" y="672" width="250" height="16" rx="4"/><rect x="620" y="626" width="250" height="16" rx="4"/><rect x="640" y="640" width="12" height="120"/><rect x="838" y="640" width="12" height="120"/></g><g transform="translate(690 612)"><rect width="96" height="60" rx="5" fill="#c48a56"/><rect y="0" width="96" height="14" fill="#a56f40"/><path d="M20 0L14 -40M24 -4Q40 -52 56 -34Q44 -14 28 -2Z" stroke="#1f8a5b" fill="#1f8a5b" stroke-width="4"/></g>
   <g class="rain" stroke="#aeb9ff" stroke-width="3" opacity=".5">${Array.from({ length: 70 }, (_, i) => { const x = (i * 197) % 1600, y = (i * 131) % 760; return `<path d="M${x} ${y}l-10 42"/>` }).join('')}</g><g fill="#0f1535">${[[950, 420, 150], [1120, 500, 200], [1340, 390, 170], [20, 520, 130]].map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${760 - b[1]}"/>`).join('')}</g>`,
  // 5 wedding
  `<g><rect x="250" y="430" width="22" height="330" fill="#ffb21a"/><rect x="700" y="430" width="22" height="330" fill="#ffb21a"/><path d="M210 440Q486 300 762 440L742 474Q486 366 230 474Z" fill="#c2183a"/>${Array.from({ length: 23 }, (_, i) => `<circle cx="${236 + i * 22.7}" cy="${478 + Math.abs(Math.sin(i * .55)) * 40}" r="11" fill="${i % 2 ? '#ff8a1f' : '#ffd36b'}"/>`).join('')}</g>
   ${person(610, 760, 1.25, '#fff', '#fff6e6', '#1d1720', '#c08352')}${person(120, 760, 1.12, '#c2183a', '#c2183a', '#2c1f28')}${person(190, 760, 1.2, '#fff', '#fff', '#6d6670')}
   <path d="M0 300Q400 420 800 300T1600 300" stroke="#1c2350" stroke-width="3" fill="none"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${i * 63}" cy="${302 + 56 * Math.sin(i * 63 / 800 * 3.1416)}" r="9" fill="${['#ffd36b', '#fff', '#c2183a'][i % 3]}"/>`).join('')}${tree(880, 760, 1.6)}${tree(1480, 760, 1.7)}`,
  // 6 december night, window lights and kite of stars
  `<g fill="#0a3743"><rect x="30" y="440" width="230" height="320"/><rect x="560" y="400" width="250" height="360"/><rect x="1000" y="470" width="300" height="290"/><rect x="1340" y="400" width="230" height="360"/></g>${win(60, 470, 34, 40, 3, 4, 26, '#ffd36b')}${win(592, 432, 34, 40, 3, 5, 26, '#ff9ab0')}${win(1030, 500, 34, 40, 4, 3, 26, '#ffd36b')}
   <g fill="#fff">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 271) % 1600}" cy="${(i * 97) % 380}" r="${1.5 + i % 3}"/>`).join('')}</g><path d="M300 560H540V760H300Z" fill="#125c6d"/><rect x="330" y="592" width="90" height="100" fill="#ffd36b"/><rect x="450" y="620" width="62" height="140" fill="#0a3743"/><path d="M280 564L420 470L560 564Z" fill="#ff5d73"/>`,
  // 7 new home
  `<path d="M180 760V500H640V760Z" fill="#fff6e6"/><path d="M140 508L410 350L680 508Z" fill="#ff5d73"/><rect x="230" y="556" width="110" height="96" fill="#4fb3d9"/><path d="M285 556V652M230 604H340" stroke="#fff" stroke-width="8"/><rect x="440" y="580" width="110" height="180" fill="#1f8a5b"/><circle cx="532" cy="674" r="7" fill="#ffd36b"/><path d="M430 576Q495 610 560 576" stroke="#ff8a1f" stroke-width="12" fill="none" stroke-dasharray="4 12" stroke-linecap="round"/>
   <path d="M452 772h86M466 784h58" stroke="#fff" stroke-width="4"/>${tree(80, 760, 1.6)}<g transform="translate(730 760)"><path d="M0 0V-190M120 0V-190M-14 -190H134" stroke="#7a4a35" stroke-width="10"/><path d="M36 -186V-60M84 -186V-60" stroke="#1c2350" stroke-width="4"/><rect x="26" y="-62" width="68" height="10" fill="#ffb21a"/></g>${tree(1000, 760, 1.4)}${tree(1470, 760, 1.8)}`,
  // 8 loan cleared: hills, car on trip
  `<path d="M0 760L260 440L430 620L620 400L900 760Z" fill="#e0871d"/><path d="M200 514L260 440L304 488L262 508ZM560 470L620 400L672 468L622 492Z" fill="#fff6e6"/><path d="M700 760L1050 480L1600 760Z" fill="#ee9f35"/><g transform="translate(70 660)"><path d="M0 60V20Q4 4 24 0L62 -44H168L210 0H250Q266 6 264 60Z" fill="#c2183a"/><path d="M42 -2L72 -34H112V-2ZM122 -34H160L190 -2H122Z" fill="#fff"/><rect x="66" y="-70" width="92" height="26" rx="5" fill="#1c2350"/><circle cx="56" cy="64" r="28" fill="#1c2350"/><circle cx="206" cy="64" r="28" fill="#1c2350"/><circle cx="56" cy="64" r="11" fill="#fff"/><circle cx="206" cy="64" r="11" fill="#fff"/></g>${tree(700, 760, 1.2)}${tree(800, 760, .9)}${tree(1460, 760, 1.5)}`,
  // 9 same college gate, a generation later, daughter waiting
  `<rect x="60" y="430" width="640" height="330" fill="#c4573f"/><rect x="60" y="430" width="640" height="26" fill="#fff6e6"/>${win(100, 490, 52, 72, 7, 2, 34, '#5b1f22')}<path d="M300 760V600Q380 520 460 600V760Z" fill="#fff6e6"/><path d="M322 760V608Q380 548 438 608V760Z" fill="#5b1f22"/><path d="M260 430L380 350L500 430Z" fill="#fff6e6"/><circle cx="380" cy="402" r="17" fill="#c4573f"/>${tree(820, 760, 2.3)}${tree(30, 760, 1.9)}${tree(1420, 760, 2.4)}`,
  // 10 the tree
  `<g transform="translate(150 243) scale(.68)"><ellipse cx="470" cy="770" rx="620" ry="110" fill="#1f6b48"/><path d="M400 760C430 640 420 560 380 470L440 500L470 400L500 500L570 450C530 560 530 640 570 760Z" fill="#5b3527"/><g fill="#1f8a5b"><ellipse cx="470" cy="350" rx="330" ry="130"/><ellipse cx="260" cy="420" rx="170" ry="90"/><ellipse cx="690" cy="420" rx="180" ry="92"/></g><g fill="#2fa56f"><ellipse cx="420" cy="310" rx="200" ry="70"/><ellipse cx="680" cy="380" rx="100" ry="44"/></g>${Array.from({ length: 26 }, (_, i) => `<circle cx="${170 + (i * 149) % 640}" cy="${290 + (i * 61) % 170}" r="8" fill="${['#ffd36b', '#ff5d73', '#fff'][i % 3]}"/>`).join('')}
   <path d="M250 480V680M320 486V680" stroke="#fff6e6" stroke-width="4"/><rect x="236" y="678" width="98" height="10" fill="#ffb21a"/></g>`
];

