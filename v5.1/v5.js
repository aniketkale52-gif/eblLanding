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

/* the learner's story: each question has a tall track with one still screen. How far you scrolled in it (0 to 1) places the question, the card and the ending; Riya's answer plays by itself once the question has moved up.
   The page scrolls as always; only these pieces ease after it, so a mouse wheel doesn't make them jump */
{
const sec = document.querySelector('.sty5'), root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)');
const beats = [...sec.querySelectorAll('.beat7')].map(el => { const $ = s => el.querySelector(s); return { el, p: 0, fin: el.matches('.fin7'), col: $('.col7'), ask: $('.ask7'), riya: $('.riy7'), card: $('.crd7'), rym: $('.rym7'), say: $('.say7'), scs: [...el.querySelectorAll('.sc')] } });
const part = (p, a, b) => { const x = Math.min(1, Math.max(0, (p - a) / (b - a))); return x * x * (3 - 2 * x) };
/* a card loops through its scenes for as long as you can see it, like the tabs on the first screen; -1 stops it */
const play = (b, n) => {
  clearTimeout(b.clock); b.at = n; b.scs.forEach((s, k) => { s.classList.toggle('now', k === n); s.classList.toggle('was', k < n) });
  if (n >= 0 && !calm.matches) b.clock = setTimeout(() => play(b, (n + 1) % b.scs.length), +b.scs[n].dataset.ms);
};
let vh = 0, small = .5, raf = 0, last = 0;
const put = b => {
  const { p } = b;
  if (b.fin) {
    b.say.style.transform = `translateY(${b.mid * (1 - part(p, .1, .5))}px)`; b.rym.style.transform = `translateY(${vh * (1 - part(p, .14, .66))}px)`; b.col.style.transform = `translateY(${b.top - b.over * part(p, .68, 1)}px)`; return;
  }
  const q = part(p, .06, .34), c = part(p, .42, .76);
  b.col.style.transform = `translateY(${b.top - b.over * part(p, .78, 1)}px)`;
  b.ask.style.transform = `translate(${b.left * (1 - q)}px,${b.mid * (1 - q)}px) scale(${1 - (1 - small) * q})`;
  b.riya.classList.toggle('in', q > .97); b.card.style.transform = `translateY(${vh * (1 - c)}px)`;
};
const goal = b => { const r = b.el.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - vh))) };
const here = () => sec.classList.toggle('here', beats[0].el.getBoundingClientRect().top < vh * .55 && beats.at(-1).el.getBoundingClientRect().bottom > vh * .6);
const tick = now => {
  const k = 1 - Math.exp(-Math.min(.05, (now - last) / 1000) * 11); last = now; raf = 0; let busy = false;
  for (const b of beats) { const g = goal(b); if (b.p === g) continue; b.p = Math.abs(g - b.p) < .0008 ? g : b.p + (g - b.p) * k; put(b); busy = true }
  if (busy) raf = requestAnimationFrame(tick);
};
const wake = () => { if (!sec.matches('.live')) return; here(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } };
const measure = () => {
  const on = !calm.matches; sec.classList.toggle('live', on); if (!on) { sec.classList.remove('here'); beats.forEach(b => { [b.el, b.col, b.ask, b.riya, b.card, b.rym, b.say].forEach(e => e?.removeAttribute('style')); play(b, b.scs.length - 1) }); return }
  vh = beats[0].el.firstElementChild.clientHeight; small = (innerWidth > 760 ? 20 : 16.5) / parseFloat(getComputedStyle(beats[0].ask.querySelector('h3')).fontSize);
  for (const b of beats) {
    if (b.ask) b.ask.style.setProperty('--mb', -(1 - small) * b.ask.offsetHeight + 'px');
    const h = b.col.offsetHeight, edge = 20;
    b.over = Math.max(0, h + 2 * edge - vh); b.top = b.over ? edge : (vh - h) / 2;       // taller than the screen: the last bit of scroll moves it up
    b.mid = (vh - (b.ask || b.say).offsetHeight) / 2 - b.top; if (b.ask) b.left = (b.ask.offsetWidth - b.col.offsetWidth) / 2;
    b.el.style.height = Math.round(vh * (b.fin ? 1.8 : 2.3) + b.over) + 'px'; b.p = goal(b); put(b);
  }
  here();
};
measure(); document.fonts?.ready.then(measure); new ResizeObserver(measure).observe(root.querySelector('.stg7'));
beats.forEach(b => {
  if (!b.card) return; new ResizeObserver(measure).observe(b.card); b.at = -1;
  new IntersectionObserver(([e]) => { if (calm.matches) return; if (!e.isIntersecting) play(b, -1); else if (b.at < 0 && e.intersectionRatio >= .3) play(b, 0) }, { threshold: [0, .3] }).observe(b.card.querySelector('.art'));
});
calm.addEventListener('change', measure); addEventListener('scroll', wake, { passive: true });
/* keyboard: tabbing to a button that isn't on screen yet brings its card up */
beats.forEach(b => b.el.addEventListener('focusin', () => sec.matches('.live') && b.p < .76 && scrollTo({ top: scrollY + b.el.getBoundingClientRect().top + (b.el.offsetHeight - vh) * .98 })));
}
