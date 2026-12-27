// The voice, and "Walk me through". Each step says a line, points at the button, then presses it.
const LINES = {
 "intro": "This is Evolve. One life cover that changes as your life changes. I’ll walk you through it.",
 "s1a": "Meet Nila. She’s 18, on day one of college. She isn’t looking for insurance. Evolve comes to her, as a tab inside her bank app.",
 "s1b": "There’s one clear question. Start Evolve free? She says yes.",
 "s1c": "She now has ₹1 lakh of cover. And she pays nothing until she’s earning.",
 "s2a": "Then, nothing happens. And that’s the point. No calls. No bills.",
 "s2b": "While she studies, her free cover stays on, and her head start grows. Every year adds a ring, like a tree.",
 "s3a": "At 22, her first salary arrives. ₹40,000. Only now does Evolve ask a question.",
 "s3b": "Her company pays for year one. After that, she chooses 1%, which is ₹400 a month. ₹320 buys cover. ₹80 goes into a cushion, for bad days.",
 "s3c": "And her parents get a card. You looked after me. Now I’ve got you.",
 "s4a": "At 24, she loses her job.",
 "s4w": "With a usual monthly policy, if she misses a payment, she has 15 days. After that, the cover stops.",
 "s4b": "With Evolve, she turns on Bounce-Back.",
 "s4c": "Her payment drops to zero. The cushion she built can keep her basic cover on for about two years. She owes nothing later, and her score doesn’t fall.",
 "s5a": "She’s 26. A new job. And now, Arjun. For the first time, her cover is about other people.",
 "s5b": "She chooses who it protects. Then each of them is told that the cover exists, and who to call.",
 "s6a": "She’s 28. A baby, a home loan, and a raise. On the last day of December, Evolve turns her year into a story.",
 "c0": "It’s one of her thickest rings yet.",
 "c1": "She protected four people.",
 "c2": "She said yes to a daughter, a home loan, a raise, and no sleep.",
 "c3": "She walked 21 lakh steps.",
 "c4": "And she got zero sales calls.",
 "c5": "Then comes the card that matters. Her salary grew by 20%. Her cover didn’t. So she fixes it.",
 "c6": "She can share her year, with her money and health kept private.",
 "s7a": "In the new house, it’s time for her check-in. Just four questions, two minutes, once a year.",
 "s7b": "Evolve adds cover to match the home loan, and shrinks it as she repays. She pays 2% for now, because people depend on her.",
 "s8a": "At 35, the loan is gone. And Evolve does something strange for an insurer. It tells her to pay less.",
 "s8b": "That’s ₹400 less, every month.",
 "s8c": "Her Evolve Score works like a credit score, but for looking after yourself. A high score can open better bank offers. A low score never raises her price.",
 "s8d": "And this year’s perk is a two day trip, because she needs a break. One perk, every year. Always useful. Never junk.",
 "s9a": "At 46, she’s back at the same gate. Her daughter is 18 today.",
 "s9b": "Nila passes on her head start. So her daughter doesn’t begin with nothing.",
 "s10a": "At 60, her tree has 43 rings. The thin one is the year she lost her job. It still counts.",
 "s10b": "Evolve starts when you have nothing. It grows when you do. It stays when you can’t.",
 "s10c": "Now it’s your turn. Plant your own tree.",
 "x0": "Most life insurance asks for one fixed promise, for decades. But a young person’s life changes almost every year. So many wait. And in India, fewer than half of life policies last five years.",
 "x1": "Evolve works the other way round. It starts free. It follows your income. It stays when you lose your job. It even tells you to pay less. And every year, it gives you one useful perk.",
 "s2c": "And here’s a big difference. Even in years when she pays nothing, she gets one useful perk. This year, it’s a free skill course.",
 "s4d": "Her perk changes too. This year, it’s career coaching, because that’s what she needs right now.",
 "s7c": "With a baby at home, this year’s perk is free online doctor visits, for the whole family."
};

const mic = new Audio(), T = { on: false, paused: false, id: 0, step: 0 };
mic.preload = 'auto';
function voice(id) { if (!LINES[id]) return mic.pause(); mic.src = `voice/${id}.mp3`; mic.muted = !S.sound; mic.play().catch(() => { }); }
function caption(t = '') {
  const c = $('#sub'), world = $('#prologue').hidden && $('#wrapped').hidden, wide = innerWidth > 820 && innerWidth > innerHeight;
  c.textContent = t; c.style.top = world && wide ? $('#story').getBoundingClientRect().bottom + 12 + 'px' : '';   // sits under the Usually / Evolve strip
  $('#story').style.top = world && !wide && T.on ? (t ? c.offsetHeight + 20 : 12) + 'px' : '';                                // on phones the strip sits under the caption
}

