// Courses page and course detail page in one file: courses.html shows the list, courses.html#java shows that course.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const icon = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .9 });
if (still) gsap.globalTimeline.timeScale(1000);
const rise = (els, o = {}) => gsap.fromTo(els, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .06, clearProps: 'transform', overwrite: true, ...o });
const bridge = '<svg class="br" viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-10 150 C 120 140 290 100 410 20"/><path pathLength="1" d="M-10 172 C 130 162 300 128 410 58"/></svg>';
const place = c => c.online ? 'Online, on your own time' : 'At an academy and online';
const card = c => `<li><a class="cc ${c.topic}" href="#${c.id}"><span class="art">${bridge}<span class="lg">${icon(c.icon)}</span><span class="tag">${TOPICS[c.topic]}</span></span>
  <h3>${c.name}</h3><p>${c.line}</p><span class="meta"><span>${icon('clock')}${c.hours} hours</span><b>${feeText(c)}</b></span></a></li>`;

/* ---------- list ---------- */
const f = { topic: '', deg: '', free: false, q: '' };
$('#topics').innerHTML = [['', 'All'], ...Object.entries(TOPICS)].map(([k, t]) => `<button class="c" data-k="${k}" aria-pressed="${!k}">${t}</button>`).join('');
$('#deg2').innerHTML = '<option value="">I studied…</option>' + Object.entries(DEGREES).map(([k, t]) => `<option value="${k}">${t}</option>`).join('');
const match = c => (!f.topic || c.topic === f.topic) && (!f.deg || fits(c, f.deg)) && (!f.free || !c.fee) &&
  f.q.toLowerCase().split(/\s+/).every(w => [c.name, c.line, TOPICS[c.topic], ...(c.jobs || []), ...c.learn.flat()].join(' ').toLowerCase().includes(w));
function draw(animate = true) {
  const r = COURSES.filter(match);
  $('#count').textContent = r.length + (r.length === 1 ? ' course' : ' courses');
  $('#grid').innerHTML = r.map(card).join(''); $('#none').hidden = r.length > 0;
  if (animate) rise('#grid li', { duration: .6, stagger: .04 });
}
const press = (all, b) => all.forEach(x => x.setAttribute('aria-pressed', x === b));
$('#topics').addEventListener('click', e => { const b = e.target.closest('.c'); if (!b) return; press($$('#topics .c'), b); f.topic = b.dataset.k; draw(); });
$('#deg2').addEventListener('change', e => { f.deg = e.target.value; draw(); });
$('#free').addEventListener('click', e => { f.free = !f.free; e.currentTarget.setAttribute('aria-pressed', f.free); draw(); });
$('#q').addEventListener('input', e => { f.q = e.target.value.trim(); draw(false); });
$('#clear').addEventListener('click', () => { Object.assign(f, { topic: '', deg: '', free: false, q: '' }); $('#q').value = ''; $('#deg2').value = ''; $('#free').setAttribute('aria-pressed', false); press($$('#topics .c'), $('#topics .c')); draw(); });

