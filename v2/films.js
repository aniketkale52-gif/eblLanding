/* The three service cards: sideways scroll, and the small film inside each one. Uses $, $$, still from the page, and shared/riya.js. */
{
const sec = $('#services'), cards = $$('.zsv-c'), films = $$('.film'), E = 'power3.inOut', POP = 'back.out(1.7)';

// cards slide sideways while the page scrolls down; phones and short screens get a plain list
gsap.matchMedia().add('(min-width:1100px) and (min-height:620px) and (prefers-reduced-motion:no-preference)', () => {
  sec.classList.add('pin');
  const row = $('.zsv-row'), btns = $$('.zsv-nav button'), rest = [.05, 1.8, 3.55], step = n => () => -n * (cards[1].offsetLeft - cards[0].offsetLeft);
  const go = i => scrollTo({ top: st.start + (st.end - st.start) * rest[i] / 3.6 });
  const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power2.inOut' }, scrollTrigger: { trigger: '.zsv-run', start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true,
    onUpdate: s => { const t = s.progress * 3.6, on = t < 1 ? 0 : t < 2.6 ? 1 : 2; btns.forEach((b, i) => b.setAttribute('aria-current', i === on)) } } });
  tl.to(row, { x: step(1) }, .5).to(cards[0], { scale: .92 }, .5).fromTo(cards[1], { scale: .92 }, { scale: 1 }, .5)
    .to(row, { x: step(2) }, 2.1).to(cards[1], { scale: .92, immediateRender: false }, 2.1).fromTo(cards[2], { scale: .92 }, { scale: 1 }, 2.1).to({}, { duration: .5 }, 3.1);
  const st = tl.scrollTrigger, off = new AbortController(), o = { signal: off.signal };
  // the heading folds back as the cards take over
  gsap.to('.zsv .zhead', { rotationX: 55, opacity: 0, y: 30, transformPerspective: 700, ease: 'none', scrollTrigger: { trigger: '.zsv-run', start: 'top 150px', end: 'top top', scrub: true } });
  btns.forEach((b, i) => b.addEventListener('click', () => go(i), o));
  // Tab to a card that is off to the side brings it on stage
  cards.forEach((c, i) => c.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) go(i) }, o));
  return () => { off.abort(); sec.classList.remove('pin') };
});

const fit = new ResizeObserver(es => es.forEach(({ target: f, contentRect: r }) => f.style.setProperty('--s', Math.min(r.width / 620, r.height / 520, 1.3))));
films.forEach(f => fit.observe(f));

// a voice wave: one smooth ripple runs along the bars, tall in the middle, and it swells in and fades out
const wave = (tl, els, at, secs) => { const o = { t: 0 }, n = els.length - 1;
  tl.fromTo(o, { t: 0 }, { t: secs, duration: secs, ease: 'none', onUpdate: () => { const loud = Math.min(1, o.t / .35, (secs - o.t) / .45);
    els.forEach((b, i) => { b.style.transform = `scaleY(${.14 + .86 * loud * Math.sin(Math.PI * (i + 1) / (n + 2)) * (.64 + .36 * Math.sin(o.t * 7 - i * .62)) * (.72 + .28 * Math.sin(o.t * 3.1 + i * 1.7))})` }) } }, at) };
