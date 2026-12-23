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
