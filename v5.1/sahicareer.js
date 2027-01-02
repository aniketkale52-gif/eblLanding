/* SahiCareer's first screen, played once: a line of light reads the resume, Riya asks and you answer, the test is done, and the invitation opens.
   The page already holds the last picture; this only plays the way to it. On laptops the three parts follow each other, on phones each one waits until you reach it */
const hero = document.querySelector('.kh'), $ = s => hero.querySelector(s), $$ = s => [...hero.querySelectorAll(s)], EASE = 'cubic-bezier(.22,.8,.3,1)';
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const wide = innerWidth > 900, parts = [[], [], []], after = (ms, f) => setTimeout(f, ms);
  const from = (n, els, frames, at, ms = 450, gap = 0, easing = EASE) => (typeof els === 'string' ? $$(els) : els).forEach((e, i) => { const a = e.animate(frames, { delay: at + i * gap, duration: ms, easing, fill: 'backwards' }); a.pause(); parts[n].push(a) });
  const pop = [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1.12)', offset: .6 }, { opacity: 1, transform: 'none' }], rise = [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], fade = [{ opacity: 0 }, { opacity: 1 }];
  const out = x => [{ opacity: 0, transform: wide ? `translateX(${x}px)` : 'translateY(24px)' }, { opacity: 1, transform: 'none' }];
  const rows = $$('.kj li'), tick = (i, n, at) => { n = wide ? n : 2; from(n, [rows[i].querySelector('.ktk .im')], pop, at); from(n, [rows[i].querySelector('small')], fade, at); from(n, [rows[i].children[1]], [{ transform: 'translateY(9px)' }, { transform: 'none' }], at) };
  const T = wide ? [300, 3100, 7300] : [0, 0, 0];

  // 1. the resume
  const ats = $('.kats'), word = ats.querySelector('em'), done = word.textContent, paper = $('.kpa');
  from(0, '.kr', out(250), 0, 800);
  from(0, '.kscan', [{ opacity: 1, transform: 'translateY(-66px)' }, { opacity: 1, transform: `translateY(${paper.offsetHeight}px)` }], 800, 1500, 0, 'linear'); 
  from(0, $$('.kpa mark'), [{ backgroundSize: '0 100%' }, { backgroundSize: '100% 100%' }], 1250, 350, 130);
  ats.classList.add('kgo'); word.textContent = 'Checking 0%';
  const read = () => { const t0 = performance.now() + 800; const go = () => { const p = Math.min(1, Math.max(0, (performance.now() - t0) / 1500)); if (p < 1) { word.textContent = `Checking ${Math.round(p * 100)}%`; return requestAnimationFrame(go) } word.textContent = done; ats.classList.remove('kgo'); ats.animate(pop, { duration: 450, easing: EASE }) }; go() };
  tick(0, 0, wide ? 2600 : 400);

  // 2. the interview. Riya is alive while it runs: she asks, listens, gives a thumbs up, then rests as a still picture
  from(1, '.kv', out(-250), 0, 800); from(1, '.kq', pop, 800);
  from(1, '.kan', rise, 1700); from(1, '.ksay i', fade, 2000, 200, 110); from(1, '.kok', pop, 3800); tick(1, 1, wide ? 4100 : 800);
  for (const b of $$('.kb i')) { const a = b.animate([{ transform: 'scaleY(.25)' }, { transform: 'scaleY(1)' }, { transform: 'scaleY(.4)' }, { transform: 'scaleY(1)' }], { duration: 420 + Math.random() * 260, iterations: 4, delay: 1900, fill: 'backwards' }); a.pause(); parts[1].push(a) }
  const box = $('.kri'), photo = box.firstElementChild, cv = document.createElement('canvas'); let riya;
  photo.style.visibility = 'hidden'; box.append(cv);
  const meet = async () => {
    try {
      riya = Riya(cv, { files: f => `img/voice/riya/${f}.webp`, start: 'talk', all: false, fps: wide ? 60 : 30 });
      riya.cam = (w, h) => [.235, 122, -44]; riya.flat = true; riya.fit();
      await riya.ready; await Promise.all([riya.load('idle'), riya.load('thumbsup')]);
    } catch { cv.remove(); photo.style.visibility = ''; riya = null }
  };
  const ready = meet();
  const talk = async () => { await ready; if (!riya?.still) return photo.style.visibility = '';   // no 3D on this phone: her picture is there instead
    after(1900, () => riya.set('idle')); after(3700, () => riya.set('thumbsup'));
    after(6200, () => { riya.still('thumbsup', 2, { lid: 0, breath: 0, look: [0, 0] }); const i = new Image(); i.alt = ''; i.onload = () => { box.append(i); i.animate(fade, 250).onfinish = () => cv.remove() }; i.src = cv.toDataURL() }) };

  // 3. the test and the invitation
  tick(2, 2, wide ? 0 : 1200); const inv = wide ? 500 : 1700;
  from(2, '.kwait', [{ opacity: 1 }, { opacity: 1 }], 0, inv); from(2, '.kyes', rise, inv, 600); from(2, '.kyes .im', [{ transform: 'none' }, { transform: 'rotate(-14deg) scale(1.15)' }, { transform: 'rotate(10deg)' }, { transform: 'none' }], inv + 500, 600);

  const play = n => { parts[n].forEach(a => a.play()); [read, talk][n]?.() };
  if (wide) T.forEach((ms, n) => after(ms, () => play(n)));
  else ['.kr', '.kv', '.kj'].forEach((s, n) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); play(n) } }, { threshold: .4 }).observe($(s)));
}
new IntersectionObserver(([e]) => document.body.classList.toggle('meet', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' }).observe(hero);
$('.ul5').classList.add('on5');

/* interview practice: pick a round and Riya changes with it. She moves for a few seconds, then stands and breathes */
const rounds = document.querySelector('.kis'), picks = [...rounds.querySelectorAll('button')], asks = rounds.querySelectorAll('.kiq'), place = rounds.querySelector('.kiy'), MOOD = ['wave', 'laptop', 'talk', 'pointright']; let guide, rest;
const greet = n => { clearTimeout(rest); guide?.set(MOOD[n]); if (n !== 1) rest = setTimeout(() => guide?.set('idle'), 5200) };
picks.forEach((b, n) => b.addEventListener('click', () => { if (rounds.dataset.r == n) return; rounds.dataset.r = n; rounds.classList.add('kon'); picks.forEach((x, i) => { x.ariaPressed = i === n; asks[i].classList.toggle('on', i === n) }); greet(n) }));
new IntersectionObserver(async ([e], o) => { if (!e.isIntersecting) return; o.disconnect();
  const photo = place.firstElementChild, cv = document.createElement('canvas');
  try {
    place.append(cv); cv.style.visibility = 'hidden';
    const r = Riya(cv, { files: f => `img/voice/riya/${f}.webp`, start: 'wave', all: false, fps: innerWidth > 900 ? 60 : 30 });
    if (!r.still) { place.lastElementChild.remove(); return }   // no 3D on this phone: her picture stays
    r.cam = (w, h) => { const s = Math.min(h / 1390, w / 1240); return [s, w / 2 - 75 * s, innerWidth > 900 ? 28 : 12] }; r.fit();
    await r.ready; cv.style.visibility = ''; photo.remove(); guide = r; if (rounds.classList.contains('kon')) greet(+rounds.dataset.r);
    new IntersectionObserver(([e]) => cv.style.display = e.isIntersecting ? '' : 'none', { rootMargin: '200px 0px' }).observe(place);
    ['laptop', 'talk', 'pointright', 'idle'].forEach(m => r.load(m).catch(() => {}));
  } catch { cv.remove() }
}, { rootMargin: '500px 0px' }).observe(place);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); rounds.classList.add('kon'); greet(+rounds.dataset.r) } }, { threshold: innerWidth > 900 ? .5 : .3 }).observe(rounds);

