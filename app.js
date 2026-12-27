// Evolve prototype. One state object, eleven stops in Nila's life, one phone.
const $ = s => document.querySelector(s);
const LAKH = 100000, PRICE = 218;            // sample price: Rs 218 a year for each Rs 1 lakh of cover
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const lakh = n => '₹' + (n / LAKH).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' lakh';
const COVER = { .5: 5, 1: 15, 2: 30 };       // sample cover, in lakh, for each payment level

// ---------- the eleven stops ----------
const STOPS = [
  { label: 'Start' },
  { age: 18, sky: '#ffd36b', soil: '#1f8a5b', h: 'Day one of college. Evolve is already here.', p: 'Nila isn’t shopping for insurance. But her bank app has a new tab, one switch, and it costs ₹0.', next: 'Let her forget about it' },
  { age: 19, label: '19–21', sky: '#a5def2', soil: '#1f8a5b', h: 'Nothing happens. That’s the point.', p: 'No calls, no bills. While she studies, three things quietly build up in the background.', next: 'Get her first job' },
  { age: 22, sky: '#ffc3ae', soil: '#8a3f4d', h: 'First salary. First question.', p: 'She’s earning ₹40,000 now, so Evolve finally speaks up. Her company pays for year one.', next: 'Two years later' },
  { age: 24, sky: '#27315f', soil: '#141a3f', night: 1, h: 'She loses her job. Evolve doesn’t leave.', p: 'Most policies are at risk the month your income stops. This is when Evolve does the most.', next: 'Get back up' },
  { age: 26, sky: '#ffa6ba', soil: '#a12b48', h: 'New job. And now, Arjun.', p: 'For the first time her cover is about other people. They should know it exists.', next: 'Two years later' },
  { age: 28, sky: '#0f4c5c', soil: '#0a3743', night: 1, h: '31 December. Her year, in rings.', p: 'A baby, a home loan, a raise. Evolve turns the year into a story, then points out the one thing she missed.', next: 'Open the new house' },
  { age: 28, label: 'Home', sky: '#c5ead0', soil: '#1f8a5b', h: 'Four questions. Two minutes. Once a year.', p: 'This is the whole check-in. Answer for Nila and watch her cover change shape.', next: 'Clear the loan' },
  { age: 35, sky: '#ffcf5e', soil: '#c26a12', h: 'An insurer that says “pay us less”.', p: 'The home loan is gone. Nobody else would tell her she’s now paying for cover she doesn’t need.', next: 'Eleven years later' },
  { age: 46, sky: '#a9dcf7', soil: '#1f8a5b', h: 'Same gate. New student.', p: 'Her daughter is 18 today. Nila started with nothing. Her daughter won’t have to.', next: 'See the whole tree' },
  { age: 60, sky: '#ff9568', soil: '#174f36', h: 'It was never a policy. It was a tree.', p: 'It starts when you have nothing. It grows when you do. It stays when you can’t.' }
];
const LOOKS = [{}, { bag: 1, dress: 'kurta', top: '#ff5d73' }, { style: 'open', top: '#7b4bb3', bottom: '#23306b' }, { top: '#fff', bottom: '#1c2350', tag: 1 }, { style: 'open', top: '#6b77b8', bottom: '#0f1535', sad: 1 },
{ dress: 'saree', style: 'bun', top: '#ffb21a', bottom: '#c2183a' }, { style: 'open', top: '#ff8a5c', bottom: '#23306b', baby: 1 }, { dress: 'kurta', top: '#ffb21a', baby: 1 }, { dress: 'kurta', style: 'open', top: '#12694a', glasses: 1 },
{ dress: 'saree', style: 'bun', top: '#ffd36b', bottom: '#23608a', hair: '#4a4048', glasses: 1 }, { dress: 'saree', style: 'bun', top: '#fff6e6', bottom: '#7b2d5c', hair: '#d8d3d8', glasses: 1 }];

// ---------- what the viewer has chosen ----------
const S = { stop: 0, tab: 'home', on: false, quiet: 0, rate: 1, set: false, card: false, bounce: false, circle: ['Amma', 'Appa'], told: false, fixed: false, ans: {}, checked: false, less: false, share: false, passed: false, wi: null, perk: {}, w: 0, hide: true, toast: '' };

const pay = (inc, r) => inc * r / 100;
const cushion = () => pay(40000, S.rate) * .2 * 12;        // one year of contributions, one fifth saved
const needs2 = () => S.ans.dep !== false || S.ans.loan !== false;

// Everything the app shows is worked out here.
function now() {
  const i = S.stop, bonus = Math.min(S.quiet, 3) * .25;
  let cover = 1, p = 0, cush = 0, score = 600, inc = 0;
  if (i === 2) { cover = 1; score = 600 + S.quiet * 20; }
  if (i === 3) { inc = 40000; score = 680; cover = 5; }
  if (i === 4) { score = 710; cush = cushion(); cover = S.bounce ? 2 : COVER[S.rate] + bonus; p = S.bounce ? 0 : pay(40000, S.rate); }
  if (i === 5) { inc = 50000; score = 725; p = pay(inc, S.rate); cush = cushion() * .6; cover = COVER[S.rate] + bonus; }
  if (i === 6) { inc = 60000; score = 745; p = pay(50000, S.rate); cush = cushion() * 1.6; cover = COVER[S.rate] + bonus; }
  if (i === 7) { inc = 60000; score = 745; cush = cushion() * 1.8; if (S.checked) { const r = needs2() ? 2 : 1; p = S.ans.work === false ? 0 : pay(inc, r); cover = S.ans.work === false ? 2 : COVER[r] + (S.ans.loan === false ? 0 : 20) + bonus; } else { p = pay(50000, S.rate); cover = COVER[S.rate] + bonus; } }
  if (i === 8) { inc = 80000; score = 780; cush = 21000; p = S.less ? 1200 : 1600; cover = (S.less ? 30 : 50) + bonus; }
  if (i === 9) { inc = 110000; score = 810; cush = 48000; p = 1100; cover = 30 + bonus; }
  if (i === 10) { score = 830; cush = 62000; p = 0; cover = 5; }
  return { cover: cover * LAKH, p, cush, score, inc, bonus: bonus * LAKH };
}
// One ring a year. Thin for a hard year, but it still counts.
function weights() {
  const age = S.stop === 2 ? 18 + S.quiet : STOPS[S.stop].age || 18, w = [];
  for (let a = 18; a <= age; a++)w.push(a < 22 ? 2 : a < 24 ? 3.2 : a === 24 ? (S.stop === 4 && !S.bounce ? 3.2 : .8) : a < 28 ? 4 : a < 36 ? 5.5 : a < 50 ? 3.6 : 2.4);
  return w;
}

