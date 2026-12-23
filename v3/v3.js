{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const ic = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .7 });
if (still) gsap.globalTimeline.timeScale(1000);
const swap = (el, t) => { el.textContent = t; gsap.fromTo(el, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .45, overwrite: true, clearProps: 'transform' }) };
const seen = (el, on, off = () => {}) => new IntersectionObserver(e => e.at(-1).isIntersecting ? on() : off(), { threshold: .3 }).observe(el);

/* ---------- learn, prove, earn: one photo opens at a time and Riya hops along with it ---------- */
const pns = $$('.pn'), guide = $('#guide'), SAYS = ['Pick a skill you like.', 'Now let’s see if you’re ready.', 'You’re ready. Go get it!'];
const seat = i => { const box = $('.pns'), g = parseFloat(getComputedStyle(box).columnGap), w = (box.clientWidth - 2 * g) / 5.8; return i * (w + g) + (i ? 0 : w * .5) }; // 5.8 = the open photo (3.8) + two closed ones
let on3 = 0, tour;
function show(i) { on3 = i; pns.forEach((p, n) => p.setAttribute('aria-pressed', n === i));
  const room = $('.pns').clientWidth - seat(i) - guide.firstChild.offsetWidth - 10; $('#says').style.maxWidth = Math.min(210, room) + 'px';
  gsap.to(guide, { x: seat(i), duration: .8, ease: 'power2.inOut', overwrite: 'auto' }); if (!still) gsap.fromTo(guide.firstChild, { y: 0 }, { keyframes: [{ y: -34, duration: .4, ease: 'power2.out' }, { y: 0, duration: .4, ease: 'bounce.out' }], overwrite: true });
  swap($('#says'), SAYS[i]) }
const stopTour = () => { clearInterval(tour); tour = 0 };
pns.forEach((p, i) => p.addEventListener('click', () => { stopTour(); show(i) }));
gsap.set(guide, { x: seat(0) }); addEventListener('resize', () => gsap.set(guide, { x: seat(on3) }));
/* one tour through the steps, then it rests; hovering or tabbing in stops it */
if (!still) { let n = 0; tour = setInterval(() => { show(++n % 3); if (n === 3) stopTour() }, 4200); $('.pns').addEventListener('pointerenter', stopTour); $('.pns').addEventListener('focusin', stopTour) }

