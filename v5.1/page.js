/* what every V5 page shares */
{
const $ = s => document.querySelector(s), hero = $('.hero');

/* nav: see-through over the hero, a solid bar at the top after a little scroll */
const stuck = () => $('#nav').classList.toggle('stuck', scrollY > 24);
addEventListener('scroll', stuck, { passive: true }); stuck();

/* dots follow the mouse; placed first and then shown, so they never slide in from the last spot */
const dots = $('.dots');
if (dots && matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); dots.style.setProperty('--x', e.clientX - b.left + 'px'); dots.style.setProperty('--y', e.clientY - b.top + 'px'); void dots.offsetWidth; dots.classList.add('on') });
  hero.addEventListener('pointerleave', () => dots.classList.remove('on'));
}

/* the heading icons and underlines only move while on screen */
const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on5', e.isIntersecting)), { threshold: .6 });
for (const i of document.querySelectorAll('.hi, .ul5')) seen.observe(i);

/* numbers count up once, when they come on screen. To change one, edit it in the page: the count follows */
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) for (const dd of document.querySelectorAll('.num5 dd')) {
  const end = dd.textContent, m = end.match(/^([\d,.]+)( lakh| crore)?[+%]?$/);
  if (!m) continue; // "1 in 2" stays still
  const n = +m[1].replaceAll(',', ''), digits = m[2] && n < 10 ? 1 : 0; // 0.1 lakh steps, or 3 lakh would be only three jumps
  const show = p => dd.textContent = p < 1 ? (n * p).toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits }) + end.slice(m[1].length) : end;
  show(0);
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const from = performance.now();
    requestAnimationFrame(function step(now) { const t = Math.min(1, Math.max(0, now - from) / 1800); show(1 - (1 - t) ** 3); if (t < 1) requestAnimationFrame(step) });
  }, { threshold: 1 }).observe(dd);
}

/* photo walls and strips only move while on screen */
for (const wall of document.querySelectorAll('.nur5, .wal5, .snap5')) new IntersectionObserver(([e]) => { wall.classList.toggle('on5', e.isIntersecting); if (e.isIntersecting) for (const i of wall.querySelectorAll('img')) if (i.offsetParent) i.loading = 'eager' }).observe(wall);
}