// ---------- phone ----------
const LOGO = `<svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true"><path d="M33 3C50 2 62 15 61 32S49 62 31 61 2 48 3 31 16 4 33 3Z" fill="#ffb21a"/><path d="M33 13c12-1 19 8 18 20S42 54 30 53 12 44 13 32s9-18 20-19Z" fill="#ff5d73"/><path d="M32 23c7 0 11 5 10 11s-5 10-11 9-10-5-9-11 4-9 10-9Z" fill="#12694a"/></svg>`;
// What usually happens, and what Evolve does instead. Shown at every stop.
const DIFF = [0,
  ['Asks for proof of income first', 'Starts free at 18, in an app she already has'],
  ['Nothing builds until you buy', 'Head start, score and perks grow at ₹0'],
  ['One fixed premium for decades', 'Follows her income, and her company pays year one'],
  ['Miss a payment and cover can stop in 15 days', '₹0 to pay, cover stays on, no dues later'],
  ['Families often don’t know a policy exists', 'Everyone she protects is told'],
  ['You hear about renewals', 'Your year as a story, and the gap to fix'],
  ['Most cover stays the way you bought it', 'Four answers and the cover reshapes itself'],
  ['Nobody tells you when you’re paying too much', 'Tells her to pay ₹400 less'],
  ['The next generation starts from zero', 'Her daughter starts with a head start'],
  ['A new policy for every stage of life', 'One cover that fitted every stage']];
const diff = () => `<div class="diff"><div><span>Usually</span>${DIFF[S.stop][0]}</div><div><span>Evolve</span>${DIFF[S.stop][1]}</div></div>`;
// One perk a year, chosen for the life she's living.
const PERKS = [0, ['Laptop help', '₹3,000 off a laptop or a repair', 'Starting college'], ['A free skill course', 'Pick any one, with a certificate', 'Quiet years at ₹0'], ['Gym coupons', 'Three months near her office', 'First job'], ['Career coaching', 'Four sessions, free', 'Between jobs, at ₹0'],
  ['Couple’s health check', 'Free for her and Arjun', 'Newly married'], ['10% off medicines', 'For her, her parents and the baby', 'New baby'], ['Online doctor visits', 'Free for the whole family', 'New home'], ['A two-day trip', 'She looked like she needed a break', 'Busy years'], ['Check-up for two', 'One for her, one for Arjun', 'Daughter leaves home'], ['Home health visits', 'A nurse comes to her', 'Slowing down']];
