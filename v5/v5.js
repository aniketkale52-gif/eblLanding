{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hero = $('.hero'), deck = $('.deck'), tabs = $$('.tlist button'), panels = $$('.pan5'), hold = $('.hold');

/* nav: flat at the top, glass pill after a little scroll (same as V4) */
const pill = () => $('#nav').classList.toggle('pill', scrollY > 24);
addEventListener('scroll', pill, { passive: true }); pill();

/* the tab's own fill is the timer: css pauses it on hover and keyboard focus, and its end opens the next tab */
let at = 0;
const show = i => {
  at = (i + tabs.length) % tabs.length; hero.dataset.tone = at;
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
};
const stop = on => { deck.classList.toggle('held', on); hold.setAttribute('aria-pressed', on) };
deck.addEventListener('animationend', e => { if (e.animationName === 'fill') show(at + 1) });
new IntersectionObserver(([e]) => deck.classList.toggle('wait', !e.isIntersecting), { threshold: .1 }).observe(deck);
hold.addEventListener('click', () => stop(!deck.classList.contains('held')));

tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));
/* a finger can't hover, so touching the deck stops the timer */
deck.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !e.target.closest('.hold')) stop(true) });
$('.tlist').addEventListener('keydown', e => {
  const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); show(to); tabs[at].focus() }
});
/* links elsewhere on the page that open a tab */
$$('[data-tab]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); show(+a.dataset.tab); stop(true); deck.scrollIntoView({ block: 'start' }) }));
}