/* everything in one place: each card plays once when you reach it, then it is yours to tap. The page already holds the finished picture */
const grid = document.querySelector('.kgb'), G = s => grid.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = (ms, f) => setTimeout(f, still ? 0 : ms), press = (all, b) => all.forEach(x => x.ariaPressed = x === b);
const enter = (e, d = 0, y = 12) => still || e.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: 450, delay: d, easing: 'cubic-bezier(.22,.8,.3,1)', fill: 'backwards' }), swap = (e, t) => { e.textContent = t; enter(e) };

const sheet = G('.kg1'), mend = G('.kgn');
const draft = old => { mend.textContent = old ? 'Fix it for me' : 'See the first draft'; still || G('.kgp s').animate([{ transform: 'translateY(-70px)' }, { transform: 'translateY(300px)' }], { duration: 1300, easing: 'ease-in-out' }); wait(450, () => sheet.classList.toggle('kold', old)) };
mend.addEventListener('click', () => draft(!sheet.classList.contains('kold')));

const TALK = [['Why should we pick you?', 'I learn fast, and I finish what I start.', 'Good start. Now add one example.'], ['Tell me about a mistake you fixed.', 'A bill had the wrong total. I checked it and called the customer.', 'Clear story. End with what you learned.'], ['Where do you see yourself in two years?', 'Handling the accounts of a small team.', 'Nice and clear. Say how you’ll get there.']];
const ask = G('.kgq span'), ans = G('.kgm span'), tip = G('.kgy'), chat = G('.kgt'); let turn = 0, t1, t2;
const say = n => { clearTimeout(t1); clearTimeout(t2); const [q, a, h] = TALK[n]; swap(ask, q); ans.innerHTML = '<i></i><i></i><i></i>'; tip.style.visibility = 'hidden'; G('.kg2').classList.add('kspeak');
  t1 = wait(1700, () => { swap(ans, a); G('.kg2').classList.remove('kspeak'); t2 = wait(900, () => { tip.lastElementChild.textContent = h; tip.style.visibility = ''; enter(tip) }) }) };