// cursor glides to x,y on the board, then presses
const tap = (tl, q, x, y, at) => tl.to(q('.cur'), { x, y, duration: .9, ease: E }, at).to(q('.cur'), { scale: .8, duration: .12, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at + .95)
  .set(q('.rip'), { x: x - 32, y: y - 32 }, at + 1).fromTo(q('.rip'), { scale: .2, opacity: .9 }, { scale: 1.5, opacity: 0, duration: .7, ease: 'power2.out', immediateRender: false }, at + 1);
const cam = (tl, q, v, at, duration = 1.4) => tl.to(q('.cam'), { ...v, duration, ease: E }, at);
const count = (tl, el, ring, from, to, at) => { const o = { v: from }, show = v => { el.textContent = Math.round(v); ring.style.strokeDashoffset = 100 - v }; tl.call(show, [from], .02).fromTo(o, { v: from }, { v: to, duration: 1.5, ease: 'power2.inOut', onUpdate: () => show(o.v) }, at) };

/* 1. Riya flies in, says hello, listens, then does it again in German */
const riya = new RiyaMachine(), box = $('.f1 .rv'), cv = box.lastElementChild, ctx = cv.getContext('2d'), atlas = new Image();
let drawing = false, last = 0;
const draw = now => {
  if (!drawing) return;
  const { pose, overlay } = riya.advance((now - last) / 1000), px = Math.round(box.getBoundingClientRect().width * Math.min(devicePixelRatio, 2)); last = now;
  if (Math.abs(cv.width - px) > 40) cv.width = cv.height = px; // the camera zoom changes this a little on every frame, so only resize on a real change
  drawRiya(ctx, atlas, RIYA_ATLAS, pose, cv.width, overlay); box.classList.add('on'); requestAnimationFrame(draw);
};
const riyaOn = on => { on = on && atlas.complete && atlas.naturalWidth > 0 && !still; if (on === drawing) return; drawing = on; last = performance.now(); if (on) requestAnimationFrame(draw) };
atlas.onload = () => { if (tls[0] && !tls[0].paused()) riyaOn(true) };

function filmRiya(q, tl) {
  const at = (t, v) => tl.call(() => Object.assign(riya.inputs, v), null, t), fire = (t, n) => tl.call(() => riya.fire(n), null, t);
  const pop = (s, t, o = '0% 100%') => tl.fromTo(q(s), { scale: 0, opacity: 0, transformOrigin: o }, { scale: 1, opacity: 1, duration: .6, ease: POP }, t);
  const out = (s, t) => tl.to(q(s), { opacity: 0, y: -26, duration: .4, ease: 'power2.in' }, t);
  const words = (s, t) => tl.fromTo(q(s + ' .w'), { opacity: .25 }, { opacity: 1, duration: .3, stagger: .32, ease: 'none' }, t);
  const stars = t => tl.fromTo(q('.st'), { x: 0, y: 0, scale: 0, opacity: 1, rotation: 0 }, { x: i => Math.cos(i * 1.05 + .3) * 185, y: i => Math.sin(i * 1.05 + .3) * 150 - 10, scale: i => .8 + (i % 3) * .3, rotation: 200, duration: 1, stagger: .03 }, t).to(q('.st'), { opacity: 0, duration: .5 }, t + .8);
  at(.01, { isFlying: true, flyDir: 1, isTalking: false });
  tl.fromTo(q('.ring i'), { scale: .5, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, stagger: .15 }, 0)
    .fromTo(q('.rv'), { x: -430, y: 130, rotation: -8 }, { x: 0, y: 0, rotation: 0, duration: 1.7, ease: 'power2.out' }, 0);
  at(1.3, { flyDir: 0 }); at(1.6, { isFlying: false });
  tl.fromTo(q('.lang'), { y: -90 }, { y: 0, duration: .8 }, 1.2);
  fire(2.6, 'wave'); pop('.say.a', 2.5); at(2.6, { isTalking: true }); at(3.8, { isTalking: false });
  tl.fromTo(q('.dock'), { y: 160, opacity: 0 }, { y: 0, opacity: 1, duration: .8 }, 3.4);
  cam(tl, q, { scale: 1.06, x: 0, y: 0 }, 3.8);
  // the mic breathes with a soft glow while Riya listens
  const pulse = t => tl.fromTo(q('.dock span'), { scale: 1, '--h': 0 }, { scale: 1.06, '--h': 1, duration: .5, repeat: 3, yoyo: true, ease: 'sine.inOut' }, t);
  pulse(4.4); wave(tl, q('.wv i'), 4.5, 2); pop('.me.a', 4.6, '100% 100%'); words('.me.a', 4.8);
  cam(tl, q, { scale: 1, x: 0, y: 0 }, 6.6, 1.2); fire(6.9, 'celebrate'); stars(7);
  out('.say.a', 8.3); out('.me.a', 8.4);
  tl.fromTo(q('.lang i'), { x: 0 }, { x: 112, duration: .7, ease: E }, 8.6).fromTo(q('.lang b')[0], { color: '#293353' }, { color: '#fff', duration: .4 }, 8.8).fromTo(q('.lang b')[1], { color: '#fff' }, { color: '#293353', duration: .4 }, 8.8);
  pop('.say.b', 9.4); at(9.5, { isTalking: true }); at(10.6, { isTalking: false });
  cam(tl, q, { scale: 1.06, x: 0, y: 0 }, 10.5);
  pulse(11); wave(tl, q('.wv i'), 11.1, 2); pop('.me.b', 11.2, '100% 100%'); words('.me.b', 11.4);
  cam(tl, q, { scale: 1, x: 0, y: 0 }, 13.1, 1.2); fire(13.4, 'celebrate'); stars(13.5);
  tl.addLabel('still', 12.9).to(q('.cam'), { opacity: 0, duration: .5, ease: 'power2.in' }, 15.6);
}

/* 2. five parts fan out, one answer gets picked, the score and the next step appear */
function filmTest(q, tl) {
  const ly = q('.ly');
  tl.fromTo(ly, { y: 460, rotation: i => (i - 2) * 16, opacity: 0 }, { y: i => Math.abs(i - 2) * 12 - 10, rotation: i => (i - 2) * 4, opacity: 1, duration: 1.2, stagger: .13, ease: 'back.out(1.25)' }, .1)
    .fromTo(ly, { rotationY: -70 }, { rotationY: 0, duration: 1.1, stagger: .13 }, .1)
    .to(ly, { y: '-=16', duration: .32, stagger: .12, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 1.9)
    .to(ly, { x: i => (2 - i) * 120, y: 20, rotation: i => (i - 2) * 2.5, duration: .8, stagger: .04, ease: E }, 3.2)
    .to(ly, { scale: .3, opacity: 0, y: -60, duration: .5, stagger: .03, ease: 'power2.in' }, 4)
    .fromTo(q('.ex'), { y: 440, rotationX: 42, scale: .86, opacity: 0 }, { y: 0, rotationX: 0, scale: 1, opacity: 1, duration: 1.3 }, 4)
    .fromTo(q('.seq b'), { scale: 0 }, { scale: 1, duration: .5, stagger: .11, ease: POP }, 4.9)
    .fromTo(q('.op>b'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .07 }, 5.3)
    .set(q('.cur'), { x: 660, y: 500 }, 0);
  cam(tl, q, { scale: 1.14, x: 0, y: 0 }, 5.8);
  tap(tl, q, 440, 310, 6.1);
  tl.fromTo(q('.op u'), { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: .35, ease: POP }, 7.15)
    .fromTo(q('.hd i'), { '--p': 0 }, { '--p': 1, duration: .45, stagger: .22, ease: 'power1.inOut' }, 7.6);
  cam(tl, q, { scale: 1, x: 0, y: 0 }, 7.7, 1.2);
  tl.to(q('.cur'), { x: 680, y: 560, duration: .8, ease: 'power2.in' }, 8)
    .to(q('.ex'), { x: -640, rotationY: 40, duration: 1, ease: 'power3.in' }, 9)
    .fromTo(q('.rs'), { x: 660, rotationY: -40 }, { x: 0, rotationY: 0, duration: 1.2 }, 9.6);
  count(tl, q('.dial b')[0], q('.dial .v')[0], 0, 74, 10.2);
  tl.fromTo(q('.bars i'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, stagger: .14 }, 10.3)
    .fromTo(q('.bars div'), { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: .5, stagger: .14 }, 10.2)
    .fromTo(q('.gr'), { scale: 0 }, { scale: 1, duration: .7, ease: POP }, 11.6);
  cam(tl, q, { scale: 1.07, x: 0, y: -4 }, 12.3);
  tl.to(q('.bars div:last-child'), { scale: 1.07, duration: .35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 12.6)
    .fromTo(q('.nx'), { y: 90, opacity: 0, scale: .8 }, { y: 0, opacity: 1, scale: 1, duration: .8, ease: POP }, 13.2);
  tl.addLabel('still', 14.4).to(q('.cam'), { opacity: 0, duration: .5, ease: 'power2.in' }, 16);
}

/* 3. the resume writes itself, then a practice interview, then an application */
function filmCareer(q, tl) {
  const v = q('video')[0];
  tl.fromTo(q('.cvs'), { y: 520, rotation: -14, rotationX: 30 }, { y: 0, rotation: -3, rotationX: 0, duration: 1.3 }, 0)
    .fromTo(q('.tp span'), { scale: 0 }, { scale: 1, duration: .5, ease: POP }, .9)
    .fromTo(q('.ln'), { scaleX: 0 }, { scaleX: 1, duration: .5, stagger: .11 }, 1)
    .fromTo(q('.at'), { x: 280, rotation: 14 }, { x: 0, rotation: 3, duration: 1 }, 2.2)
    .fromTo(q('.bm'), { y: 0 }, { y: 560, duration: 1.7, ease: 'power1.inOut' }, 2.9);
  count(tl, q('.at b')[0], q('.at .v')[0], 52, 96, 3.1);
  cam(tl, q, { scale: 1.07, x: 0, y: 0 }, 3, 1.8);
  cam(tl, q, { scale: 1, x: 0, y: 0 }, 5.2, 1.1);
  tl.to(q('.cvs'), { x: -520, rotation: -18, duration: 1, ease: 'power3.in' }, 5.3).to(q('.at'), { x: 330, rotation: 16, duration: .9, ease: 'power3.in' }, 5.3)
    .fromTo(q('.tv'), { scale: .5, rotationX: 35, y: 430 }, { scale: 1, rotationX: 0, y: 0, duration: 1.3 }, 5.9)
    .call(() => { if (tl.paused()) return; v.currentTime = 0; v.play().catch(() => {}) }, null, 6)
    .fromTo(q('.rq'), { x: -120, opacity: 0 }, { x: 0, opacity: 1, duration: .8, ease: POP }, 7)
    .fromTo(q('.vw'), { scale: 0 }, { scale: 1, duration: .5, ease: POP }, 7.6);
  wave(tl, q('.wv i'), 7.8, 2.4);
  cam(tl, q, { scale: 1.1, y: 10 }, 7.2, 3); cam(tl, q, { scale: 1, y: 0 }, 10.2, 1);
  tl.to(q('.tv,.rq,.vw'), { y: -540, duration: 1, stagger: .05, ease: 'power3.in' }, 10.2).call(() => v.pause(), null, 11.3)
    .fromTo(q('.jb'), { y: 480, rotationX: -40, opacity: 0 }, { y: 0, rotationX: 0, opacity: 1, duration: 1, stagger: .14 }, 10.8)
    .set(q('.cur'), { x: 670, y: 480 }, 0);
  cam(tl, q, { scale: 1.12, x: 0, y: 30 }, 12);
  tap(tl, q, 468, 94, 12);
  tl.fromTo(q('.ap u:last-child'), { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .4, ease: POP }, 13.1);
  cam(tl, q, { scale: 1, x: 0, y: 0 }, 13.9, 1.1);
  tl.to(q('.cur'), { x: 700, y: 540, duration: .8, ease: 'power2.in' }, 14)
    .to(q('.jb').slice(1), { y: 420, opacity: 0, duration: .7, stagger: .06, ease: 'power2.in' }, 14)
    .to(q('.jb')[0], { y: 60, duration: .9, ease: E }, 14.4)
    .fromTo(q('.tr'), { y: 320, opacity: 0 }, { y: 0, opacity: 1, duration: .9 }, 14.6)
    .fromTo(q('.tr s'), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'power1.inOut' }, 15.4)
    .fromTo(q('.tr u'), { scale: 0 }, { scale: 1, duration: .5, stagger: .75, ease: POP }, 15.3)
    .fromTo(q('.cl'), { scale: 0, opacity: 0, transformOrigin: '20% 0%' }, { scale: 1, opacity: 1, duration: .7, ease: POP }, 17.3);
  tl.addLabel('still', 18.2).to(q('.cam'), { opacity: 0, duration: .5, ease: 'power2.in' }, 19.6);
}

// each film plays only while its card is mostly on screen; the button pauses it for good
const tls = [filmRiya, filmTest, filmCareer].map((make, i) => { const q = gsap.utils.selector(films[i]), tl = gsap.timeline({ paused: true, repeat: still ? 0 : -1, repeatDelay: .2 }); tl.set(q('.cam'), { opacity: 1, scale: 1, x: 0, y: 0 }, 0); make(q, tl);
  return tl.progress(1, true).progress(0, true) }); // one silent run first: without it a restart forgets the starting place of parts it has not reached yet
const held = [false, false, false], seen = [false, false, false], vid = $('.f3 video');
const run = i => { const on = seen[i] && !held[i]; tls[i].paused(!on); if (i === 0) riyaOn(on); if (i === 2) { const t = tls[2].time(); if (on && t > 6 && t < 11.3) vid.play().catch(() => {}); else vid.pause() } };
if (still) { tls.forEach(t => t.pause('still', false)); $$('.fp').forEach(b => b.remove()) }
else {
  const io = new IntersectionObserver(es => es.forEach(e => { const i = films.indexOf(e.target), was = seen[i]; seen[i] = e.intersectionRatio >= .5; if (seen[i] !== was) { if (seen[i] && !held[i]) tls[i].restart(); run(i) } }), { threshold: [0, .5] });
  films.forEach(f => io.observe(f));
  $$('.fp').forEach((b, i) => b.addEventListener('click', () => { held[i] = !held[i]; b.setAttribute('aria-label', held[i] ? 'Play animation' : 'Pause animation'); b.querySelector('use').setAttribute('href', held[i] ? '#i-play' : '#i-pause'); run(i) }));
  new IntersectionObserver(([e], io2) => { if (e.isIntersecting) { atlas.src = '../shared/assets/riya_atlas.webp'; io2.disconnect() } }, { rootMargin: '800px' }).observe(sec);
}
}