/* ---------- try a lesson: modules come from the real Banking course ---------- */
const row = (a, b = '') => `<li>${ic('check')}${a}${b && `<small>${b}</small>`}</li>`;
const LESSON = [
  ['What a bank does all day', `<ul class="g4">${row('Deposits') + row('Payments') + row('Accounts') + row('Loans')}</ul>`],
  ['Opening an account: three KYC checks', `<ul>${row('ID proof', 'Who are they?') + row('Address proof', 'Where do they live?') + row('Photo', 'Is it really them?')}</ul>`, 'What does KYC stand for?', ['Know Your Customer', 'Keep Your Cash', 'Key Yearly Cost'], 'Think about who the bank is checking.'],
  ['Listen first, then suggest', '<ul class="say"><li>I need money for my shop.</li><li>Tell me about your shop first.</li></ul>', 'A customer asks for a loan. What comes first?', ['Ask what they need', 'Offer the biggest loan', 'Ask them to come back'], 'Look at the chat again. What did the banker do?'],
  ['How a branch helps a small shop', `<ul>${row('Current account', 'Daily sales') + row('Business loan', 'Buy more stock') + row('Trade payments', 'Pay suppliers')}</ul>`, 'A shop wants to buy more stock. What can help?', ['A business loan', 'A new passbook', 'A locker'], 'They need money now and can pay it back later.'],
  ['Four ways to send money', `<ul class="g4">${row('UPI') + row('IMPS') + row('NEFT') + row('RTGS')}</ul>`, 'Which one do you use when you scan a QR code?', ['UPI', 'NEFT', 'RTGS'], 'It’s the one on your phone.'],
];
const banking = COURSES.find(c => c.id === 'banking'), done = new Set([0]);
console.assert(LESSON.length === banking.learn.length, 'one lesson per module');
let cur = 1;
$('#mods').innerHTML = banking.learn.map((m, i) => `<li><button data-i="${i}"><i></i>${m[0]}</button></li>`).join('');
const vid = $('#player video'), clock = s => `0:${String(Math.floor(s)).padStart(2, '0')}`;
const play = gsap.fromTo('#seek', { width: '0%' }, { width: '100%', duration: 24, ease: 'none', paused: true, onUpdate() { $('#time').textContent = clock(this.time()) } });
let playing = !still;
const run = v => { v ? (play.resume(), vid.play().catch(() => {})) : (play.pause(), vid.pause()) };
const marks = () => { $$('#mods button').forEach((b, i) => { b.classList.toggle('ok', done.has(i)); i === cur ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.firstChild.innerHTML = done.has(i) ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Done"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : i + 1 });
  gsap.to('#cbar', { width: done.size * 20 + '%' }); $('#cpct').textContent = done.size * 20 + '% done' };
function lesson(i) { cur = i; const [t, body, q, a, hint] = LESSON[i]; marks();
  $('#slide').innerHTML = `<h3>${t}</h3>${body}`; gsap.from('#slide h3, #slide li', { y: 18, opacity: 0, stagger: .12, duration: .6, clearProps: 'all' });
  $('#ask').textContent = q || 'You’ve finished this lesson.'; $('#ans').innerHTML = a ? a.map((x, n) => [x, n]).sort((x, y) => (x[1] * 2 + i) % 3 - (y[1] * 2 + i) % 3).map(([x, n]) => `<button data-n="${n}">${x}</button>`).join('') : '<button data-next>Go to the next lesson</button>';
  $('#fb').textContent = q ? 'Try it. This is what a lesson feels like.' : 'Pick any lesson from the list.'; play.time(0); if (playing) run(true) }
$('#mods').addEventListener('click', e => { const b = e.target.closest('button'); if (b) lesson(+b.dataset.i) });
$('#ans').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  if ('next' in b.dataset) return lesson((cur + 1) % 5);
  if (b.dataset.n !== '0') { b.className = 'n'; gsap.fromTo(b, { x: -5 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' }); return swap($('#fb'), 'Close. ' + LESSON[cur][4]) }
  $$('#ans button').forEach(x => x.disabled = true); b.className = 'y'; done.add(cur); marks();
  gsap.fromTo(`#mods li:nth-child(${cur + 1}) i`, { scale: .4 }, { scale: 1, ease: 'back.out(2.500)', clearProps: 'transform' });
  const at = cur, all = done.size === 5;
  swap($('#fb'), all ? 'That’s the whole course. The real one goes much deeper.' : 'That’s it! Lesson done. Here comes the next one.');
  if (!all) setTimeout(() => { if (cur === at) lesson([1, 2, 3, 4].map(n => (at + n) % 5).find(n => !done.has(n))) }, 1900) });
$('#pp').addEventListener('click', () => { playing = !playing; run(playing); $('#pp').setAttribute('aria-label', playing ? 'Pause lesson' : 'Play lesson'); $('#pp use').setAttribute('href', playing ? '#i-pause' : '#i-play') });
if (still) { $('#pp use').setAttribute('href', '#i-play'); $('#pp').setAttribute('aria-label', 'Play lesson') }
lesson(1); seen($('#player'), () => playing && run(true), () => run(false));

/* ---------- tools ---------- */
const tabs = $$('.side [role=tab]'), panes = $$('.pane'), iv = $('#iv');
const enter = [
  () => gsap.from('.page, .todo li', { y: 20, opacity: 0, stagger: .08, clearProps: 'all' }),
  () => { if (!still) iv.play().catch(() => {}) },
  () => gsap.from('.jobs li', { y: 20, opacity: 0, stagger: .1, clearProps: 'all' })];
function tab(i, focus) { tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; panes[n].hidden = n !== i }); iv.pause(); enter[i]();
  if (focus) tabs[i].focus(); const s = $('.side'); s.scrollTo({ left: tabs[i].offsetLeft - s.offsetLeft - 16, behavior: 'smooth' }) }
tabs.forEach((t, i) => { t.addEventListener('click', () => tab(i)); t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); tab((i + d + 3) % 3, true) } }) });
$('[data-go]').addEventListener('click', () => $('#speak').scrollIntoView({ block: 'center' }));
const TALK = [['Tell me about your hometown.', 'I’m from Nashik. It’s famous for its grapes.'], ['What do you do on Sundays?', 'I play cricket with my friends.'], ['What job do you want?', 'I want to work in a bank.']];
$('.wave').innerHTML = Array.from({ length: 44 }, (_, i) => `<i style="height:${30 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%"></i>`).join('');
const wave = gsap.fromTo('.wave i', { scaleY: .25 }, { scaleY: 1, duration: .45, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: .05, paused: true });
let ti = 0, tt;
$('#mic').addEventListener('click', () => { ti = (ti + 1) % 3; clearTimeout(tt); swap($('#rq'), TALK[ti][0]); $('#ra').textContent = '…'; if (!still) wave.play(); tt = setTimeout(() => { swap($('#ra'), TALK[ti][1]); wave.pause() }, 1500) });
const score = { v: 52 };
$('#fix').addEventListener('click', e => { e.currentTarget.disabled = true; $('#fix').textContent = 'Fixing…';
  gsap.timeline({ onComplete: () => { $('#fix').textContent = 'All done' } }).to('.page .new', { opacity: 1, stagger: .35 })
    .to(score, { v: 98, duration: 1.500, onUpdate: () => $('#score').textContent = Math.round(score.v) + '% ready' }, 0);
  $$('#todo li').forEach((l, i) => setTimeout(() => l.classList.add('ok'), still ? 0 : 300 + i * 450)) });