// [stop, line, button to press afterwards, pause after pressing]
const WALK = [
  [0, 'intro', () => { pg = 0; prologue() }, 700], [0, 'x0', 'page', 700], [0, 'x1', 'light', 1600],
  [1, 's1a'], [1, 's1b', 'join'], [1, 's1c'],
  [2, 's2a', 'year'], [2, 's2b', () => { DO.year(); redraw(); setTimeout(() => { if (T.on && S.stop === 2 && S.quiet < 3) { DO.year(); redraw() } }, 900) }, 2600], [2, '', 'tab:perks', 500], [2, 's2c'],
  [3, 's3a'], [3, 's3b', 'set'], [3, 's3c', 'card', 1600],
  [4, 's4a', () => { DO.without(); redraw() }, 900], [4, 's4w', () => { DO.without(); redraw() }, 700], [4, 's4b', 'bounce'], [4, 's4c'], [4, '', 'tab:perks', 500], [4, 's4d'],
  [5, 's5a', 'tab:circle'], [5, 's5b', 'who:Arjun', 900], [5, '', 'tell', 1800],
  [6, 's6a', 'wrapped', 700], [6, 'c0', 'wnext', 500], [6, 'c1', 'wnext', 500], [6, 'c2', 'wnext', 500], [6, 'c3', 'wnext', 500], [6, 'c4', 'wnext', 500], [6, 'c5', 'fix', 600], [6, 'c6', 'closew', 2000],
  [7, 's7a', 'ans-work:true', 500], [7, '', 'ans-dep:true', 500], [7, '', 'ans-loan:true', 500], [7, '', 'ans-ok:true', 500], [7, '', 'check', 1200], [7, 's7b'], [7, '', 'tab:perks', 500], [7, 's7c'],
  [8, 's8a', 'less'], [8, 's8b', 'tab:score', 600], [8, 's8c', 'tab:perks', 600], [8, 's8d'],
  [9, 's9a', 'pass'], [9, 's9b'],
  [10, 's10a'], [10, 's10b'], [10, 's10c', 'mine', 0]
];
const redraw = () => { phone(); story(); };
const nap = (ms, id) => new Promise(r => { let left = still ? Math.min(ms, 600) : ms; const f = setInterval(() => { if (T.id !== id) { clearInterval(f); return r() } if (!T.paused && (left -= 50) <= 0) { clearInterval(f); r() } }, 50) });
async function speak(k, id) {
  if (!k) return; caption(LINES[k]); voice(k);
  const limit = LINES[k].length * 95 + 2500; let t = 0, ended = false, bad = false;
  mic.onended = () => ended = true; mic.onerror = () => bad = true;
  while (T.id === id && !ended && !(t > limit && (bad || mic.paused || mic.currentTime === 0)) && t < 30000) { await nap(100, id); t += 100 }
  if (T.id === id) await nap(350, id);
}
// Going to a stop in the tour always shows it fresh, with the suggested choices.
function fresh(i) {
  Object.assign(S, { rate: 1, ans: {}, wi: null, share: false, without: false, on: i > 1, quiet: i > 2 ? 3 : 0, set: i > 3, card: i > 3, bounce: i > 4, told: i > 5, fixed: i > 6, checked: i > 7, less: i > 8, passed: i > 9, perk: {} });
  for (const k of ['#wrapped', '#judges', '#mine']) $(k).hidden = true;
  if (i < 6) S.circle = ['Amma', 'Appa'];
  if (i > 7) S.ans = { work: true, dep: true, loan: true, ok: true };
}
async function tour(from) {
  const id = ++T.id; T.on = true; T.paused = false; hideGuide(); clearTimeout(idle); document.body.classList.add('walking'); $('#menu').classList.remove('open');
  if (!from) { fresh(0); S.stop = 0; pg = -1; prologue() } else { fresh(WALK[from][0]); $('#prologue').hidden = true; go(WALK[from][0]) }
  tools();
  for (let n = from; n < WALK.length; n++) {
    if (T.id !== id) return; T.step = n; const [stop, say, act, rest = 1300] = WALK[n];
    if (stop && stop !== S.stop) { fresh(stop); go(stop); caption(''); await nap(1500, id) }
    await speak(say, id); if (T.id !== id) return;
    if (typeof act === 'function') act();
    else if (act) { if (act !== 'page') showGuide([act, '']); await nap(act.startsWith('ans') ? 350 : 900, id); if (T.id !== id) return; hideGuide(); const b = findTap(act); if (b) run(b) }
    if (say.startsWith('c') || !stop || act === 'wrapped') caption(''); await nap(act ? rest : 200, id);
  }
  if (T.id === id) leave();
}
function pause(p) { T.paused = p; if (p) mic.pause(); else if (mic.src && !mic.ended) mic.play().catch(() => { }); document.body.classList.toggle('held', p); tools(); }
function skip() { const now = S.stop; let n = WALK.findIndex(w => w[0] > now); if (n < 0) { const id = T.id; leave(); return DO.mine() } mic.pause(); tour(n); }
function leave() {
  const was = T.on; T.id++; T.on = T.paused = false; mic.pause(); hideGuide(); caption(''); document.body.classList.remove('walking', 'held');
  if (!S.stop && (!was || pg < 0)) { pg = 0; prologue(); voice('x0') } else if (S.stop) { S.on ||= S.stop > 1; redraw() } else prologue();
  tools(); wake();
}
$('#shield').addEventListener('click', () => pause(!T.paused));
// In "try it" mode the voice also explains what a choice just did.
const AFTER = { join: () => 's1c', bounce: () => S.rate === 1 && 's4c', less: () => 's8b', pass: () => 's9b' };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || T.on) return; const k = AFTER[b.dataset.a.split(':')[0]]?.(); if (k) voice(k) });
