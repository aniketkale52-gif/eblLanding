// trophy row: one step to the left every few seconds; it waits while someone points at it, and stops once they move it themselves
const cab = document.querySelector('.cab9'), cups = [...cab.querySelectorAll('li')], N = cups.length;
let at = 0, own = false, hold = false, shown = false;
const turn = d => { at = (at + d + N) % N; cups.forEach((c, i) => c.dataset.o = (i - at + N + 3) % N - 3) };
const move = o => { own = true; turn(Math.sign(o)); if (Math.abs(o) > 1) setTimeout(turn, 260, Math.sign(o)) };
turn(0);
setInterval(() => shown && !own && !hold && !document.hidden && !matchMedia('(prefers-reduced-motion:reduce)').matches && turn(1), 2900);
new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (!shown) own = false }, { threshold: .4 }).observe(cab);
cab.onpointerenter = e => hold = e.pointerType === 'mouse'; cab.onpointerleave = () => hold = false;
cups.forEach(c => c.onclick = () => +c.dataset.o && move(+c.dataset.o));
cab.querySelectorAll('button').forEach(b => b.onclick = () => move(+b.value));
let x = 0; const row = cab.querySelector('ul');
row.ontouchstart = e => x = e.touches[0].clientX; row.ontouchend = e => { const d = x - e.changedTouches[0].clientX; if (Math.abs(d) > 40) move(Math.sign(d)) };
