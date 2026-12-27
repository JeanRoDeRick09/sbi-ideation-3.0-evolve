// The bank app (our own design, no real bank), the guide, the narrated walk, "without Evolve", sounds, and the viewer's own tree.
Object.assign(S, { app: 'bank', btab: 'home', eye: true, spent: 0, paid: [], to: null, amt: 0, sent: null, bills: {}, without: false, sound: true, me: { age: 21, inc: 0, dep: false, loan: false } });

// ---------- the bank app ----------
const BANK = [0,
  { bal: 2340, acc: 'Student account', tx: [['Canteen', 'Today', -60], ['From Appa', 'Yesterday', 2000], ['Bus pass', '2 days ago', -320], ['Notebook shop', '3 days ago', -145]], bills: [['Mobile recharge', 199], ['Hostel mess', 850]] },
  { bal: 3120, acc: 'Student account', tx: [['Photocopies', 'Today', -34], ['From Appa', 'Monday', 2500], ['Culturals ticket', 'Last week', -250], ['Snacks', 'Last week', -20]], bills: [['Mobile recharge', 239], ['Exam fee', 1200]] },
  { bal: 42340, acc: 'Salary account', tx: [['Salary', 'Today', 40000], ['Snacks', 'Today', -20], ['Metro card', 'Yesterday', -200], ['Rent share', 'Last week', -7500]], bills: [['Electricity', 640], ['Mobile recharge', 299]] },
  { bal: 6200, acc: 'Savings account', tx: [['Groceries', 'Today', -410], ['Rent share', '3 days ago', -8000], ['Evolve cushion', 'Paid your cover', 0], ['Snacks', 'Last week', -15]], bills: [['Electricity', 590], ['Mobile recharge', 299]] },
  { bal: 58000, acc: 'Salary account', tx: [['Salary', 'Today', 50000], ['Flowers', 'Yesterday', -3200], ['From Amma', 'Last week', 5001], ['Wedding hall', 'Last week', -25000]], bills: [['Electricity', 910], ['Cooking gas', 905]] },
  { bal: 74000, acc: 'Salary account', tx: [['Salary', 'Today', 60000], ['Baby clothes', 'Today', -1850], ['Medical shop', 'Yesterday', -640], ['Home loan', 'Last week', -16500]], bills: [['Electricity', 1240], ['Water', 350]] },
  { bal: 71000, acc: 'Salary account', tx: [['Curtains', 'Today', -4200], ['Swing for garden', 'Yesterday', -3800], ['Home loan', 'Last week', -16500], ['Medical shop', 'Last week', -420]], bills: [['Electricity', 1380], ['Property tax', 2100]] },
  { bal: 210000, acc: 'Salary account', tx: [['Home loan closed', 'Today', -16500], ['Salary', 'Yesterday', 80000], ['School fees', 'Last week', -12000], ['Petrol', 'Last week', -2000]], bills: [['Electricity', 1650], ['School van', 1800]] },
  { bal: 480000, acc: 'Salary account', tx: [['To daughter', 'Today', -2000], ['College fees', 'Yesterday', -45000], ['Salary', 'Last week', 110000], ['Medical shop', 'Last week', -870]], bills: [['Electricity', 2100], ['Internet', 799]] },
  { bal: 1250000, acc: 'Savings account', tx: [['Snacks', 'Today', -60], ['Pension', 'Yesterday', 38000], ['Temple flowers', 'Yesterday', -120], ['Gift', 'Last week', -5000]], bills: [['Electricity', 1900], ['Internet', 899]] }];
