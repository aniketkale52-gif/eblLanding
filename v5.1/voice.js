/* VOICE's first screen: Riya jumps up and waves over the whole screen, drops out, the words come up letter by letter,
   the phone rises, and she leans in from the right corner. With "reduce motion" on, it is all simply there. */
{
const hero = document.querySelector('.vh'), cv = hero.querySelector('.vr'), wait = ms => new Promise(r => setTimeout(r, ms));
const show = hero.classList.contains('wait') && scrollY < 80, big = innerWidth > 760;

const near = new Set(), meet = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); document.body.classList.toggle('meet', near.size > 0) }, { rootMargin: '0px 0px -40% 0px' });
meet.observe(hero); meet.observe(document.querySelector('.jy'));   // one Riya on screen at a time
new IntersectionObserver(([e]) => { hero.querySelector('.vr').style.display = e.isIntersecting ? '' : 'none' }).observe(hero);

let n = 0;
const split = e => { for (const c of [...e.childNodes]) {
  if (c.nodeType === 3) c.replaceWith(...[...c.data].map(l => { if (l === ' ') return ' '; const b = document.createElement('b'); b.textContent = l; b.style.setProperty('--i', n++); return b; }));
  else if (c.matches('.fl')) c.style.setProperty('--i', n++); else split(c); } };
hero.querySelectorAll('.ln').forEach(split);

/* where the camera is: [size, her feet from the left, her feet from the bottom] */
const full = (W, h) => { const H = h / 1.12, s = W > H ? H * 1.42 / 1170 : W * 1.2 / 1131; return [s, W > H ? W / 2 - 75 * s : W * 1.03 - 640 * s, h - H + Math.min(H * .93 - 1170 * s, -50 * s)]; };   // on a phone the waving wing has to fit. The canvas ends below the screen, so no edge shows when she bounces
const corner = (W, H) => [H * .97 / 1150, W / 2, H * .015];

if (!window.Riya) hero.classList.remove('wait');
const riya = Riya(cv, { files: f => `img/voice/riya/${f === 'wave' && big ? 'wave-hd' : f}.webp`, start: show ? 'wave' : 'idle', all: false, fps: big ? 60 : 30 });
const at = (cam, c) => { cv.className = 'vr ' + c; riya.cam = cam; riya.fit?.(); };
const peek = () => { at(corner, show ? 'peek' : ''); riya.set('idle'); riya.look(-.8, .25); setTimeout(() => riya.look(null), 2600);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = cv.getBoundingClientRect(); riya.look((e.clientX - b.left - b.width / 2) / 500, (e.clientY - b.top - b.height * .4) / 420) }, { passive: true }); };
const play = () => { hero.classList.remove('wait'); hero.classList.add('play') };
(async () => {
  if (!show) { hero.classList.remove('wait'); return peek(); }
  at(full, 'full');
  const ready = await Promise.race([riya.ready?.then(() => 1, () => 0), wait(3000)]);   // slow internet: never keep anyone waiting for her
  if (ready) { cv.classList.add('up'); riya.load('idle').catch(() => {}); await wait(1900); cv.classList.add('down'); await wait(140); play(); await wait(240); riya.set('idle'); await wait(400); }
  else play();
  peek();
})();
}

