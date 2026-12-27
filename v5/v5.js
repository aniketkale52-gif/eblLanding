{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hero = $('.hero'), deck = $('.deck'), tabs = $$('.tlist button'), panels = $$('.pan5'), hold = $('.hold');

/* nav: see-through over the hero, a solid bar at the top after a little scroll */
const stuck = () => $('#nav').classList.toggle('stuck', scrollY > 24);
addEventListener('scroll', stuck, { passive: true }); stuck();

/* dots follow the mouse; placed first and then shown, so they never slide in from the last spot */
const dots = $('.dots');
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); dots.style.setProperty('--x', e.clientX - b.left + 'px'); dots.style.setProperty('--y', e.clientY - b.top + 'px'); void dots.offsetWidth; dots.classList.add('on') });
  hero.addEventListener('pointerleave', () => dots.classList.remove('on'));
}

/* each tab plays its scenes; the line round the tab takes as long as they do, and its end opens the next tab.
   css pauses the line on hover and keyboard focus, while the scenes play on for whoever is watching */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const scenes = panels.map(p => [...p.querySelectorAll('.sc')]);
let at = 0, step = 0, clock;
const scene = n => {
  clearTimeout(clock); const all = scenes[at]; step = n;
  all.forEach((s, k) => { s.classList.toggle('now', k === n); s.classList.toggle('was', k < n) });
  if (calm || all.length < 2 || deck.matches('.wait,.still')) return;
  // the last one waits a moment longer, so it never restarts just before the tab moves on
  clock = setTimeout(() => scene((n + 1) % all.length), +all[n].dataset.ms + (n === all.length - 1 ? 400 : 0));
};
const show = i => {
  at = (i + tabs.length) % tabs.length; hero.dataset.tone = at;
  deck.style.setProperty('--t', scenes[at].reduce((ms, s) => ms + +s.dataset.ms, 0) + 'ms');
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
  scenes.flat().forEach(s => s.classList.remove('now', 'was')); void deck.offsetWidth;
  scene(calm ? scenes[at].length - 1 : 0);
};
const stop = on => { deck.classList.toggle('held', on); hold.setAttribute('aria-pressed', on) };
deck.addEventListener('animationend', e => { if (e.animationName === 'edge') show(at + 1) });
new IntersectionObserver(([e]) => { deck.classList.toggle('wait', !e.isIntersecting); scene(step) }, { threshold: .1 }).observe(deck);
hold.addEventListener('click', () => { const on = !deck.classList.contains('held'); stop(on); deck.classList.toggle('still', on); scene(step) });
show(0);

tabs.forEach((t, k) => t.addEventListener('click', () => { if (k !== at) show(k) }));
/* a finger can't hover, so touching the deck stops the timer */
deck.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !e.target.closest('.hold')) stop(true) });
$('.tlist').addEventListener('keydown', e => {
  const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); show(to); tabs[at].focus() }
});
/* links elsewhere on the page that open a tab */
$$('[data-tab]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); show(+a.dataset.tab); stop(true); deck.scrollIntoView({ block: 'start' }) }));
}
