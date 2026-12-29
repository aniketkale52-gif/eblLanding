{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hero = $('.hero'), deck = $('.deck'), tabs = $$('.tlist button'), panels = $$('.pan5');

/* each tab plays its scenes; the line round the tab takes as long as they do, and its end opens the next tab.
   css pauses the line on hover and keyboard focus, while the scenes play on for whoever is watching */
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const scenes = panels.map(p => [...p.querySelectorAll('.sc')]);
let at = 0, step = 0, clock;
const scene = n => {
  clearTimeout(clock); const all = scenes[at]; step = n;
  all.forEach((s, k) => { s.classList.toggle('now', k === n); s.classList.toggle('was', k < n) });
  if (calm || all.length < 2 || deck.matches('.wait')) return;
  // the last one waits a moment longer, so it never restarts just before the tab moves on
  clock = setTimeout(() => scene((n + 1) % all.length), +all[n].dataset.ms + (n === all.length - 1 ? 400 : 0));
};
const show = i => {
  at = (i + tabs.length) % tabs.length; hero.dataset.tone = at;
  deck.style.setProperty('--t', scenes[at].reduce((ms, s) => ms + +s.dataset.ms, 0) + 'ms');
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
  const row = $('.tlist'), t = tabs[at];   // on phones the tabs are one sliding line: bring the open one to the middle
  row.scrollTo({ left: t.offsetLeft - row.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  scenes.flat().forEach(s => s.classList.remove('now', 'was')); void deck.offsetWidth;
  scene(calm ? scenes[at].length - 1 : 0);
};
const stop = () => deck.classList.add('held');
deck.addEventListener('animationend', e => { if (e.animationName === 'edge') show(at + 1) });
new IntersectionObserver(([e]) => { deck.classList.toggle('wait', !e.isIntersecting); scene(step) }, { threshold: .1 }).observe(deck);
const asked = location.hash.match(/^#tb([0-3])$/);   // another page linked to a tab
show(asked ? +asked[1] : 0); if (asked) { stop(); deck.scrollIntoView() }

tabs.forEach((t, k) => t.addEventListener('click', () => { if (k !== at) show(k) }));
/* a finger can't hover, so touching the deck stops the timer */
deck.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') stop() });
$('.tlist').addEventListener('keydown', e => {
  const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); show(to); tabs[at].focus() }
});
/* links elsewhere on the page that open a tab */
document.addEventListener('click', e => { const a = e.target.closest('[data-tab],a[href^="#tb"]'); if (!a) return; e.preventDefault(); show(+(a.dataset.tab ?? a.hash.slice(3))); if (a.dataset.sc) scene(+a.dataset.sc); stop(); deck.scrollIntoView({ block: 'start' }) });
}

/* stories: silent snippets while on screen, the full clip with sound on click; without this script the links open YouTube */
{
const YT = 'https://www.youtube-nocookie.com', SNIP = 5, sto = document.querySelector('.sto5'), clips = [...sto.querySelectorAll('.clip5')];
const vid = sto.querySelector('.vid5'), box = vid.querySelector('div');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData;
const tell = (f, m) => f.contentWindow.postMessage(JSON.stringify(m), YT);
const stop = a => { a.classList.remove('on5'); a.querySelector('.fr5').replaceChildren() };
const snip = a => {
  const f = document.createElement('iframe'), { id, start } = a.dataset;
  f.src = `${YT}/embed/${id}?start=${start}&autoplay=1&mute=1&controls=0&disablekb=1&playsinline=1&rel=0&iv_load_policy=3&enablejsapi=1&origin=${location.origin}`;
  f.allow = 'autoplay'; f.tabIndex = -1; f.title = 'Silent preview'; f.onload = () => { const ask = setInterval(() => f.isConnected && !a.matches('.on5') ? tell(f, { event: 'listening' }) : clearInterval(ask), 400) };
  a.querySelector('.fr5').replaceChildren(f);
};
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.querySelector('iframe') || snip(e.target) : stop(e.target)), { threshold: .5 });
const watch = () => still || clips.forEach(a => seen.observe(a));
addEventListener('message', e => {
  if (e.origin !== YT) return;
  const a = clips.find(a => a.querySelector('iframe')?.contentWindow === e.source); if (!a) return;
  const i = JSON.parse(e.data).info, f = a.querySelector('iframe'), from = +a.dataset.start; if (!i) return;
  if (i.currentTime > from + .4) a.classList.add('on5');
  if (i.currentTime > from + SNIP) tell(f, { event: 'command', func: 'seekTo', args: [from, true] });
});
sto.addEventListener('click', e => {
  const a = e.target.closest('.clip5'); if (!a || !vid.showModal || e.ctrlKey || e.metaKey) return;
  e.preventDefault(); seen.disconnect(); clips.forEach(stop);
  const { id, start, end, who } = a.dataset; vid.querySelector('p').textContent = who;
  box.innerHTML = `<iframe src="${YT}/embed/${id}?start=${start}&end=${end}&autoplay=1&rel=0&playsinline=1" title="Video: ${who}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  vid.showModal();
});
vid.addEventListener('click', e => (e.target === vid || e.target.closest('button')) && vid.close());
vid.addEventListener('close', () => { box.innerHTML = ''; watch() });
watch();
}
/* where you learn: the card you point at, tab to or swipe to is in colour, all others are grey */
{
const sec = document.querySelector('.plc5'), row = sec.querySelector('ul'), cards = [...sec.querySelectorAll('a')];
const on = c => cards.forEach(a => a.classList.toggle('on', a === c));
sec.addEventListener('pointerover', e => e.pointerType === 'mouse' && on(e.target.closest('a')));
sec.addEventListener('pointerleave', e => e.pointerType === 'mouse' && on());
sec.addEventListener('focusin', e => on(e.target.closest('a')));
sec.addEventListener('focusout', () => row.scrollWidth > row.clientWidth || on());
const mid = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && row.scrollWidth > row.clientWidth && on(e.target)), { root: row, rootMargin: '0px -50% 0px -50%' });
row.querySelectorAll('a').forEach(a => mid.observe(a));
}
