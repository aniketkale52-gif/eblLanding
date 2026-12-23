{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, hero = $('.hero');
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .9 });

/* nav: flat at the top, glass pill after a little scroll */
const pill = () => $('#nav').classList.toggle('pill', scrollY > 24);
addEventListener('scroll', pill, { passive: true }); pill();

/* coloured dots follow the cursor and fade out around it */
const dots = $('.dots'), at = { x: innerWidth / 2, y: 300 }, set = () => { dots.style.setProperty('--x', at.x + 'px'); dots.style.setProperty('--y', at.y + 'px') };
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(), to = { x: e.clientX - b.left, y: e.clientY - b.top }; if (!dots.classList.contains('on')) Object.assign(at, to); dots.classList.add('on'); gsap.to(at, { ...to, duration: still ? 0 : .5, overwrite: true, onUpdate: set }) });
  hero.addEventListener('pointerleave', () => dots.classList.remove('on'));
}

/* students: the bubble shows only for the one you hover, tab to or tap */
const crew = $$('.st'), say = b => crew.forEach(x => x.classList.toggle('on', x === b));
crew.forEach(b => ['pointerenter', 'focus', 'click'].forEach(e => b.addEventListener(e, () => say(b))));
$('.crew').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') say(null) });
$('.crew').addEventListener('focusout', () => say(null));
document.addEventListener('pointerdown', e => { if (!e.target.closest('.st')) say(null) });

/* what we do: tabs, and a small demo that plays in the open card while it is on screen */
{
  const tabs = $$('.tabs button'), panels = $$('.hp'), bar = $('.tabs'), demos = $$('.demo'), CAPS = demos.map(d => d.dataset.cap.split('|')); // one caption per step, see .s1 to .s5 in the css
  let at = 0, step = 0, timer, seen = false;
  const last = () => CAPS[at].length - 1;
  const paint = () => {
    const d = demos[at], cap = d.lastElementChild, text = CAPS[at][step];
    for (let k = 1; k <= 5; k++) d.classList.toggle('s' + k, step >= k);
    if (cap.textContent !== text) cap.replaceChildren(Object.assign(document.createElement('span'), { textContent: text }));
  };
  const play = () => { clearTimeout(timer); if (seen && !still) timer = setTimeout(() => { step = step < last() ? step + 1 : 0; paint(); play() }, step === last() ? 3400 : 1900) };
  const show = (i, focus) => {
    at = (i + tabs.length) % tabs.length; step = still ? last() : 0;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
    bar.style.setProperty('--at', at); bar.style.setProperty('--c', getComputedStyle(panels[at]).getPropertyValue('--c'));
    if (focus) tabs[at].focus();
    paint(); play();
  };
  tabs.forEach((t, k) => t.addEventListener('click', () => k !== at && show(k)));
  bar.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(at + d, true) } });
  $$('.ar').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.d)));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, { threshold: .3 }).observe($('.box'));
  show(0);
}

/* courses: facts and the small work pictures come from shared/courses.js */
{
  // [course id, student photo, work picture]
  const SETS = { biz: [['banking', 5, 'ledger'], ['tally', 2, 'sheet'], ['customer', 6, 'talk'], ['supply', 3, 'check'], ['research', 4, 'chart'], ['crime', 7, 'check']], tech: [['java', 1, 'code'], ['testing', 4, 'check'], ['desk', 2, 'talk'], ['automation', 6, 'chart'], ['aws', 7, 'code'], ['genai', 3, 'check']], free: [['excel', 3, 'sheet'], ['interview', 6, 'check'], ['marketing', 1, 'chart'], ['cis', 2, 'talk'], ['cyber', 5, 'check'], ['powerpoint', 4, 'chart']] };
  console.assert(new Set(Object.values(SETS).flat().map(s => s[0])).size === COURSES.length, 'every course is shown once');
  const cards = $('#cards'), picks = $$('.pick button');
  const card = ([id, who, work]) => { const c = COURSES.find(x => x.id === id); return `<li><a href="../register/index.html"><span class="pic"><img src="img/s${who}.webp" alt="" width="430" height="711" loading="lazy">${scene(work)}</span><h3>${c.name}</h3><p>${c.line}</p><span class="facts"><span>${c.hours} hours</span><span>${feeText(c)}</span><b>Register<svg class="im" aria-hidden="true"><use href="#i-arrow"/></svg></b></span></a></li>` };
  const fill = g => { cards.innerHTML = SETS[g].map(card).join(''); cards.scrollLeft = 0 };
  const rise = () => still || gsap.from('.cards li', { y: 28, opacity: 0, duration: .6, stagger: .06, clearProps: 'all' });
  picks.forEach(b => b.addEventListener('click', () => { picks.forEach(x => x.setAttribute('aria-pressed', x === b)); fill(b.dataset.g); rise() }));
  fill('biz');
  if (!still) ScrollTrigger.create({ trigger: cards, start: 'top 85%', once: true, onEnter: rise });
}

/* entrance */
if (!still) {
  gsap.from('.msg > *', { y: 28, opacity: 0, stagger: .1, clearProps: 'all' });
  gsap.fromTo('.flow', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.8, ease: 'power2.inOut', clearProps: 'clipPath' });
  gsap.from('.ring', { scale: .9, opacity: 0, duration: 1.6, clearProps: 'all' });
  gsap.from('.crew li', { yPercent: 60, opacity: 0, stagger: { each: .07, from: 'center' }, delay: .35, duration: 1, clearProps: 'all' });
  gsap.from('.trust h2, .belt, .nums', { y: 40, opacity: 0, stagger: .12, clearProps: 'all', scrollTrigger: { trigger: '.trust', start: 'top 78%', once: true } });
  gsap.from('.how h2, .lead, .ctl, .box', { y: 40, opacity: 0, stagger: .1, clearProps: 'all', scrollTrigger: { trigger: '.how', start: 'top 72%', once: true } });
  $$('.nums dd').forEach(d => { const end = +d.dataset.n, unit = d.textContent.replace(/[\d.]+/, ''), n = { v: 0 }, dec = end % 1 ? 1 : 0;
    gsap.to(n, { v: end, duration: 1.6, scrollTrigger: { trigger: '.nums', start: 'top 88%', once: true }, onUpdate: () => d.textContent = n.v.toFixed(dec) + unit }) });
}
}