/* ---- the journey: one Riya for all the scenes. When a scene reaches the middle of the screen she flies there and plays her part */
{
const jy = document.querySelector('.jy'), scenes = [...jy.querySelectorAll('.jy-js')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms));
const el = () => jy.querySelector('.jy-jr');   // without WebGL the canvas is swapped for a picture
let riya, cur = -1, x = 0, trip = 0;
const spot = i => { const a = scenes[i].querySelector('.jy-rs').getBoundingClientRect(), b = jy.getBoundingClientRect(); return [a.left - b.left, a.top - b.top, a.width / el().offsetWidth] };
const put = (i, dx = 0) => { const [l, t, s] = spot(i); x = l + dx; el().style.transform = `translate(${x}px,${t}px) scale(${s})` };
async function go(i, again) {
  if (i === cur && !again) return; const first = cur < 0, me = ++trip; cur = i;
  riya ||= Riya(el(), { files: f => `img/voice/riya/${f}.webp`, start: calm ? scenes[i].dataset.m : 'flyleft', all: false, fps: innerWidth > 760 ? 60 : 30 });
  riya.flat = true;   // the canvas keeps its full size while CSS scales it
  await riya.ready?.catch(() => {}); if (me !== trip) return;
  if (calm) { put(i); el().classList.add('jy-in'); return riya.set(scenes[i].dataset.m) }
  riya.load(scenes[i].dataset.m).catch(() => {});
  if (first || !el().classList.contains('jy-in')) { put(i, innerWidth * .6); el().classList.add('jy-in'); el().offsetWidth }
  const from = x; el().classList.add('jy-go'); put(i); riya.set(x > from ? 'flyright' : 'flyleft').catch(() => {});
  await wait(820); if (me === trip) riya.set(scenes[i].dataset.m).catch(() => {});
}
const mid = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && go(scenes.indexOf(e.target))), { rootMargin: '-45% 0px -45% 0px' });
// the four levels: a talk with a second Riya, who lives in the box
const box = jy.querySelector('.jy-jb'), tabs = [...box.querySelectorAll('h3 button')], chats = [...box.querySelectorAll('.jy-ch')];
let owl, talk = 0;
const face = m => owl?.set(m)?.catch(() => {});
async function level(n) {
  const me = ++talk, chat = chats[n - 1], lines = [...chat.children], alive = async ms => { await wait(ms); return me === talk };
  const glide = p => { chat.style.transform = `translateY(${(chat.parentElement.clientHeight - p.offsetTop - p.offsetHeight) / 2}px)` };   // what has been said so far stays in the middle
  box.dataset.l = n; tabs.forEach((b, k) => b.setAttribute('aria-expanded', k === n - 1));
  lines.forEach(p => { p.style.width = ''; p.style.width = p.firstChild.offsetWidth + 2 + parseFloat(getComputedStyle(p).paddingLeft) * 2 + 'px' });   // hug the words when they take two lines
  if (calm) { glide(lines.at(-1)); return face('happy') }
  lines.forEach(p => p.classList.remove('jy-up', 'jy-full')); chat.classList.add('jy-now'); glide(lines[0]); chat.offsetWidth; chat.classList.remove('jy-now');
  face('idle'); ['talk', 'happy', ...lines.map(p => p.dataset.m)].forEach(m => owl?.load?.(m).catch(() => {})); if (!await alive(350)) return;
  for (const p of lines) {
    const hers = p.classList.contains('jy-ri'); glide(p); p.classList.add('jy-up'); if (!hers) face('idle');
    if (!await alive(hers ? 800 : 1000)) return;
    p.classList.add('jy-full'); face(p.dataset.m);
    if (!await alive(700 + p.querySelectorAll('span i').length * (hers ? 130 : 210))) return;
  }
  if (await alive(1800)) face('happy');
}
tabs.forEach((b, k) => b.onclick = () => level(k + 1));
new IntersectionObserver(([e]) => {
  const c = box.querySelector('.jy-ow').children[0]; c.style.display = e.isIntersecting ? '' : 'none';   // hidden = she stops drawing
  if (!e.isIntersecting) return talk++, box.playing = false;
  owl ||= Riya(c, { files: f => `img/voice/riya/${f}.webp`, start: 'idle', all: false, fps: innerWidth > 760 ? 60 : 30 });
  if (e.intersectionRatio > .35 && !box.playing) { box.playing = true; level(+box.dataset.l) }
}, { threshold: [0, .36] }).observe(box.querySelector('.jy-pn'));
const see = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio > .3) e.target.classList.add('jy-on'); else if (!e.isIntersecting) e.target.classList.remove('jy-on') }), { threshold: [0, .31] });   // off screen it resets, so it plays again when you come back
if (!calm) jy.classList.add('jy-live');
scenes.forEach(s => { mid.observe(s); see.observe(s) });
new IntersectionObserver(([e]) => { el().style.display = e.isIntersecting ? '' : 'none' }).observe(jy);   // hidden = she stops drawing
new ResizeObserver(() => { if (cur >= 0) { el().classList.remove('jy-go'); put(cur) } }).observe(jy);
}

/* ---- the last section: Riya on the hill. She pops up when you get there and goes back in when you leave */
{
const end = document.querySelector('.vz'), st = end.querySelector('.vz-st'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let riya, t;
if (!calm) end.classList.add('vz-live');
const start = () => { if (riya) return; riya = Riya(st.querySelector('canvas'), { files: f => `img/voice/riya/${f}.webp`, start: 'wave', all: false, fps: innerWidth > 760 ? 60 : 30 });
  riya.cam = (W, H) => { const P = W / 1.4, s = P * .95 / 1100; return [s, W / 2 - 60 * s, H * .14 / 1.14] };   // feet on the ground line
  riya.flat = true; riya.fit?.(); Promise.resolve(riya.ready).then(() => end.classList.add('vz-up'), () => {}); riya.load?.('talk')?.catch(() => {}) };
new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); const c = st.querySelector('canvas'); if (c) c.style.display = e.isIntersecting ? '' : 'none' }, { rootMargin: '500px 0px' }).observe(st);
new IntersectionObserver(([e]) => { const on = end.classList.contains('vz-on');
  if (e.intersectionRatio > .8 && !on) { end.classList.add('vz-on'); start(); riya.set('wave'); t = setTimeout(() => riya.set('talk'), 4200) }
  else if (e.intersectionRatio < .5 && on) { end.classList.remove('vz-on'); clearTimeout(t) } }, { rootMargin: '2000px 0px 0px', threshold: [0, .49, .81] }).observe(end.querySelector('.vz-ry'));   // half of her below the screen's edge = she goes in, while you can still see it. Scrolling on down keeps her out
}