const perkStrip = () => `<div class="perk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C7 7 6 2 9 3s3 4 3 4 0-3 3-4 2 4-3 4"/></svg><div><span>This year’s perk</span><strong>${PERKS[S.stop][0]}</strong></div><button class="mini" data-a="perk:p${S.stop}" ${S.perk['p' + S.stop] ? 'disabled' : ''}>${S.perk['p' + S.stop] ? 'Claimed' : 'Claim'}</button></div>`;
const I = {
  home: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', circle: '<circle cx="8" cy="9" r="3.4"/><circle cx="16.5" cy="10" r="2.8"/><path d="M2.5 19c.5-7 10.500-7 11 0M15 15c4-1 6.500 1 6.500 4"/>',
  whatif: '<path d="M12 21V12M12 12L5 5M12 12L19 5M5 10V5h5M19 10V5h-5"/>', perks: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C7 7 6 2 9 3s3 4 3 4 0-3 3-4 2 4-3 4"/>', score: '<path d="M3 17a9 9 0 1 1 18 0M12 17l4-6"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const tap = (a, t, c = '') => `<button class="tap ${c}" data-a="${a}">${t}</button>`;
const pick = (a, opts, val) => `<div class="pick">${opts.map(([v, t]) => `<button data-a="${a}:${v}" aria-pressed="${val === v}">${t}</button>`).join('')}</div>`;

function moment() {
  const n = now(), i = S.stop;
  if (i === 1) return `<div class="moment"><h3>You’re covered, Nila.</h3><p>${lakh(n.cover)} from today. You pay ₹0 until you’re earning. We’ll be quiet now.</p></div>`;
  if (i === 2) {
    const got = [['Free cover', '₹1 lakh, still on'], ['Head start', '+' + inr(n.bonus) + ' cover later'], ['History', S.quiet + (S.quiet === 1 ? ' year' : ' years') + ' known to Evolve']];
    return `<div class="moment ${S.quiet > 2 ? '' : 'sun'}"><h3>${S.quiet > 2 ? 'Three quiet years, three rings' : 'You have 0 messages'}</h3><p>${S.quiet > 2 ? 'When she starts paying, it takes one tap, not a long form.' : 'Nothing needs you. Go live your life.'}</p>${S.quiet < 3 ? tap('year', 'Let a year pass', 'dark pulse') : ''}</div>` +
      got.map(g => `<div class="row"><div><strong>${g[0]}</strong></div><span>${g[1]}</span></div>`).join('');
  }
  if (i === 3) {
    const p = pay(40000, S.rate);
    if (!S.set) return `<div class="moment"><h3>You’re earning now. Want to make your cover stronger?</h3><p>Your company pays year one: ${lakh(5 * LAKH)} of cover for about ${inr(5 * PRICE)}. After that, you choose.</p>${pick('rate', [[.5, '0.5%'], [1, '1%'], [2, '2%']], S.rate)}
      <div class="split"><i>${inr(p * .8)} cover</i><i>${inr(p * .2)}</i></div><p><b>${inr(p)} a month</b> from year two for ${lakh(COVER[S.rate] * LAKH)}. The yellow part is your cushion for bad days. ${S.rate === 1 ? 'We suggest 1%.' : S.rate === 2 ? 'You could pay less. 1% is enough for now.' : 'A good start if money is tight.'}</p>${tap('set', 'Choose ' + S.rate + '%')}</div>`;
    if (!S.card) return `<div class="moment rose"><h3>First Salary Promise</h3><p>Send Amma and Appa a card on your first payday?</p><div class="postcard">You looked after me. Now I’ve got you.<small>From Nila, with ${lakh(5 * LAKH)} of cover</small></div>${tap('card', 'Send it home', 'dark')}</div>`;
    return `<div class="moment"><h3>Sent. Appa has read it four times.</h3><p>Year one is on your company. From year two, ${inr(p)} a month.</p></div>`;
  }
  if (i === 4) {
    const months = Math.floor(cushion() / (2 * PRICE / 12));
    return S.bounce ? `<div class="moment"><h3>You pay ₹0. You owe ₹0 later.</h3><p>Your ${inr(cushion())} cushion can keep ${lakh(2 * LAKH)} of basic cover on for about ${months} months. Your score didn’t drop.</p></div>
      <div class="row"><div><strong>Someone to talk to</strong><span>A real person, tonight if you like</span></div>${done('talk', 'Ask')}</div>`
      : `<div class="moment ink"><h3>No salary came in this month. Are you okay?</h3><p>We can stop your payments today. The cushion you built takes over.</p>${tap('bounce', 'Turn on Bounce-Back', 'pulse')}</div>`;
  }
  if (i === 5) return S.told ? `<div class="moment"><h3>${S.circle.length} people know you’ve got them.</h3><p>Each one knows the cover exists and whom to call. That’s often what families find out too late.</p></div>` : `<div class="moment rose"><h3>Who’s in your circle now?</h3><p>Choose who your cover protects.</p>${tap('tab:circle', 'Open My Circle', 'dark')}</div>`;
  if (i === 6) return `<div class="moment rose"><h3>Your 2036 is ready</h3><p>${S.fixed ? 'You asked to fix the gap. The check-in is waiting in the new house.' : 'Seven short cards. One of them matters.'}</p>${tap('wrapped', S.fixed ? 'Watch it again' : 'Open your Year Rings', S.fixed ? 'dark' : 'dark pulse')}</div>`;
  if (i === 7) {
    if (S.checked) return `<div class="moment"><h3>Done. See you next year.</h3><p>${S.ans.work === false ? 'You’re not working, so payments stop and your cushion keeps basic cover on.' : `${S.ans.loan === false ? '' : 'We added ₹20 lakh to match the home loan. It shrinks as you repay. '}You pay ${inr(n.p)} a month, ${needs2() ? '2%' : '1%'} of your income.`}</p>${S.ans.ok === false ? '<p>Your illness can never raise the price of the cover you already have, or cut it.</p>' : ''}<button class="tap" data-a="redo">Answer differently</button></div>`;
    const Q = [['work', 'Are you working?'], ['dep', 'Does anyone new depend on you?'], ['loan', 'Any new loan?'], ['ok', 'Is your health the same?']];
    return `<div class="moment ink"><h3>Yearly check-in</h3></div>` + Q.map(([k, q]) => `<div class="row"><div><strong>${q}</strong></div><div style="flex:0 0 126px">${pick('ans-' + k, [[true, 'Yes'], [false, 'No']], S.ans[k])}</div></div>`).join('') + tap('check', Object.keys(S.ans).length < 4 ? `${4 - Object.keys(S.ans).length} left` : 'Update my cover', 'leaf');
  }
  if (i === 8) return S.less ? `<div class="moment"><h3>That’s ₹4,800 back every year.</h3><p>Your loan cover is gone because the loan is gone. Your family is still covered for ${lakh(n.cover)}.</p>${tap('tab:score', 'See what your score opens')}</div>` : `<div class="moment sun"><h3>Your loan is cleared. You can pay ₹400 less now.</h3><p>You’re paying ₹1,600 a month. ₹1,200 is enough.</p>${tap('less', 'Pay less', 'dark pulse')}</div>`;
  if (i === 9) return S.passed ? `<div class="moment"><h3>She starts with your head start.</h3><p>₹1 lakh free cover, plus ${lakh(LAKH)} from your bonus. Her first ring has begun.</p></div>` : `<div class="moment rose"><h3>Pass It On</h3><p>Your bonus can give your daughter a head start at 18. Your own cover doesn’t change.</p>${tap('pass', 'Give her my head start', 'dark pulse')}</div>`;
  if (i === 10) return `<div class="moment"><h3>43 rings. Not one missing.</h3><p>The loan is paid and the children are grown, so cover and cost come down. The thin ring is the year you lost your job. It still counts.</p>${tap('mine', 'Plant your own tree', 'pulse')}</div>${tap('judges', 'Could this really work?', 'dark')}`;
  return '';
}
const done = (k, t) => `<button class="mini" data-a="perk:${k}" ${S.perk[k] ? 'disabled' : ''}>${S.perk[k] ? 'Done' : t}</button>`;

const TABS = {
  home() {
    const n = now();
    if ((S.stop === 3 && !S.set) || (S.stop === 7 && !S.checked)) return moment();   // a question gets the whole screen
    return `<div class="top2"><div class="hero">${rings(weights(), 220)}<b>${lakh(n.cover)}</b></div>
      <div class="facts"><div><strong>${n.p ? inr(n.p) : '₹0'}</strong><span>${S.stop === 3 ? 'company pays' : 'a month'}</span></div><div><strong>${inr(n.cush)}</strong><span>cushion</span></div><div><strong>${n.score}</strong><span>Evolve Score</span></div></div></div>${moment()}${perkStrip()}${diff()}`;
  },
  circle() {
    const all = S.stop < 5 ? ['Amma', 'Appa'] : S.stop < 6 ? ['Amma', 'Appa', 'Arjun'] : ['Amma', 'Appa', 'Arjun', 'Daughter'];
    const sub = { Amma: 'Mother', Appa: 'Father', Arjun: 'Husband', Daughter: S.stop > 8 ? 'Turned 18 today' : 'Born this year' };
    if (S.stop > 6 || S.stop === 8) sub.Daughter = S.stop === 8 ? 'Age 7' : sub.Daughter;
    if (S.stop === 10) sub.Daughter = 'Has her own Evolve';
    return `<h2>My Circle</h2><p>The people your cover looks after.</p>${all.map(w => `<div class="row">${face(w)}<div><strong>${w === 'Daughter' ? 'Your daughter' : w}</strong><span>${sub[w]}</span></div><button class="sw" role="switch" aria-checked="${S.circle.includes(w)}" aria-label="Protect ${w}" data-a="who:${w}"></button></div>`).join('')}
      ${S.stop >= 5 ? tap('tell', S.told ? 'They know. Tell them again' : `Tell ${S.circle.length === 1 ? 'them' : 'all ' + S.circle.length} they’re covered`, 'leaf') : ''}
      ${S.stop >= 5 ? `<div class="row"><div><strong>Duo</strong><span>Arjun joins your plan. You can split into two later.</span></div>${done('duo', 'Invite')}</div>` : '<p class="small">Each person is told only if you say so.</p>'}`;
  },
  whatif() {
    const n = now(), inc = n.inc || 40000, r = n.inc ? n.p / n.inc * 100 : 1, base = S.stop === 3 ? { p: pay(inc, S.rate), c: COVER[S.rate] * LAKH } : { p: n.p, c: n.cover };
    const W = {
      study: ['I quit to study', 0, 2 * LAKH, 'Payments stop. Your cushion keeps basic cover on, and you owe nothing later.'],
      free: ['I go freelance', 15000 * .005, 5 * LAKH, 'On about ₹15,000 a month you’d pay 0.5% of what comes in. Good months grow it.'],
      home: ['I take a home loan', inc * .02, Math.max(base.c, 30 * LAKH) + 20 * LAKH, 'We add ₹20 lakh to match the loan and shrink it as you repay.'],
      child: ['I have a child', inc * .02, Math.max(base.c, 30 * LAKH), 'Someone depends on you, so we’d suggest 2%. You can say no.'],
      ill: ['I fall seriously ill', 0, base.c, 'Payment stops. The cover you have stays exactly the same.']
    }, w = W[S.wi];
    return `<h2>What if…</h2><p>Try a life choice before you make it. Nothing changes until you say so.</p><div style="display:grid;gap:7px">${Object.entries(W).map(([k, v]) => `<button class="tap" style="background:${S.wi === k ? '#12694a;color:#fff' : 'var(--mist)'};text-align:left" aria-pressed="${S.wi === k}" data-a="wi:${k}">${v[0]}</button>`).join('')}</div>
      ${w ? `<div class="ba"><div><span>Today</span><strong>${lakh(base.c)}</strong><span>${inr(base.p)} a month</span></div><div><span>If you do</span><strong>${lakh(w[2])}</strong><span>${inr(w[1])} a month</span></div></div><p>${w[3]}</p>` : ''}`;
  },
  perks() {
    const i = S.stop;
    return `<h2>One useful perk a year. No junk.</h2><div class="moment sun"><h3>${PERKS[i][0]}</h3><p>${PERKS[i][1]}</p><button class="tap dark" data-a="perk:p${i}" ${S.perk['p' + i] ? 'disabled' : ''}>${S.perk['p' + i] ? 'It’s yours' : 'Claim this year’s perk'}</button></div>
      <p>Evolve picks it for the life she’s living now. Years when she pays ₹0 count too.</p><ol class="perks">${PERKS.slice(1).map((p, j) => `<li class="${j + 1 < i ? 'was' : j + 1 === i ? 'is' : ''}"><strong>${p[0]}</strong><span>${p[2]}</span></li>`).join('')}</ol><p class="small">Sample perks. Real ones need the insurer’s and regulator’s approval.</p>`;
  },
  score() {
    const v = now().score, t = (v - 300) / 600, a = Math.PI * (1 - t), x = 100 + 80 * Math.cos(a), y = 100 - 80 * Math.sin(a), L = Math.PI * 80;
    return `<h2>Evolve Score</h2><svg class="gauge" viewBox="0 0 200 118" role="img" aria-label="Score ${v} out of 900"><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="#eef3ee" stroke-width="18" stroke-linecap="round"/><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="#12694a" stroke-width="18" stroke-linecap="round" stroke-dasharray="${L * t} ${L}"/><circle cx="${x}" cy="${y}" r="13" fill="#ffb21a" stroke="#fff" stroke-width="4"/><text x="100" y="96" text-anchor="middle" font-size="42" font-weight="800" fill="#1c2350">${v}</text><text x="100" y="113" text-anchor="middle" font-size="11" fill="#555b7c">from 300 to 900</text></svg>
      <p>Like a credit score, but for looking after yourself. It grows when you stay covered, get check-ups and keep your details up to date.</p>
      <div class="row"><div><strong>Share it with my bank</strong><span>Off unless you turn it on</span></div><button class="sw" role="switch" aria-checked="${S.share}" aria-label="Share my score with my bank" data-a="share"></button></div>
      ${S.share ? [['Lower home loan rate', 750], ['Premium savings account', 700], ['Card with no yearly fee', 650]].map(o => `<div class="row"><div><strong>${o[0]}</strong><span>${v >= o[1] ? 'Open to you' : 'Opens at ' + o[1]}</span></div>${v >= o[1] ? done(o[0], 'View') : ''}</div>`).join('') : ''}
      <p><b>A low score never</b> raises your price or cuts your cover. Losing a job doesn’t lower it.</p>`;
  }
};

function phone() {
  const sc = $('#screen'), keep = document.activeElement?.dataset?.a, old = sc.querySelector('.scroll')?.scrollTop || 0;
  if (!S.stop) return;
  if (S.without) sc.innerHTML = `<div class="old"><b>${2008 + STOPS[S.stop].age}</b><div>${OLD[S.stop][2]}</div>${tap('without', 'Bring Evolve back')}</div>`;
  else if (S.app === 'bank') sc.innerHTML = bank();
  else sc.innerHTML = `${STATUS}<div class="bar"><span class="brand">${LOGO}Evolve</span><span class="clock">${2008 + (S.stop === 2 ? 18 + S.quiet : STOPS[S.stop].age || 18)}</span></div>
    <div class="chips">${[['home', 'Cover'], ['circle', 'Circle'], ['whatif', 'What if'], ['perks', 'Perks'], ['score', 'Score']].map(([k, t]) => `<button data-a="tab:${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</div><div class="scroll">${TABS[S.tab]()}</div>${dock()}`;
  if (S.toast) { sc.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${LOGO}<div>${S.toast}</div></div>`); S.toast = ''; clearTimeout(phone.t); phone.t = setTimeout(() => sc.querySelector('.toast')?.remove(), 3400); }
  const s = sc.querySelector('.scroll'); if (s && phone.key === S.stop + S.tab + S.app + S.btab) s.scrollTop = old; phone.key = S.stop + S.tab + S.app + S.btab;
  if (keep) [...sc.querySelectorAll('[data-a]')].find(b => b.dataset.a === keep)?.focus({ preventScroll: true });
}

// ---------- the journey ----------
const FINISHED = [0, () => S.on, () => S.quiet > 2, () => S.card, () => S.bounce, () => S.told, () => S.fixed, () => S.checked, () => S.less, () => S.passed, () => true];
function story() {
  if (!S.stop) return;
  const c = S.without ? { ...STOPS[S.stop], h: OLD[S.stop][0], p: OLD[S.stop][1] } : STOPS[S.stop], ok = FINISHED[S.stop]();
  $('#story').innerHTML = `<h1>${c.h}</h1><p>${T.on ? '' : c.p}</p>${S.without ? '' : diff()}<div class="go">${S.stop > 1 ? '<button class="btn lite back" data-a="go:' + (S.stop - 1) + '">Back</button>' : ''}<button class="btn lite mob" data-a="help" aria-label="What next?">?</button><button class="btn lite mob" data-a="more" aria-label="More">•••</button>${c.next ? `<button class="btn ${ok ? 'ready' : ''}" data-a="go:${S.stop + 1}">${c.next}</button>` : '<button class="btn ready" data-a="mine">Plant your own tree</button><button class="btn lite wide" data-a="judges">Could it work?</button><button class="btn lite wide" data-a="again">Live it again</button>'}</div>`;
}
function go(i) {
  const w = $('#world'), c = STOPS[i], moved = i !== S.stop;
  if (i > 1) S.on = true; if (i > 2) S.quiet = Math.max(S.quiet, 3); if (i > 3) S.set = S.card = true;
  if (i > 4) S.bounce = true; if (i >= 5 && !S.circle.length) S.circle = ['Amma', 'Appa'];
  if (i >= 6) for (const p of ['Arjun', 'Daughter']) if (!S.circle.includes(p)) S.circle.push(p);
  if (i < 5) S.circle = S.circle.filter(p => p === 'Amma' || p === 'Appa');
  S.stop = i; S.tab = 'home'; S.wi = null; S.app = i === 1 && !S.on ? 'bank' : 'evolve'; S.btab = 'home'; S.spent = 0; S.paid = []; S.bills = {}; S.sent = S.to = null; S.amt = 0;
  S.without = false; w.classList.remove('without'); raining(i === 4); place(); tools();
  if (i === 2 && !S.quiet) S.quiet = 0;
  if (i === 3 && !S.set) S.toast = '<strong>Salary received: ₹40,000</strong>Your first one. Well done.';
  w.style.setProperty('--sky', c.sky); w.style.setProperty('--soil', c.soil); w.style.setProperty('--on', c.night ? '#fff' : '#1c2350');
  w.classList.toggle('night', !!c.night);
  $('#track').style.transform = `translateX(${-(i - 1) * 100}%)`; $('#far').style.transform = `translateX(${-(i - 1) * 6}%)`;
  const k = $('#walker');
  if (moved) { k.classList.add('walk'); clearTimeout(go.t); go.t = setTimeout(() => k.classList.remove('walk'), 2200); setTimeout(() => { k.innerHTML = nila(LOOKS[S.stop]) }, 900); } else k.innerHTML = nila(LOOKS[i]);
  $('#road').innerHTML = STOPS.slice(1).map((s, j) => `<button data-a="go:${j + 1}" class="${j + 1 < i ? 'past' : ''} ${j + 1 === i ? 'now' : ''}" ${j + 1 === i ? 'aria-current="step"' : ''} aria-label="${s.label === 'Home' ? 'New home, 28' : 'Age ' + (s.label || s.age)}">${s.label || s.age}</button>`).join('');
  story(); phone();
  if (!T.on && moved) voice('s' + i + 'a');
}

// ---------- opening and prologue ----------
let pg = -1;
const FULL = document.fullscreenEnabled || document.webkitFullscreenEnabled;
const VERSUS = [['Asks for income proof', 'Starts free at 18'], ['Fixed premium for decades', 'Pays by income, or ₹0'], ['Lapses if you stop paying', 'Stays on when you lose your job'], ['Sells you more', 'Tells you to pay less'], ['Pays when you’re gone', 'One useful perk every year'], ['Papers in a cupboard', 'Family knows, in one app']];
function prologue() {
  const el = $('#prologue'); el.className = pg < 0 ? 'open' : 'ctx c' + pg; el.hidden = false;
  if (pg < 0) el.innerHTML = `<div class="sunrise" aria-hidden="true">${rings(Array.from({ length: 24 }, (_, i) => i === 6 ? .8 : 3), 900, { cols: ['#ffc24a', '#ffb21a', '#ff9d3c', '#ff8a5c'], core: '#ff5d73' })}</div>
    <div class="cast" aria-hidden="true">${[1, 3, 5, 7, 10].map(i => nila(LOOKS[i])).join('')}</div>
    <div class="hello"><div class="mark">${LOGO}Evolve</div><h1>One life cover that changes when your life does</h1><p>It starts free, follows your income and stays when you can’t pay.</p>
    <div class="modes"><button class="btn ready" data-a="tour"><strong>Walk me through</strong><span>Sit back for about 6 minutes. A voice explains each case.</span></button><button class="btn" data-a="try"><strong>Try it myself</strong><span>Tap through at your own pace, with hints if you get stuck.</span></button></div>
    ${FULL ? '<button class="fs" data-a="full">Go full screen</button>' : ''}</div>`;
  else if (!pg) el.innerHTML = `<div class="cx"><div><h1>Young lives change every year. Life insurance mostly doesn’t.</h1><p>So people know it matters, and still leave it for later.</p><button class="btn" data-a="page">See what’s different</button></div>
    <div class="facts3">${[[68, 'of under-40s worldwide call life insurance essential. Most still don’t buy it.'], [32, 'of them say it isn’t for their stage of life.'], [48, 'of life policies in India last five years. The rest stop.']].map(f => `<div><strong>${f[0]}%</strong><i style="--w:${f[0]}%"></i><p>${f[1]}</p></div>`).join('')}<p class="src">Capgemini and LIMRA; IRDAI paper reported by Upstox</p></div></div>`;
  else el.innerHTML = `<div class="cx"><div><h1>Evolve works the other way round</h1><p>Six differences. You’ll see each one in Nila’s life.</p><button class="btn" data-a="light">Meet Nila</button></div>
    <div class="vs"><div class="vh"><b>Usually</b><b>${LOGO}Evolve</b></div>${VERSUS.map(v => `<div><span>${v[0]}</span><span>${v[1]}</span></div>`).join('')}</div></div>`;
  if (pg >= 0) el.querySelector('.btn').focus({ preventScroll: true, focusVisible: false });
}
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- Year Rings, the yearly recap ----------
const CARDS = [
  ['#ff5d73', '#2a0710', () => `<h2>Nila, that was a big one.</h2><p>2036 gave you ring number 11. It’s one of your thickest yet.</p>`, () => `<div class="big" style="opacity:.55">${rings(weights(), 900, { cols: ['#ff8fa0', '#ffb21a', '#ff5d73', '#ff8a5c'], core: '#ff5d73' })}</div>`],
  ['#ffb21a', '#1c2350', () => `<div class="orbit">${S.circle.map(face).join('')}</div><h2>You protected ${S.circle.length} ${S.circle.length === 1 ? 'person' : 'people'}.</h2><p>One of them can’t say your name yet. She’s looked after anyway.</p>`],
  ['#12694a', '#fff', () => `<p>This year you said yes to</p><div class="list3"><b>a daughter,</b><b>a home loan,</b><b>a 20% raise,</b><b>and no sleep.</b></div>`],
  ['#a5def2', '#1c2350', () => `<svg viewBox="0 0 300 260" style="width:100%;max-height:34vh" aria-hidden="true"><path id="wk" d="M250 226C230 150 180 210 150 140S60 120 46 40" fill="none" stroke="#1c2350" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 15"/><circle cx="250" cy="226" r="12" fill="#ff5d73"/><circle cx="46" cy="40" r="12" fill="#12694a"/><text x="236" y="252" text-anchor="end" font-size="18" font-weight="700" fill="#1c2350">Chennai</text><text x="66" y="38" font-size="18" font-weight="700" fill="#1c2350">Mumbai</text></svg><h2>21 lakh steps.</h2><p>That’s about 1,470 km, further than the road from Chennai to Mumbai. Most of it was at 3 am, with a baby.</p>`],
  ['#1c2350', '#fff', () => `<h2 style="font-size:clamp(120px,30vh,300px);line-height:.75">0</h2><h2>sales calls from us.</h2><p>We spoke once, for two minutes. You’re welcome.</p>`],
  ['#ff8a5c', '#1c2350', () => `<h2>Your salary grew 20%. Your cover didn’t.</h2><div class="bars"><div><span>Salary now</span><span>₹60,000</span></div><div><span>Built for</span><span>₹50,000</span></div></div><p>And there’s a baby and a home loan now. Want to fix that?</p><button class="btn" data-a="fix">${S.fixed ? 'It’s on the list' : 'Yes, fix it'}</button>`],
  ['#4fb7a5', '#1c2350', () => `<div class="share">${rings(weights(), 190)}<h2>The Banyan</h2><p>You put down new roots this year and made shade for ${S.circle.length} people.</p>${S.hide ? '' : `<p><b>${lakh(now().cover)} of cover, 21 lakh steps</b></p>`}</div><div class="row" style="border:0;padding:0"><div><strong>Hide money and health</strong><span style="color:inherit">On, unless you change it</span></div><button class="sw" role="switch" aria-checked="${S.hide}" aria-label="Hide money and health" data-a="hide"></button></div><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-a="sharecard">Share</button><button class="btn lite" style="flex:1" data-a="closew">${S.fixed ? 'Go fix my cover' : 'Done'}</button></div>`]
];
function wrapped(first) {
  const el = $('#wrapped'), c = CARDS[S.w]; el.hidden = false;
  el.style.setProperty('--wb', c[0]); el.style.setProperty('--wi', c[1]);
  el.innerHTML = `<div class="stage">${c[3] ? c[3]() : `<div class="big" style="opacity:.12;margin-left:${S.w % 2 ? 34 : -34}vh">${rings(weights(), 900, { cols: ['#fff', '#1c2350'], core: '#fff' })}</div>`}<div class="prog">${CARDS.map((_, i) => `<i class="${i <= S.w ? 'on' : ''}"></i>`).join('')}</div><div class="top"><span>Year Rings 2036</span><button data-a="closew">Close</button></div><div class="wbody" aria-live="polite">${c[2]()}</div><div class="nav"><button data-a="wprev" aria-label="Previous card"></button><button data-a="wnext" aria-label="Next card"></button></div></div>`;
  if (first) el.querySelector('[data-a=wnext]').focus({ focusVisible: false });
}

// ---------- for the judges ----------
function judges() {
  $('#judges').innerHTML = `<div class="jw"><button class="btn x" data-a="closej">Back to Nila</button>
  <div><div class="mark">${LOGO}Evolve</div><h1>What makes it different</h1><div class="vs wide2"><div class="vh"><b>Usually</b><b>Evolve</b></div>${VERSUS.map(v => `<div><span>${v[0]}</span><span>${v[1]}</span></div>`).join('')}</div></div>
  <div><h2>Could this really work?</h2><p style="font-size:19px;margin-top:14px">As a pilot, yes. We’d propose Evolve as a tab inside SBI’s YONO app, built with SBI Life. Most of the pieces already exist. Nobody has joined them into one journey for young people.</p></div>
  <div><h2>Evolve goes to them. They don’t have to go looking.</h2><p style="margin-bottom:18px">Every door leads to the same cover. Anyone under 25 with no income starts free.</p><div class="doors">${[['Student account', 'One clear question while opening it, at 18.'], ['First employer', 'The company pays year one, about ₹1,090 a person for ₹5 lakh. Then 1% of income.'], ['Education loan', 'Offered with the loan, so the debt never falls on the parents who co-signed.'], ['UPI or bank app', 'A short card: “Protect someone in one minute.”'], ['Gig work', 'Pay 0.5% of whatever comes in, with no fixed bill.'], ['Family', 'Someone already on Evolve passes on a head start.']].map(d => `<div><b>${d[0]}</b>${d[1]}</div>`).join('')}</div></div>
  <div><h2>Do people want it, can it be built, does it pay?</h2><div class="dfv"><div><h3>Desirability</h3><strong>68%</strong>of under-40s call life insurance essential, but most don’t buy it (Capgemini and LIMRA).</div><div><h3>Feasibility</h3><strong>11.1 crore</strong>people were registered on SBI’s YONO app at 30 September 2026. SBI Life already sells group cover. The income link, score and approvals still need building.</div><div><h3>Viability</h3><strong>1.8 years</strong>to earn back four free years for 1 lakh students, if 1 in 4 stay. At 1 in 10 it’s about 4.6 years. Perks and running costs are extra. Our estimate.</div></div></div>
  <div><h2>Start small</h2><p>10,000 students in one city for a year. The free cover costs about ₹22 lakh. The pilot answers the biggest question: how many stay once they earn?</p></div>
  <div><h2>What Evolve will never do</h2><ul><li>Give junk rewards</li><li>Make pushy sales calls</li><li>Punish you for a bad year</li><li>Raise your price for a low score</li></ul></div>
  <div><h2>What’s sample and what’s real</h2><ul><li>The bank screens here are our own design, not YONO’s. Nila, her payments, cover amounts, score and perks are made up.</li><li>Prices use the government PMJJBY scheme as a guide: ₹436 a year for ₹2 lakh, or ₹218 for each ₹1 lakh. Real prices rise with age.</li><li>Paying a share of income is unusual for term insurance. An insurer would have to design it and get IRDAI’s approval, and the rewards too.</li><li>Sources: <a href="https://www.business-standard.com/finance/personal-finance/no-marriage-no-kids-no-policy-insurance-doesn-t-fit-gen-z-s-life-plan-125091500650_1.html">Capgemini and LIMRA survey</a>, <a href="https://arthzo.com/pmjjby/">PMJJBY price</a>, <a href="https://upstox.com/news/personal-finance/insurance/insurance-sold-as-fixed-deposits-uli-ps-pushed-on-the-risk-averse-irdai-s-list-of-mis-selling-and-the-proposed-new-rules-to-catch-it/article-200905/">five-year policy figure</a>.</li></ul></div></div>`;
  $('#judges').hidden = false; $('#judges').scrollTop = 0; $('#judges .x').focus({ focusVisible: false });
}

// ---------- every tap ----------
const DO = {
  page() { pg++; prologue(); if (!T.on) voice('x' + pg) },
  light() { const el = $('#prologue'); el.classList.add('lit'); setTimeout(() => el.hidden = true, still ? 0 : 1100); go(1); wake() },
  go: v => go(+v), tab(v) { S.tab = v },
  join() { S.on = true; S.app = 'evolve'; S.toast = '<strong>Evolve is on</strong>No forms. No payment.' }, year() { S.quiet++ },
  rate: v => { S.rate = +v }, set() { S.set = true }, card() { S.card = true; S.toast = '<strong>Card sent to Amma and Appa</strong>Amma is typing…' },
  bounce() { S.bounce = true; S.toast = '<strong>Payment is now ₹0</strong>Your cushion has taken over.' },
  who(v) { S.circle = S.circle.includes(v) ? S.circle.filter(x => x !== v) : [...S.circle, v]; if (!S.circle.length) { S.circle = [v]; S.toast = '<strong>Keep at least one person</strong>Your cover needs someone to look after.' } },
  tell() { S.told = true; S.tab = 'home'; S.toast = `<strong>${S.circle.map(x => x === 'Daughter' ? 'your daughter' : x).join(', ')}</strong>They know they’re covered, and whom to call.` },
  wi(v) { S.wi = v; setTimeout(() => { const s = $('#screen .scroll'); s.scrollTo({ top: s.scrollHeight, behavior: still ? 'auto' : 'smooth' }) }, 30) },
  perk(v) { S.perk[v] = true; S.toast = '<strong>All set</strong>We’ve sent the details to your messages.' }, share() { S.share = !S.share },
  'ans-work': v => { S.ans.work = v === 'true' }, 'ans-dep': v => { S.ans.dep = v === 'true' }, 'ans-loan': v => { S.ans.loan = v === 'true' }, 'ans-ok': v => { S.ans.ok = v === 'true' },
  check() { if (Object.keys(S.ans).length === 4) { S.checked = true; phone.key = '' } else S.toast = '<strong>Almost there</strong>Answer all four questions first.' }, redo() { S.checked = false; S.ans = {}; phone.key = '' },
  less() { S.less = true; S.toast = '<strong>Payment lowered to ₹1,200</strong>Starts this month.' }, pass() { S.passed = true; S.toast = '<strong>Your daughter is on Evolve</strong>She starts at 18, just like you.' },
  wrapped() { S.w = 0; wrapped(1) }, wnext() { if (S.w < CARDS.length - 1) { S.w++; wrapped(1) } }, wprev() { if (S.w) { S.w--; wrapped() } }, fix() { S.fixed = true; S.w = 6; wrapped() }, hide() { S.hide = !S.hide; wrapped() },
  closew() { $('#wrapped').hidden = true; if (S.fixed) go(7) },
  async sharecard(_, b) { const t = `My 2036 with Evolve: I was The Banyan. New roots, and shade for ${S.circle.length} people.`; try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); b.textContent = 'Caption copied' } } catch (e) { if (e.name !== 'AbortError') b.textContent = 'Couldn’t share here' } },
  judges, closej() { $('#judges').hidden = true }, again() { location.reload() }
};
const OWN = ['page', 'light', 'go', 'wrapped', 'wnext', 'wprev', 'fix', 'hide', 'closew', 'sharecard', 'judges', 'closej', 'again'];
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) run(b); });
function run(b) {
  const [a, v] = b.dataset.a.split(/:(.*)/); DO[a](v, b); NOTE[a]?.();
  if (!OWN.includes(a)) { phone(); story(); tools(); }
  if (a !== 'help' && !T.on) wake();
}
document.addEventListener('keydown', e => {
  if (T.on) { if (e.key === ' ' && !e.target.closest?.('button')) { e.preventDefault(); pause(!T.paused) } return }
  const r = e.key === 'ArrowRight', l = e.key === 'ArrowLeft', w = !$('#wrapped').hidden, j = !$('#judges').hidden;
  if (e.key === 'Escape') { if (w) DO.closew(); else if (j) DO.closej(); else DO.closem() }
  if ((!r && !l) || j || !$('#mine').hidden || /^(INPUT)$/.test(e.target.tagName)) return;
  if (w) r ? DO.wnext() : DO.wprev();
  else if (!$('#prologue').hidden && S.stop === 0) { if (r && pg === 0) DO.page() }
  else if (S.stop) { const n = S.stop + (r ? 1 : -1); if (n > 0 && n < STOPS.length) go(n) }
});

// ---------- start ----------
$('#track').innerHTML = SCENES.slice(1).map(s => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${s}</svg>`).join('');
$('#far').innerHTML = `<svg viewBox="0 0 3000 300" preserveAspectRatio="none"><path fill="#1c2350" d="M0 300V180Q150 60 300 170T620 120T900 190T1250 90T1600 180T1900 110T2250 190T2600 80T3000 170V300Z"/></svg>`;