G('.kgv button').addEventListener('click', () => { chat.setAttribute('aria-live', 'polite'); say(turn = (turn + 1) % TALK.length) });

const WORDS = [['I did billing in a shop.', 'B.Com graduate who enjoys numbers, with two years of billing and GST work in a busy shop.'], ['I want to work with you.', 'I’m applying for the Accounts Assistant role. I know Tally and GST, and I’m ready to learn your way of working.'], ['Looking for a job.', 'B.Com graduate, good with Tally, GST and Excel. Open to accounts roles in Pune.']];
const write = n => { swap(G('.kgd'), WORDS[n][0]); const box = G('.kgx'); box.textContent = ''; enter(box, 250); WORDS[n][1].split(' ').forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; box.append(s, ' '); still || s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 550 + i * 65, fill: 'backwards' }) }) };
const kinds = grid.querySelectorAll('.kg3 button'); kinds.forEach((b, n) => b.addEventListener('click', () => { press(kinds, b); G('.kgx').setAttribute('aria-live', 'polite'); write(n) }));

const RULES = ['With a photo and exact dates', 'No photo, two pages at most', 'With your nationality and visa'], lands = grid.querySelectorAll('.kg4 button');
let land; const trail = G('.kga>svg'), jet = { duration: 1600, easing: 'cubic-bezier(.2,.35,.35,1)', fill: 'backwards' };
const fly = (n, off = 420) => { clearTimeout(land); land = wait(off + 480, () => { G('.kga').dataset.c = n; swap(G('.kg4 .kgs>small'), RULES[n]) }); if (still) return;   // off = the time it needs to take off again
  const plane = G('.kge'), come = { ...jet, delay: off }; plane.getAnimations().forEach(a => a.cancel());
  plane.animate([{ offsetDistance: '0px', transform: 'scale(.8)' }, { transform: 'scale(1.15)', offset: .5 }, { offsetDistance: '429px', transform: 'none' }], come); if (off) plane.animate([{ offsetDistance: '429px', transform: 'none' }, { offsetDistance: '100%', transform: 'scale(.8)' }], { duration: off, easing: 'ease-in' });
  trail.querySelector('mask path').animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], come); trail.animate([{ opacity: .8 }, { opacity: .8, offset: .6 }, { opacity: 0 }], { duration: 2300, delay: off }) };
lands.forEach((b, n) => b.addEventListener('click', () => { press(lands, b); fly(n) }));

const rowsJ = [...grid.querySelectorAll('.kgj button')], tell = G('.kg5 .kgs>small');
const apply = b => { b.ariaPressed = b.ariaPressed !== 'true'; swap(tell, rowsJ.some(x => x.ariaPressed === 'true') ? 'Done in one tap, with the resume you have.' : 'Examples. Tap one to see how it works.') };
rowsJ.forEach(b => b.addEventListener('click', () => apply(b)));

if (!still) { grid.classList.add('js'); sheet.classList.add('kold'); mend.textContent = 'Fix it for me' }
const PLAY = [() => setTimeout(() => sheet.classList.contains('kold') && draft(false), 700), () => say(0), () => write(0), () => fly(0, 0), () => { rowsJ.forEach((b, i) => enter(b, i * 120, 18)); setTimeout(() => rowsJ.some(x => x.ariaPressed === 'true') || apply(rowsJ[0]), 1500) }];
const reach = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; reach.unobserve(e.target); e.target.classList.add('kplay'); still || PLAY[[...grid.children].indexOf(e.target)]() }), { threshold: .45 }); [...grid.children].forEach(c => reach.observe(c));

/* what a result opens. Laptops: the scenes move into the panel that stays, and the band in the middle of the screen is the current one. Phones: each scene sits under its own words. Every scene plays once */
const steps = document.querySelector('.kds'), items = [...steps.querySelectorAll('.kdi')], scenes = items.map(i => i.lastElementChild), panel = steps.querySelector('.kdp'), roomy = matchMedia('(min-width:901px)');
const settle = () => scenes.forEach((s, n) => (roomy.matches ? panel : items[n]).append(s));
settle(); roomy.addEventListener('change', settle); steps.classList.add('js');
const seenBand = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting || !roomy.matches) return; const n = items.indexOf(e.target); items.forEach((x, i) => { x.classList.toggle('on', i === n); scenes[i].classList.toggle('on', i === n) }); if (near) scenes[n].classList.add('kplay') }), { rootMargin: '-54% 0px -45% 0px' });
let near = false; items.forEach(i => seenBand.observe(i));
new IntersectionObserver(([e], o) => { if (e.isIntersecting && roomy.matches) { near = true; o.disconnect(); scenes.find(s => s.classList.contains('on')).classList.add('kplay') } }, { threshold: .5 }).observe(panel);
const play1 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !roomy.matches) { e.target.classList.add('kplay'); play1.unobserve(e.target) } }), { threshold: .5 }); scenes.forEach(s => play1.observe(s));