/* ---------- detail ---------- */
const reg = `<a class="btn btn-gold" href="#" data-reg>Register for free ${icon('arrow').replace('"im"', '"im arrow"')}</a>`;
function detail(c) {
  const near = [...COURSES.filter(x => x !== c && x.topic === c.topic), ...COURSES.filter(x => x.topic !== c.topic)].slice(0, 3);
  return `<section class="hv sub det ${c.topic}"><div class="lines" aria-hidden="true"></div><div class="wrap">
    <div><nav class="crumb" aria-label="Breadcrumb"><a href="#courses">${icon('arrow')}All courses</a></nav>
      <h1 tabindex="-1">${c.name}</h1><p class="lead">${c.line}</p>
      <div class="ctas">${reg}</div></div>
    <div class="big" aria-hidden="true">${bridge}<span class="lg">${icon(c.icon)}</span></div>
  </div></section>
  <section class="body"><div class="wrap split">
    <div class="main">
      <div class="blk"><h2>What you’ll learn</h2><ol class="learn">${c.learn.map(([t, d], i) => `<li><span class="n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>
      ${c.jobs ? `<div class="blk"><h2>Jobs this leads to</h2><ul class="jobs2">${c.jobs.map(j => `<li>${icon('case')}${j}</li>`).join('')}</ul></div>` : ''}
      <div class="blk"><h2>Who can join</h2><ul class="who">${(c.who || ['Anyone. No degree or marks needed.']).map(w => `<li>${icon('check')}${w}</li>`).join('')}</ul></div>
      ${c.docs && c.docs.length ? `<div class="blk"><h2>Keep these ready</h2><p class="sub2">Tap what you already have.</p><div class="docs">${c.docs.map(d => `<button class="doc" aria-pressed="false"><i>${icon('tick')}</i>${d}</button>`).join('')}</div><p class="ready" aria-live="polite"></p></div>` : ''}
    </div>
    <aside><div class="facts glow"><dl>
        <div><dt>Course fee</dt><dd class="fee">${feeText(c)}</dd></div>
        <div>${icon('clock')}<dt>Time</dt><dd>${c.hours} hours</dd></div>
        <div>${icon('pin')}<dt>Where</dt><dd>${place(c)}</dd></div>
        ${c.need ? `<div>${icon('file')}<dt>You need</dt><dd>${c.need}</dd></div>` : ''}
      </dl>${reg}${c.fee ? '<a class="btn btn-soft" href="index.html#free">Check your scholarship</a>' : ''}<p>Registering is free. You choose a course after you sign in.</p></div></aside>
  </div></section>
  <section class="more"><div class="wrap"><h2>You may also like</h2><ul class="grid">${near.map(card).join('')}</ul></div></section>`;
}
$('#detail').addEventListener('click', e => {
  const b = e.target.closest('.doc'); if (!b) return;
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  const n = $$('.doc[aria-pressed=true]').length, all = $$('.doc').length;
  $('.ready').textContent = n === all ? 'All set. You have everything.' : n ? `${n} of ${all} ready` : '';
});

/* ---------- which page ---------- */
let first = true, listY = 0, open = null;
function route() {
  const c = COURSES.find(x => x.id === location.hash.slice(1));
  if (!open && c) listY = scrollY;
  ScrollTrigger.getAll().forEach(t => t.kill());
  $('#list').hidden = !!c; $('#detail').hidden = !c;
  $('#detail').innerHTML = c ? detail(c) : '';
  document.title = (c ? c.name : 'Courses') + ' · EduBridge Learning';
  $('#mname').textContent = c ? c.name : 'Not sure which one?'; $('#mline').textContent = c ? `${c.hours} hours · ${feeText(c)}` : 'Register and we’ll help';
  scrollTo({ top: c ? 0 : open ? listY : scrollY, behavior: 'instant' });
  if (c) {
    if (!first) $('#detail h1').focus({ preventScroll: true });
    rise('.det .wrap>div:first-child>*', { stagger: .09 });
    gsap.fromTo('.big', { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' });
    gsap.fromTo('.big .br path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: .15, ease: 'power2.inOut' });
    gsap.from('.who .im', { scale: 0, duration: .42, stagger: .08, ease: 'back.out(2.2)', scrollTrigger: { trigger: '.who', start: 'top 97%', once: true } });
    rise('.facts', { delay: .25 }); rise('.blk', { delay: .3, stagger: .1 });
  }
  open = c || null; first = false; onScroll();
}
// Links with href="#" are placeholders until registration exists; keep them from leaving the open course.
document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });
function onScroll() { $('#nav').classList.toggle('scrolled', scrollY > 10); $('#mcta').classList.toggle('on', scrollY > innerHeight * .6 && $('.foot').getBoundingClientRect().top > innerHeight); }
addEventListener('scroll', onScroll, { passive: true });
draw(false); addEventListener('hashchange', route); route();
if (!open) {
  rise('.hv.sub .wrap>div:first-child>*', { stagger: .09 }); rise('#grid li', { delay: .3, stagger: .05 });
  gsap.fromTo('.orbit>*', { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, stagger: .08, ease: 'expo.out' });
  if (!still) $$('.orbit>i').forEach((el, i) => gsap.to(el, { y: -14, duration: 2.6 + i * .4, delay: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true }));
}