$('#jobs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.disabled = true; swap(b, 'Applied') } });

/* ---------- catalogue ---------- */
const F = { topic: '', deg: '', free: false, q: '' }; let all = false;
const START = ['banking', 'java', 'customer', 'excel', 'aws', 'tally'];
const ok = (c, topic = F.topic) => (!topic || c.topic === topic) && (!F.deg || fits(c, F.deg)) && (!F.free || !c.fee) && F.q.toLowerCase().split(/\s+/).every(w => [c.name, c.line, TOPICS[c.topic], ...(c.jobs || []), ...c.learn.flat()].join(' ').toLowerCase().includes(w));
const rank = c => (START.indexOf(c.id) + 1) || 99;
$('#deg').innerHTML = '<option value="">Anything</option>' + Object.entries(DEGREES).map(([k, t]) => `<option value="${k}">${t}</option>`).join('');
$('#tops').innerHTML = [['', 'All topics'], ...Object.entries(TOPICS)].map(([k, t]) => `<button data-k="${k}">${t}<small></small></button>`).join('');
function draw(move = true) {
  const r = COURSES.filter(c => ok(c)).sort((a, b) => rank(a) - rank(b)), show = all ? r : r.slice(0, 6);
  $$('#tops button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.k === F.topic); b.lastChild.textContent = COURSES.filter(c => ok(c, b.dataset.k || '') && (b.dataset.k || true)).length });
  $('#tops small').textContent = COURSES.filter(c => (!F.deg || fits(c, F.deg)) && (!F.free || !c.fee)).length;
  $('#count').textContent = r.length + (r.length === 1 ? ' course for you' : ' courses for you');
  $('#grid').innerHTML = show.map(c => `<li><button data-id="${c.id}"><span class="art ${c.topic}">${scene(c.icon)}</span><span class="bd"><h3>${c.name}</h3><p>${c.line}</p><span class="mt"><span>${c.learn.length} lessons · ${c.hours} hours</span><b>${feeText(c)}</b></span></span></button></li>`).join('') || '<li class="none">Nothing matches yet. Try another word or clear a filter.</li>';
  $('#more').hidden = r.length <= 6; $('#more').textContent = all ? 'Show fewer' : `Show all ${r.length} courses`;
  if (move) gsap.from('#grid li', { y: 24, opacity: 0, stagger: .05, duration: .5, clearProps: 'all' });
  ScrollTrigger.refresh() }
$('#tops').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { F.topic = b.dataset.k; draw() } });
$('#deg').addEventListener('change', e => { F.deg = e.target.value; draw() });
$('#fr').addEventListener('change', e => { F.free = e.target.checked; draw() });
$('#q').addEventListener('input', e => { F.q = e.target.value.trim(); draw(false) });
$('#more').addEventListener('click', () => { all = !all; draw(); if (!all) $('#courses').scrollIntoView() });
$('#navfind').addEventListener('submit', e => { e.preventDefault(); $('#q').value = $('#nq').value; F.q = $('#nq').value.trim(); draw(); $('#courses').scrollIntoView() });
const sheet = $('#course');
$('#grid').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (!b) return; const c = COURSES.find(x => x.id === b.dataset.id);
  sheet.innerHTML = `<button class="x" aria-label="Close">${ic('plus')}</button><div class="art ${c.topic}">${scene(c.icon)}</div><div class="in2"><h2 id="cname">${c.name}</h2><p>${c.line}</p><div class="facts"><span><small>Time</small>${c.hours} hours</span><span><small>Fee</small>${feeText(c)}</span><span><small>Where</small>${c.online ? 'Online' : 'Academy'}</span></div><a class="btn big" href="../register/index.html">Register for free</a><h3>What you’ll learn</h3><ol class="syl">${c.learn.map(l => `<li><span><b>${l[0]}</b>${l[1]}</span></li>`).join('')}</ol>${c.who ? `<h3>Who can join</h3><ul class="whof">${c.who.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}</div>`;
  sheet.showModal(); sheet.scrollTop = 0; gsap.fromTo(sheet, { xPercent: 100 }, { xPercent: 0, duration: .5, clearProps: 'transform' }); gsap.from('.syl li', { x: 24, opacity: 0, stagger: .06, delay: .2, clearProps: 'all' }) });
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('.x, .btn')) sheet.close() });
draw(false);

/* ---------- scholarship check ---------- */
const CITIES = 'Agra,Aurangabad,Bangalore Urban,Bhopal,Bhubaneswar,Chandigarh,Chennai,Coimbatore,Cuttack,Gurgaon,Hubli,Howrah,Hyderabad,Indore,Jaipur,Jabalpur,Jodhpur,Kolhapur,Kolkata,Latur,Lucknow,Mumbai,Mysore,Nashik,New Delhi,Noida,Patna,Pune,Ranchi,Shimla,Thane,Udaipur,Ujjain,Vijayawada,Visakhapatnam'.split(','); // shortcut: 35 of the 95 centre cities, load the full list from the API when live
$('#city').insertAdjacentHTML('beforeend', CITIES.map(c => `<option>${c}</option>`).join('') + '<option>Other city</option>');
const verdict = (city, inc, goal) => { const near = CITIES.includes(city) ? `There’s a Career Academy in ${city}.` : 'We’ll find the Career Academy nearest to you.';
  return { low: ['Your course could be free', `A scholarship may pay for ${goal}. Bring your family income proof when you join. ${near}`],
    unsure: ['Your course may be free', `If your family earns under ₹8 lakh a year, a scholarship may pay for ${goal}. We’ll help you check. ${near}`],
    high: ['You can start free today', `Courses for ${goal} are paid, but the test and your first mock interview are free. ${near}`] }[inc] };
console.assert(verdict('Pune', 'low', 'x')[1].includes('Academy in Pune') && verdict('Other city', 'high', 'x')[1].includes('nearest'), 'verdict');
$('#ask3').addEventListener('change', () => { const d = [$('#city').value, $('[name=inc]:checked')?.value, $('[name=goal]:checked')?.value], n = d.filter(Boolean).length;
  $$('.res .dots li').forEach((l, i) => l.classList.toggle('on', i < n)); if (n < 3) return;
  const [t, b] = verdict(...d); $('#res').classList.add('show'); swap($('#resT'), t); swap($('#resB'), b) });

/* ---------- motion on scroll ---------- */
gsap.from('.intro > *', { y: 26, opacity: 0, stagger: .09, duration: .9, clearProps: 'all' });
gsap.from('.trio', { y: 50, opacity: 0, duration: 1, delay: .15, clearProps: 'all' });
const when = (t, start = 'top 82%') => ({ scrollTrigger: { trigger: t, start, once: true } });
$$('.head, .step, .speak, .germany .wrap > *, .free .two > *, .who .two > *, .end .wrap > div').forEach(el => gsap.from(el, { y: 34, opacity: 0, duration: .9, clearProps: 'all', ...when(el, 'top 88%') }));
gsap.from('.now > img', { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'power3.inOut', clearProps: 'all', ...when('.now') });
gsap.from('.duo .player', { y: 50, opacity: 0, duration: 1, clearProps: 'all', ...when('.duo') });
gsap.from('.report', { y: 50, opacity: 0, duration: 1, clearProps: 'all', scrollTrigger: { trigger: '.report', start: 'top 80%', once: true, onEnter() { gsap.fromTo('.bars li', { '--s': 0 }, { '--s': 1, duration: 1.1, stagger: .12, delay: .3 }); gsap.from('.grade b', { scale: .5, opacity: 0, delay: .3, ease: 'back.out(1.8)', transformOrigin: '0 100%' }) } } });
$$('.strip dd').forEach(el => { const end = +el.dataset.n, tail = el.textContent.replace(/^[\d.]+/, ''), o = { v: 0 }; gsap.to(o, { v: end, duration: 1.400, ease: 'power2.out', onUpdate: () => el.textContent = (end % 1 ? o.v.toFixed(1) : Math.round(o.v)) + tail, ...when('.strip', 'top 96%') }) });
gsap.from('.logos li', { opacity: 0, y: 14, stagger: .07, clearProps: 'all', ...when('.logos', 'top 92%') });
gsap.from('.app', { y: 60, opacity: 0, duration: 1, clearProps: 'all', scrollTrigger: { trigger: '.app', start: 'top 85%', once: true, onEnter: () => enter[0]() } });
$$('.paths article').forEach(a => { const li = a.querySelectorAll('li'); gsap.timeline(when(a, 'top 80%')).from(li, { opacity: .25, stagger: .28, duration: .4 }).fromTo(li, { '--on': 0 }, { '--on': 1, stagger: .28, duration: .45, ease: 'none' }, .15) });
$$('.log button').forEach((b, i, all) => b.addEventListener('click', () => { all.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.st-figs figure').forEach((f, n) => f.hidden = n !== i); gsap.fromTo($$('.st-figs figure')[i], { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .5, overwrite: true, clearProps: 'all' }) }));
gsap.from('.log li', { x: -30, opacity: 0, stagger: .14, clearProps: 'all', ...when('.log') });
gsap.from('.end img', { yPercent: 60, duration: 1, ease: 'back.out(1.400)', clearProps: 'all', ...when('.end', 'top 60%') });
}
