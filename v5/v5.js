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
document.addEventListener('click', e => { const a = e.target.closest('[data-tab]'); if (!a) return; e.preventDefault(); show(+a.dataset.tab); if (a.dataset.sc) scene(+a.dataset.sc); stop(true); deck.scrollIntoView({ block: 'start' }) });
}

/* courses: pick a state, then a city, and see what our centres there teach.
   shortcut: subjects per city come from edubridgeindia.com's centre search, which doesn't name the exact IT course; use the course API when live */
{
const $ = s => document.querySelector(s), state = $('#st5'), cities = $('.cty5'), list = $('.cds5');
const TEACH = { banking: /banking|finance/i, tally: /tally/i, desk: /service desk/i, java: /\bIT\b/, testing: /\bIT\b/, aws: /\bIT\b/ };
const FREE = ['excel', 'interview', 'marketing'], byId = id => COURSES.find(c => c.id === id);
const POSE = { banking: 'point', tally: 'book', desk: 'wave', java: 'laptop', testing: 'idea', aws: 'fly', excel: 'laptop', interview: 'wave', marketing: 'cheer' };
const im = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const card = ({ c, where }, i) => { const [name, note, , ...faded] = ART[c.id];
  return `<li><a href="../register/index.html" data-c="${i % 4}"><span class="cb" aria-hidden="true">${faded.map(im).join('')}<span class="cb-t"><b>${name}</b><i>${note}</i></span><img src="img/pose/${POSE[c.id]}.webp" alt="" loading="lazy"></span>
    <h3>${c.name}</h3><p>${c.line}</p><small>${im('pin')}${where}</small><span class="ft5"><span>${c.hours} hours</span><span>${feeText(c)}</span><b>Register${im('arrow')}</b></span></a></li>` };
let picked = '';
const show = city => {
  const s = picked, all = CENTRES.filter(x => x[0] === s), here = city ? all.filter(x => x[1] === city) : all, n = here.reduce((t, x) => t + x[2], 0);
  const near = Object.keys(TEACH).map(id => ({ c: byId(id), at: here.filter(x => TEACH[id].test(x[3])).map(x => x[1]) })).filter(x => x.at.length)
    .map(({ c, at }) => ({ c, where: at.slice(0, 2).join(', ') + (at.length > 2 ? ` and ${at.length - 2} more` : '') }));
  const free = FREE.slice(0, near.length ? (3 - near.length % 3) % 3 : 3).map(id => ({ c: byId(id), where: 'Online, from anywhere' })); // fills the last row
  const names = here.map(x => x[1]).join(' and '), count = `${n} ${n > 1 ? 'centres' : 'centre'}`;
  $('.sum5').textContent = !s ? 'These courses are free and online, so you can start from anywhere.'
    : !near.length ? `In ${names} we teach ${[...new Set(here.map(x => x[3].toLowerCase()))].join(' and ')}. Register to hear about the next batch, or start with these free online courses.`
    : `We have ${count} in ${city || (all.length > 1 ? all.length + ' cities in ' + s : names + ', ' + s)}.`;
  cities.hidden = all.length < 2;
  cities.innerHTML = ['', ...all.map(x => x[1])].map(x => `<button aria-pressed="${x === (city || '')}" data-city="${x}">${x || 'All cities'}</button>`).join('');
  list.innerHTML = [...near, ...free].map(card).join(''); list.scrollLeft = 0; $('.bat5').hidden = !near.length;
};
/* only the states where we have a centre, plus one way out for everyone else */
const panel = $('.sts5'), total = s => CENTRES.reduce((t, x) => t + (x[0] === s ? x[2] : 0), 0);
panel.innerHTML = [...new Set(CENTRES.map(x => x[0]))].sort().map(s => `<button data-state="${s}">${s}<small>${total(s)} ${total(s) > 1 ? 'centres' : 'centre'}</small></button>`).join('') + '<button data-state="">Somewhere else<small>Free online courses</small></button>';
const open = on => { panel.hidden = !on; state.setAttribute('aria-expanded', on) };
state.addEventListener('click', () => open(panel.hidden));
panel.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  picked = b.dataset.state; $('#sv5').textContent = picked || 'Somewhere else';
  panel.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); open(false); state.focus(); show() });
const box = state.parentElement;
document.addEventListener('click', e => box.contains(e.target) || open(false));
box.addEventListener('focusout', e => e.relatedTarget && !box.contains(e.relatedTarget) && open(false));
box.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); state.focus() } });
cities.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; show(b.dataset.city); cities.querySelector('[aria-pressed=true]').focus() });
console.assert(Object.keys(TEACH).concat(FREE).every(id => byId(id) && POSE[id]), 'every course shown exists and has a Riya');
show();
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
/* work abroad: once the headline is on screen and the picture is ready, the plane flies in once and stays */
{
const sec = document.querySelector('.ger5');
new IntersectionObserver(async ([e], o) => {
  if (!e.isIntersecting) return;
  o.disconnect(); const im = new Image(); im.src = 'img/plane.webp'; await im.decode(); sec.classList.add('fly5');
}, { threshold: 1, rootMargin: '0px 0px -12% 0px' }).observe(sec.querySelector('h2'));
for (const wall of document.querySelectorAll('.nur5, .wal5')) new IntersectionObserver(([e]) => { wall.classList.toggle('on5', e.isIntersecting); if (e.isIntersecting) for (const i of wall.querySelectorAll('img')) if (i.offsetParent) i.loading = 'eager' }).observe(wall);
}
/* where you learn: the card you point at, tab to or swipe to is in colour, all others are grey; the fee banner is the fourth card */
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
