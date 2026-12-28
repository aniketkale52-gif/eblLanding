/* what every V5 page shares */
{
const $ = s => document.querySelector(s), hero = $('.hero');

/* nav: see-through over the hero, a solid bar at the top after a little scroll */
const stuck = () => $('#nav').classList.toggle('stuck', scrollY > 24);
addEventListener('scroll', stuck, { passive: true }); stuck();

/* dots follow the mouse; placed first and then shown, so they never slide in from the last spot */
const dots = $('.dots');
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); dots.style.setProperty('--x', e.clientX - b.left + 'px'); dots.style.setProperty('--y', e.clientY - b.top + 'px'); void dots.offsetWidth; dots.classList.add('on') });
  hero.addEventListener('pointerleave', () => dots.classList.remove('on'));
}

/* the icons in front of the headings and the question bubbles only move while on screen */
const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on5', e.isIntersecting)), { threshold: .6 });
for (const i of document.querySelectorAll('.hi, .qa5')) seen.observe(i);

/* photo walls and strips only move while on screen */
for (const wall of document.querySelectorAll('.nur5, .wal5, .snap5')) new IntersectionObserver(([e]) => { wall.classList.toggle('on5', e.isIntersecting); if (e.isIntersecting) for (const i of wall.querySelectorAll('img')) if (i.offsetParent) i.loading = 'eager' }).observe(wall);
}