const STATUS = `<div class="status" aria-hidden="true"><span>9:41</span><svg viewBox="0 0 66 14" width="62"><path d="M1 12V9h3v3zM6 12V7h3v5zM11 12V4h3v8zM16 12V1h3v11z" fill="currentColor"/><path d="M25 5q6-5 12 0M27.500 8q3.500-3 7 0" stroke="currentColor" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="31" cy="11" r="1.300" fill="currentColor"/><rect x="43" y="2" width="19" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.300"/><rect x="45" y="4" width="13" height="6" rx="1.500" fill="currentColor"/></svg></div>`;
const NUDGE = [0, 'Hostel mess fee is due on Friday', 'Exam fee closes on Monday', 'Your first salary is in', 'No salary credited this month', 'Two gifts received from family', 'Home loan EMI paid', 'Property tax is due this week', 'Home loan closed. Papers on the way', 'College fees paid', 'Pension credited'];
const line = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const BI = { scan: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M8 12h8"/>', send: '<path d="M4 12h15M13 6l6 6-6 6"/>', bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>', card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 11h18"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>' };
const hash = s => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
const dot = n => `<i class="dot" style="background:${['#d9f0ea', '#ffe6b0', '#ffd3cc', '#d6e8f8'][hash(n) % 4]}">${n[0]}</i>`;
const money = n => n === 0 ? '₹0' : (n > 0 ? '+' : '−') + inr(Math.abs(n));
const people = () => S.stop < 5 ? ['Amma', 'Appa', 'Canteen'] : S.stop < 9 ? ['Amma', 'Appa', 'Arjun'] : ['Arjun', 'Daughter', 'Amma'];
const bal = () => BANK[S.stop].bal - S.spent;

function evolveCard() {
  if (S.stop === 1 && !S.on) return `<div class="moment"><div class="between"><h3>Start Evolve free?</h3><button class="sw" style="background:#ffffff55" role="switch" aria-checked="false" aria-label="Start Evolve free" data-a="join"></button></div><p>₹1 lakh of life cover while you study. Pay nothing until you’re earning.</p>${tap('join', 'Yes, start free', 'pulse')}</div><p class="small">A clear yes or no. We never switch it on for you.</p>`;
  const n = now(), say = ['', 'On, and free', 'Quietly growing', 'Has a question for you', S.bounce ? 'Your cushion is paying' : 'Noticed there’s no salary', 'Who’s in your circle?', 'Your Year Rings are ready', S.checked ? 'All up to date' : 'Your check-in is due', S.less ? 'You’re paying less now' : 'You can pay less', S.passed ? 'Head start passed on' : 'Pass on your head start', '43 rings and counting'][S.stop];
  return `<button class="evo" data-a="app:evolve">${rings(weights(), 58)}<span><strong>Evolve, ${lakh(n.cover)}</strong>${say}</span><b>Open</b></button>`;
}
const BTABS = {
  home() {
    const b = BANK[S.stop], tx = S.paid.map(p => [p[0], 'Just now', -p[1]]).concat(b.tx), out = tx.filter(t => t[2] < 0).slice(0, 4), max = Math.max(...out.map(t => -t[2]));
    return `<div class="acct"><div class="contour" aria-hidden="true">${rings([4, 4, 4, 4, 4], 260, { cols: ['#ffffff14', '#ffffff08'], core: '#ffffff18' })}</div><div class="between"><span>${b.acc}<small>XXXX 0018</small></span><button data-a="eye" aria-pressed="${!S.eye}" aria-label="${S.eye ? 'Hide' : 'Show'} balance">${line(BI.eye)}</button></div><h2>${S.eye ? inr(bal()) + '<small>.00</small>' : '₹ ••••••'}</h2>
      <div class="acts">${[['scan', 'Scan', 'pay'], ['send', 'Send', 'pay'], ['bill', 'Bills', 'bills'], ['card', 'Cards', 'card']].map(([k, t, g]) => `<button data-a="btab:${g}">${line(BI[k])}${t}</button>`).join('')}</div></div>
    ${evolveCard()}
    <div class="nudge">${line('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4"/>')}${NUDGE[S.stop]}</div>
    ${S.stop === 1 && !S.on ? '' : perkStrip()}
    <h3>Where it went</h3><div class="spend">${out.map(t => `<div><span>${t[0]}</span><i style="width:${Math.max(4, -t[2] / max * 100)}%"></i><b>${inr(-t[2])}</b></div>`).join('')}</div>
    <h3>Recent</h3><div>${tx.slice(0, 5).map(t => `<div class="row">${dot(t[0])}<div><strong>${t[0]}</strong><span>${t[1]}</span></div><b class="${t[2] > 0 ? 'in' : ''}">${money(t[2])}</b></div>`).join('')}</div>`;
  },
  pay() {
    if (S.sent) return `<div class="paid"><svg viewBox="0 0 100 100" width="120" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#12694a"/><path d="M29 52l15 15 28-32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>${inr(S.sent[1])} sent to ${S.sent[0]}</h2><p>${{ Appa: '“Why did you send this? Keep it.” He’s very proud.', Amma: '“Did you eat?” That’s the whole reply.', Arjun: 'He sends back a heart and a grocery list.', Canteen: 'One samosa, one juice. Good choice.', Daughter: '“Thanks Amma!!” It’s already spent.' }[S.sent[0]]}</p>${tap('paydone', 'Done', 'leaf')}</div>`;
    return `<h2>Pay someone</h2><div class="who3">${people().map(p => `<button data-a="to:${p}" aria-pressed="${S.to === p}">${p === 'Canteen' ? '<i class="dot big1">C</i>' : face(p)}${p === 'Daughter' ? 'Daughter' : p}</button>`).join('')}</div>
    <h3>How much?</h3><div class="pick">${[20, 60, 500].map(a => `<button data-a="amt:${a}" aria-pressed="${S.amt === a}">${inr(a)}</button>`).join('')}</div>${tap('pay', S.to && S.amt ? `Pay ${S.to} ${inr(S.amt)}` : 'Choose a person and an amount', 'leaf')}<p class="small">Pretend money. This prototype never asks for a PIN or password.</p>`;
  },
  bills() { return `<h2>Bills</h2>${BANK[S.stop].bills.map(b => `<div class="row">${dot(b[0])}<div><strong>${b[0]}</strong><span>${S.bills[b[0]] ? 'Paid just now' : 'Due this week'}</span></div><button class="mini" data-a="bill:${b[0]}|${b[1]}" ${S.bills[b[0]] ? 'disabled' : ''}>${S.bills[b[0]] ? 'Paid' : 'Pay ' + inr(b[1])}</button></div>`).join('')}<div class="row">${rings(weights(), 40)}<div><strong>Evolve</strong><span>${S.stop < 4 || !now().p ? 'Nothing to pay' : 'Follows your income, never overdue'}</span></div><b>${inr(now().p)}</b></div>`; },
  card() { return `<h2>Your card</h2><div class="plastic"><b>Debit card</b><svg viewBox="0 0 40 30" width="44" aria-hidden="true"><rect width="40" height="30" rx="6" fill="#ffd36b"/><path d="M0 10h14v10H0M40 10H26v10h14M14 0v30M26 0v30" stroke="#b5851f" stroke-width="1.6" fill="none"/></svg><span>Nila</span><span>Ends 0018</span></div><div class="row"><div><strong>Lock card</strong><span>${S.lock ? 'Locked. Nobody can use it.' : 'Lost it? Lock it here.'}</span></div><button class="sw" role="switch" aria-checked="${!!S.lock}" aria-label="Lock card" data-a="lock"></button></div>`; }
};
function dock() {
  const at = S.app === 'evolve' ? 'evolve' : S.btab;
  return `<div class="tabs dock">${[['home', 'Home', 'btab:home', 'home'], ['pay', 'Pay', 'btab:pay', 'send'], ['evolve', 'Evolve', 'app:evolve'], ['bills', 'Bills', 'btab:bills', 'bill'], ['card', 'Cards', 'btab:card', 'card']].map(([k, t, a, ic]) => `<button data-a="${a}" class="${k === 'evolve' ? 'ev' : ''} ${k === 'evolve' && S.stop === 1 && !S.on ? 'new' : ''}" ${at === k ? 'aria-current="page"' : ''}>${ic ? line(BI[ic]) : `<i>${LOGO}</i>`}${t}</button>`).join('')}</div>`;
}
function bank() {
  return `${STATUS}<div class="bar hi">${face('Nila')}<div><span>${S.stop === 1 ? 'Welcome' : 'Hello'}</span><strong>Nila</strong></div>${line('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>')}</div><div class="scroll">${BTABS[S.btab]()}</div>${dock()}`;
}

// ---------- the same moment, without Evolve ----------
const OLD = [0,
  ['No salary? No policy.', 'Insurers usually ask for proof of income. She closes the form and forgets about it.', 'Income proof needed'],
  ['Three years pass. Nothing builds.', 'No cover, no head start. She’ll begin from zero, at an older age.', '0 years of history'],
  ['One fixed bill, for 30 years.', 'It’s her first salary, and she’s asked to promise the same amount until she’s 52. She says “later”.', 'Premium due every month'],
  ['Miss a monthly payment and she has 15 days.', 'After that the policy lapses. The cover stops when she needs it most.', 'Your policy has lapsed'],
  ['Married. Nobody knows about the policy.', 'The papers are in a drawer somewhere, and she’s never told anyone.', '1 unread document'],
  ['A huge year. One renewal notice.', 'That’s all she hears.', 'Reminder: renewal due'],
  ['New baby. New loan. Same old cover.', 'It was chosen for a 22-year-old with a bus pass.', 'Cover: not updated'],
  ['The loan is gone. The bill isn’t.', 'She keeps paying for cover she no longer needs. Nobody mentions it.', 'Premium due, same as before'],
  ['Her daughter starts from zero too.', 'Same gate, same form, same missing salary slip.', 'Income proof needed'],
  ['One thick file of papers.', 'Nobody remembers what half of them were for.', 'File closed']];

// ---------- the guide: always knows the next useful tap ----------
function nextTap() {
  if (!$('#judges').hidden) return ['closej', 'Done reading? Go back to Nila.'];
  if (!$('#mine').hidden) return null;
  if (!$('#wrapped').hidden) return S.w === 5 && !S.fixed ? ['fix', 'This is the card that matters. Fix the gap.'] : S.w === 6 ? ['closew', 'That’s her year. Now go fix her cover.'] : ['wnext', 'Tap the right side for the next card.'];
  if (S.stop === 0) return pg < 0 ? null : pg < 1 ? ['page', 'Next: how Evolve is different.'] : ['light', 'Now see it in one real life.'];
  if (S.without) return ['without', 'Seen enough? Bring Evolve back.'];
  const i = S.stop, go = ['go:' + (i + 1), 'All done here. Travel on with Nila.'];
  if (FINISHED[i]() && i < 10) return go;
  if (i > 1 && S.app === 'bank') return ['app:evolve', 'Evolve is a tab in her bank app. Open it.'];
  if (i === 1) return S.btab !== 'home' ? ['btab:home', 'Go back to the bank’s home page.'] : ['join', 'Tap here to give Nila free cover.'];
  if (i === 5) return S.tab === 'circle' ? ['tell', 'Choose people, then tell them they’re covered.'] : ['tab:circle', 'Open her circle to see who she protects.'];
  if (S.tab !== 'home') return ['tab:home', 'Nila’s next step is under Cover.'];
  if (i === 2) return ['year', S.quiet ? 'And another year…' : 'Let a year pass and watch the ring grow.'];
  if (i === 3) return S.set ? ['card', 'Send the card home. Appa will love it.'] : ['set', 'Pick how much she pays, then confirm.'];
  if (i === 4) return ['bounce', 'No salary this month. Turn on Bounce-Back.'];
  if (i === 6) return ['wrapped', 'Her year is ready. Open it.'];
  if (i === 7) { const k = ['work', 'dep', 'loan', 'ok'].find(k => !(k in S.ans)); return k ? [`ans-${k}:true`, { work: 'She has a job, so tap Yes. Or try No.', dep: 'There’s a new baby. Tap Yes.', loan: 'The house came with a loan. Tap Yes.', ok: 'Still healthy? Tap Yes.' }[k]] : ['check', 'Now watch her cover change.']; }
  if (i === 8) return ['less', 'Pay ₹400 less. Really.'];
  if (i === 9) return ['pass', 'Give her daughter a head start.'];
  return ['mine', 'Nila’s tree is grown. Now plant yours.'];
}
const findTap = a => [...document.querySelectorAll('[data-a]')].filter(b => b.dataset.a === a && b.offsetParent !== null && !b.closest('#guide')).sort((x, y) => y.classList.contains('tap') - x.classList.contains('tap'))[0];
let idle, frame;
function hideGuide() { cancelAnimationFrame(frame); $('#guide').hidden = true; }
function showGuide(n = nextTap()) {
  hideGuide(); if (!n) return; const b = findTap(n[0]); if (!b) return;
  const sc = b.closest('.scroll'); if (sc) { const r = b.getBoundingClientRect(), q = sc.getBoundingClientRect(); if (r.bottom > q.bottom - 6 || r.top < q.top) showGuide.at = Date.now(), sc.scrollTop += r.top - q.top - q.height / 2 + r.height / 2; }
  const g = $('#guide'); g.hidden = false; g.querySelector('p').textContent = n[1]; g.dataset.for = n[0];
  const place = () => {
    if (!b.isConnected || b.offsetParent === null) return hideGuide();
    let r = b.getBoundingClientRect(); if (n[0] === 'wnext') r = { left: r.left + r.width * .55, top: innerHeight * .8, width: 56, height: 56, bottom: innerHeight * .8 + 56 };
    const h = g.querySelector('.halo'), t = g.querySelector('.say'), tw = t.offsetWidth, th = t.offsetHeight, up = r.bottom + th + 22 > innerHeight;
    h.style.cssText = `left:${r.left - 5}px;top:${r.top - 5}px;width:${r.width + 10}px;height:${r.height + 10}px`;
    t.style.left = Math.max(8, Math.min(innerWidth - tw - 8, r.left + r.width / 2 - tw / 2)) + 'px'; t.style.top = (up ? r.top - th - 14 : r.bottom + 14) + 'px';
    if (!S.stop && pg < 2 && innerWidth > 820) { t.style.left = r.right + 22 + 'px'; t.style.top = r.top + r.height / 2 - th / 2 + 'px'; }
    frame = requestAnimationFrame(place);
  }; place();
}
function wake() { hideGuide(); clearTimeout(idle); if (!T.on) idle = setTimeout(() => showGuide(), S.stop < 2 ? 4000 : 7000); }

// ---------- Nila's thoughts ----------
const THINK = [0, 'Please let the canteen be good.', 'What was I worried about again?', 'That’s a lot of zeroes!', 'What do I tell Appa?', 'He cried before I did.', 'Shh. She just slept.', 'We have a door. Our own door!', 'Wait. Pay LESS?', 'She has my bag.', 'So that was life.'];
function place() {
  const k = $('#think'); k.className = ''; k.textContent = THINK[S.stop]; void k.offsetWidth; k.className = 'show';
}

// ---------- small sounds, made in the browser ----------
let ac, rain;
function tone(f, at = 0, len = .25, vol = .05, type = 'sine') { if (!S.sound) return; try { ac ??= new AudioContext(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); } catch { } }
const chord = (...n) => n.forEach((f, i) => tone(f, i * .085, .7));
function raining(on) {
  if (rain) { rain.stop(); rain = null } if (!on || !S.sound) return;
  try { ac ??= new AudioContext(); const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1; rain = ac.createBufferSource(); rain.buffer = b; rain.loop = true; const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = .025; rain.connect(f).connect(g).connect(ac.destination); rain.start(); } catch { }
}
const NOTE = { light: () => chord(392, 494, 587, 784), join: () => chord(523, 659, 784), year: () => tone(330 + S.quiet * 90, 0, .6), bounce: () => chord(262, 330, 392, 523), card: () => chord(587, 740, 880), tell: () => chord(440, 554, 659), check: () => chord(392, 523, 659), less: () => chord(784, 659, 523), pass: () => chord(523, 659, 784, 1047), pay: () => chord(659, 988), wnext: () => tone(440 + S.w * 50, 0, .3) };

// ---------- the viewer's own tree ----------
function mine() {
  const m = S.me, el = $('#mine'), student = !m.inc, r = student ? 0 : m.inc < 20000 ? .5 : m.dep || m.loan ? 2 : 1, p = pay(m.inc, r), raw = p * .8 * 12 / PRICE, c = student ? 1 : raw < 5 ? Math.max(1, Math.floor(raw)) : Math.floor(raw / 5) * 5, late = student && m.age >= 25;
  const w = Array.from({ length: 61 - m.age }, (_, i) => i < (student ? Math.max(1, 23 - m.age) : 0) ? 2 : i % 9 === 5 ? .8 : 4);
  const focus = document.activeElement?.id;
  el.innerHTML = `<div class="mw"><button class="btn lite x" data-a="closem">Back to Nila</button><div class="mt">${rings(w, 420)}</div><div class="mf"><h1>Your tree, if you start today</h1>
   <label for="mage">I’m <b>${m.age}</b></label><input id="mage" type="range" min="18" max="55" value="${m.age}"><label for="minc">${student ? 'I’m <b>not earning yet</b>' : `I earn <b>${inr(m.inc)}</b> a month`}</label><input id="minc" type="range" min="0" max="150000" step="5000" value="${m.inc}">
   <div class="pick"><button data-a="mdep" aria-pressed="${m.dep}">Someone depends on me</button><button data-a="mloan" aria-pressed="${m.loan}">I have a loan</button></div>
   <div class="mr"><div><span>You’d pay</span><strong>${inr(p)}</strong><span>${student ? 'until you earn' : `a month, ${r}%`}</span></div><div><span>You’d start with</span><strong>${late ? 'Your first salary' : lakh(c * LAKH)}</strong><span>${late ? 'free cover is for under 25s' : 'of sample cover'}</span></div></div>
   <p>${61 - m.age} rings by the time you’re 60. The thin ones are hard years. Everybody gets some.</p><p class="small">A sample, not a quote. It uses one flat price, and real prices rise with age.</p></div></div>`;
  el.hidden = false;
  $('#mage').oninput = e => { m.age = +e.target.value; mine() }; $('#minc').oninput = e => { m.inc = +e.target.value; mine() };
  if (focus) document.getElementById(focus)?.focus({ focusVisible: false });
}

// ---------- the little menu ----------
const TI = { guide: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500q0-2.500 2.500-2.500t2.500 2.300q0 1.500-2.500 2.700v1M12 16.500v.1"/>', play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', skip: '<path d="M5 5l9 7-9 7zM19 5v14"/>', hand: '<path d="M9 12V5q0-1.600 1.500-1.600T12 5v6l5 1.200q2 .6 1.600 2.800L18 20h-7l-5-6q1.500-1.500 3 0z"/>', without: '<path d="M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10zM16 9q2 3 0 6M18.500 7q3.500 5 0 10"/>', mute: '<path d="M4 10v4h4l5 4V6L8 10zM16 10l5 5M21 10l-5 5"/>', full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', small: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>' };
function tools() {
  const isFull = document.fullscreenElement || document.webkitFullscreenElement;
  const end = [['sound', S.sound ? 'sound' : 'mute', S.sound ? 'Voice on' : 'Voice off'], ...(FULL ? [['full', isFull ? 'small' : 'full', isFull ? 'Exit full' : 'Full screen']] : [])];
  const list = T.on ? [['pause', T.paused ? 'play' : 'pause', T.paused ? 'Resume' : 'Pause'], ['skip', 'skip', 'Skip'], ['try', 'hand', 'Try it'], ...end]
    : [['help', 'guide', 'What next?'], ['tour', 'play', 'Walk me'], ['without', 'without', S.without ? 'With Evolve' : 'Without'], ...end];
  $('#menu').innerHTML = list.map(([a, i, t]) => `<button data-a="${a}">${line(TI[i])}${t}</button>`).join('');
  $('#menu').style.setProperty('--n', list.length);
}
for (const e of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(e, tools);
Object.assign(DO, {
  app(v) { if (v === 'evolve' && S.stop === 1 && !S.on) { S.btab = 'home'; S.toast = '<strong>One tap away</strong>Turn Evolve on first. It’s free.'; return } S.app = v; S.btab = 'home' }, btab(v) { S.app = 'bank'; S.btab = v; S.sent = null }, eye() { S.eye = !S.eye }, lock() { S.lock = !S.lock },
  to(v) { S.to = v }, amt(v) { S.amt = +v }, pay() { if (!S.to || !S.amt) { S.toast = '<strong>Nearly there</strong>Pick a person and an amount.'; return } S.sent = [S.to, S.amt]; S.paid.unshift(S.sent); S.spent += S.amt; S.to = null; S.amt = 0 }, paydone() { S.sent = null; S.btab = 'home' },
  bill(v) { const [n, a] = v.split('|'); S.bills[n] = 1; S.spent += +a; S.paid.unshift([n, +a]) },
  help() { $('#menu').classList.remove('open'); setTimeout(() => showGuide(), 30) }, more() { $('#menu').classList.toggle('open') },
  without() { S.without = !S.without; $('#menu').classList.remove('open'); $('#world').classList.toggle('without', S.without) },
  sound() { S.sound = !S.sound; mic.muted = !S.sound; raining(S.stop === 4); tools() },
  full() { const d = document, r = d.documentElement; d.fullscreenElement || d.webkitFullscreenElement ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : Promise.resolve((r.requestFullscreen || r.webkitRequestFullscreen).call(r)).catch(() => { S.toast = '<strong>Full screen is blocked here</strong>It works on the live link.'; phone() }) },
  tour() { tour(0) }, pause() { pause(!T.paused) }, skip() { skip() }, try() { leave() },
  mine, closem() { $('#mine').hidden = true }, mdep() { S.me.dep = !S.me.dep; mine() }, mloan() { S.me.loan = !S.me.loan; mine() }, doit() { const b = findTap($('#guide').dataset.for); if (b) run(b) }
});
OWN.push('sound', 'full', 'tour', 'pause', 'skip', 'try', 'help', 'more', 'mine', 'closem', 'mdep', 'mloan', 'doit');

$('#screen').addEventListener('scroll', () => { if (!T.on && Date.now() - (showGuide.at || 0) > 400) hideGuide() }, true);
for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, x => { if (x.isTrusted && !T.on && !x.target.closest?.('#guide')) wake() }, true);
tools();
prologue();
