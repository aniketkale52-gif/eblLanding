/* JREE's first screen: five tabs. Each layer plays its scene while a line runs around its tab; when the line closes, the next layer opens */
{
const hero = document.querySelector('.jh'), $$ = (s, el = hero) => [...el.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const bar = hero.querySelector('.tabs'), tabs = $$('.tabs button'), panels = $$('.hp'), demos = $$('.demo'), box = hero.querySelector('.box');
const OUT = 'cubic-bezier(.2,.7,.2,1)', POP = 'cubic-bezier(.34,1.5,.5,1)', MOVE = 'cubic-bezier(.5,0,.15,1)';
const runs = tabs.map(() => []); // the animations of each layer
let at = 0, seen = false, done = false;

// the steps a scene is made of. Times are in seconds; the css holds the end state, so most steps only say where they start
const scene = i => {
  const d = demos[i], q = s => $$(s, d), W = d.clientWidth, H = d.clientHeight;
  const go = (el, frames, from, dur = .5, easing = OUT, more) => el && runs[i].push(el.animate(frames, { delay: from * 1000, duration: dur * 1000, easing, fill: 'backwards', ...more }));
  const rise = (s, from, gap = .09, start = 'translateY(14px) scale(.9)', dur = .5) => q(s).forEach((e, k) => go(e, [{ opacity: 0, transform: start, offset: 0 }], from + k * gap, dur, POP));
  const bump = (el, from, y = -6) => go(el, [{ transform: 'none' }, { transform: `translateY(${y}px) scale(1.08)` }, { transform: 'none' }], from, .42, OUT, { fill: 'none' });
  const show = (el, from, to, dur = .2) => { const t = to - from; go(el, [{ opacity: 0 }, { opacity: 1, offset: dur / t }, { opacity: 1, offset: 1 - dur / t }, { opacity: 0 }], from, t, 'linear') };
  const open = () => go(q('.jmore')[0], [{ height: 0, paddingTop: 0, opacity: 0, offset: 0 }, { height: more + 'px', opacity: 1 }], opens, .55, MOVE);
  const more = q('.jmore')[0].offsetHeight, opens = [3.1, 4.1, 4.8, 2.9, 2.3][i]; // the card grows from its middle, so before it opens everything sits lower
  const spot = (el, when) => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2 + (when < opens ? more / 2 : 0); for (; el && el !== d; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop } return [x, y] };
  const ring = (el, from) => { const [x, y] = spot(el, from); go(q('.jpop')[0], [{ opacity: .9, transform: `translate(${x}px,${y}px) scale(.3)` }, { opacity: 0, transform: `translate(${x}px,${y}px) scale(1.7)` }], from, .6, OUT, { fill: 'none' }) };
  // the little pointer: a list of [when it arrives, where, does it press]
  const point = stops => {
    const a = stops[0][0] - .9, z = stops.at(-1)[0] + 1, t = s => (s - a) / (z - a), put = ([x, y], k = 1) => `translate(${x}px,${y}px) scale(${k})`;
    const f = [{ offset: 0, opacity: 0, transform: put([W * .9, H]), easing: MOVE }]; let p;
    stops.forEach(([when, el, press], n) => {
      if (n) f.push({ offset: t(when - .7), opacity: 1, transform: put(p), easing: MOVE });
      p = spot(el, when); p[0] += Math.min(el.offsetWidth * .28, 60); p[1] += 5;
      f.push({ offset: t(when), opacity: 1, transform: put(p) });
      if (press) { f.push({ offset: t(when + .1), transform: put(p, .78) }, { offset: t(when + .25), opacity: 1, transform: put(p) }); ring(el, when + .1) }
    });
    f.push({ offset: t(z - .3), opacity: 1, transform: put(p) }, { offset: 1, opacity: 0, transform: put([p[0] + 30, p[1] + 40]) });
    go(q('.jcur')[0], f, a, z - a, 'linear', { fill: 'none' });
  };
  const right = when => { const li = q('.ok')[0]; go(li, [{ background: '#fff', borderColor: '#E6E4F0', offset: 0 }], when, .2); go(li.querySelector('.im'), [{ opacity: 0, transform: 'scale(0) rotate(-40deg)', offset: 0 }], when, .4, POP); bump(li, when, 0) };
  rise('.w', .05, 0, 'translateY(34px) scale(.9)', .6);
  const secs = [
    () => { // a number row grows, the rule is worked out by hand, the answer flies into its place
      const row = q('.row span'), box = row[4], ok = q('.ok')[0], a = spot(ok, 9), b = spot(box, 9);
      rise('.row span', .4, .14, 'translateY(-26px) scale(.5)'); go(box, [{ background: '#EEF2FF', offset: 0 }], 5.1, .25);
      q('.pad em').forEach((e, k) => { go(e, [{ opacity: 0, transform: 'translateY(-14px) scale(.4)', offset: 0 }], 1.4 + k * .42, .4, POP); bump(row[k + 1], 1.5 + k * .42) });
      go(box, [0, -9, 9, -7, 5, 0].map(r => ({ transform: `rotate(${r}deg)` })), 3.2, .6, 'ease-in-out', { fill: 'none' });
      rise('.w li', 3.4, .1); point([[4.5, ok, 1]]); right(4.6);
      const [oldMark, answer] = q('.q i'); go(oldMark, [{ opacity: 1 }, { opacity: 0 }], 5.05, .15); go(answer, [{ opacity: 0, offset: 0 }], 5.2, .1);
      go(q('.jfly')[0], [{ opacity: 1, transform: `translate(${a[0]}px,${a[1]}px)` }, { opacity: 1, transform: `translate(${(a[0] + b[0]) / 2 + 8}px,${Math.min(a[1], b[1]) - 30}px) scale(1.15) rotate(8deg)` }, { opacity: 1, transform: `translate(${b[0]}px,${b[1]}px)` }], 4.75, .5, 'ease-in-out', { fill: 'none' });
      bump(box, 5.2, -4); ring(box, 5.2); return 7.2;
    },
    () => { // the clip plays, then the card opens up with the question
      const play = q('.pl')[0], pat = q('.pat')[0];
      point([[1, play, 1]]); point([[5.8, q('.ok')[0], 1]]); bump(play, 1.1, 0);
      go(play, [{ boxShadow: '0 0 0 0 rgba(63,165,149,.55)' }, { boxShadow: '0 0 0 14px rgba(63,165,149,0)' }], 1.3, .9, OUT, { iterations: 3, fill: 'none' });
      q('.bars i').forEach((e, k) => { go(e, [{ background: '#A9DCD2', offset: 0 }], 1.25 + k * .14, .1); go(e, [{ transform: 'scaleY(1)' }, { transform: `scaleY(${.35 + (k * 7 % 5) * .1})` }], 1.25, .22 + (k * 3 % 4) * .05, 'ease-in-out', { iterations: 2 * Math.round(1.45 / (.22 + (k * 3 % 4) * .05)), direction: 'alternate', fill: 'none' }) });
      go(pat, [{ scale: '1 1' }, { scale: '1 1.35' }], 1.25, .36, 'ease-in-out', { iterations: 8, direction: 'alternate', fill: 'none' });
      rise('.w li', 4.5, .13); right(5.9); return 7.8;
    },
    () => { // commerce first, then engineering: the stream decides the question, and the code gets typed
      const chip = q('.chips span')[1], ok = q('.ok')[0];
      point([[1.7, chip, 1]]); point([[6, ok, 1]]); go(q('.jsel')[0], [{ transform: 'none', offset: 0 }], 1.8, .5, MOVE);
      go(q('.jsum')[0], [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'rotateX(-80deg)' }], 1.95, .3, 'ease-in');
      go(q('.code')[0], [{ opacity: 0, transform: 'rotateX(80deg)', offset: 0 }], 2.2, .4);
      q('.code p').forEach((e, k) => { const n = e.textContent.length; go(e, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], 2.7 + k * .72, .6, `steps(${n})`) });
      rise('.w li', 5, .1); right(6.1); return 8.1;
    },
    () => { // a message comes in, time is short, you weigh two answers, pick one and it gets sent
      const [no, ok] = q('.w li'), ul = q('.w ul')[0];
      go(q('.bubl')[0], [{ opacity: 0, transform: 'scale(.5)', offset: 0 }], .4, .45, POP);
      show(q('.jdots')[0], .5, 1.5); q('.jdots i').forEach((e, k) => go(e, [{ transform: 'none' }, { transform: 'translateY(-5px)' }], .6 + k * .12, .24, 'ease-in-out', { iterations: 4, direction: 'alternate', fill: 'none' }));
      go(q('.jtx')[0], [{ opacity: 0, offset: 0 }], 1.5, .25);
      rise('.note', 2.1, 0, 'translateX(40px) scale(.8)'); go(q('.jhand')[0], [{ transform: 'rotate(-720deg)', offset: 0 }], 2.1, 1.3, OUT);
      rise('.w li', 3.1, .12); go(ul, [{ opacity: 1 }, { opacity: 1, offset: .95 }, { opacity: 0 }], 0, 6, 'linear');
      point([[4.2, no], [5.2, ok, 1]]); go(no, [{ background: '#fff' }, { background: '#FEF5E7' }, { background: '#fff' }], 4, 1, 'linear', { fill: 'none' }); right(5.3);
      rise('.jrep p', 6, .9, 'translateY(18px) scale(.7)'); return 8.8;
    },
    () => { // Riya hops in and asks, listens while the answer appears, then cheers
      const [hi, yay] = q('.jri img'), [turn, hear, thanks] = q('.jlab em'), row = q('.mic5')[0], mic = q('.jmb')[0], card = q('.w')[0], say = q('.jsay span');
      const end = 2.7 + say.length * .2 + .4;
      go(hi, [{ opacity: 1, transform: 'translateY(40px) scale(.5)' }, { opacity: 1, transform: 'translateY(-10px) scale(1.06)', offset: .6 }, { opacity: 1, transform: 'none' }], .3, .6);
      go(hi, [{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'rotate(-5deg)' }, { opacity: 1, transform: 'translateY(-3px) rotate(4deg)' }, { opacity: 1, transform: 'none' }], .9, (end - .9) / 3, 'ease-in-out', { iterations: 3, fill: 'none' });
      go(yay, [{ opacity: 0, transform: 'translateY(0) scale(.9)' }, { opacity: 1, transform: 'translateY(-14px) scale(1.14) rotate(6deg)', offset: .35 }, { opacity: 1, transform: 'none' }], end, .7);
      go(q('.jq')[0], [{ opacity: 0, transform: 'translateX(-14px) scale(.8)', offset: 0 }], .7, .4, POP); rise('.jq i', .9, .09, 'translateY(6px)', .25);
      show(turn, .2, 2.3); show(hear, 2.3, end); go(thanks, [{ opacity: 0, transform: 'translateY(8px)', offset: 0 }], end, .3);
      go(row, [{ background: '#F3EDFF', offset: 0 }], end, .3); go(mic, [{ background: '#293353', offset: 0 }], 2.2, .3); bump(mic, 2.2, 0);
      go(mic, [{ boxShadow: '0 0 0 0 rgba(124,91,224,.55)' }, { boxShadow: '0 0 0 13px rgba(124,91,224,0)' }], 2.3, .8, OUT, { iterations: Math.round((end - 2.3) / .8), fill: 'none' });
      go(card, [{ boxShadow: '0 0 0 0 #CDB9FA' }, { boxShadow: '0 0 0 7px #CDB9FA' }], 2.3, (end - 2.3) / 4, 'ease-in-out', { iterations: 4, direction: 'alternate', fill: 'none' });
      show(q('.wv')[0], 2.3, end); say.forEach((e, k) => go(e, [{ opacity: 0, offset: 0 }], 2.7 + k * .2, .2));
      return end + 2;
    },
  ][i]();
  open(); // last, because it changes the layout the steps above measure
  return secs;
};

function show(i, focus) {
  runs[at].forEach(a => a.playState === 'running' && a.pause()); // the old scene keeps its look while it fades
  at = (i + tabs.length) % tabs.length; done = false;
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
  bar.style.setProperty('--at', at); ['--c', '--d'].forEach(v => bar.style.setProperty(v, panels[at].style.getPropertyValue(v)));
  if (focus) tabs[at].focus();
  if (still) return;
  $$('.jtr path').forEach(e => e.getAnimations().forEach(a => a.cancel()));
  runs[at].forEach(a => a.cancel()); runs[at] = [];
  const secs = scene(at), line = tabs[at].querySelector('.jtr path').animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { delay: 500, duration: secs * 1000 - 500 });
  line.onfinish = () => { done = true; next() };
  runs[at].push(line); if (!seen) runs[at].forEach(a => a.pause());
}
// someone moving through the tabs with the keyboard keeps the layer they are on
const next = () => done && !bar.querySelector(':focus-visible') && show(at + 1);
bar.addEventListener('focusout', () => setTimeout(next));
tabs.forEach((t, k) => t.addEventListener('click', () => show(k)));
$$('.ar').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.d)));
bar.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(at + d, true) } });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; runs[at].forEach(a => seen ? a.playState === 'paused' && a.play() : a.playState === 'running' && a.pause()) }, { threshold: .3 }).observe(box);
new IntersectionObserver(([e]) => hero.classList.toggle('off', !e.isIntersecting)).observe(hero);
// Riya's chat button would cover the card on phones, so it waits until you scroll past
new IntersectionObserver(([e]) => document.body.classList.toggle('meet', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' }).observe(hero);
hero.querySelector('.ul5').classList.add('on5');
show(0);
}

// the video: the clip only runs while you can see it; the button loads the full video and plays it in the same frame
const vid = document.querySelector('.jfm'), clip = vid.querySelector('.jcl'), full = vid.querySelector('.jfu'), play = vid.querySelector('.jpy'), shown = on => { vid.classList.toggle('jon', on); document.body.classList.toggle('invid', on) };
let seen = false; const still = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData;
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) { clip.pause(); full.pause() } else if (!still && !vid.matches('.jon')) clip.play().catch(() => {}) }, { threshold: .25 }).observe(vid);
const ready = () => { play.setAttribute('aria-busy', false); shown(true); clip.pause() };
const back = text => { play.setAttribute('aria-busy', false); play.querySelector('span').textContent = text; shown(false); if (!still && seen) clip.play().catch(() => {}) };
play.onclick = () => { play.setAttribute('aria-busy', true); if (full.error) full.load(); full.play().then(() => full.focus(), e => back(e.name === 'AbortError' ? 'Play video' : 'Try again')) };
full.onplaying = ready; full.onended = () => { document.fullscreenElement && document.exitFullscreen(); back('Watch again') };
// the result: each box plays its small action once, when half of it is on screen
const res = document.querySelector('.jrs'), once = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); once.unobserve(e.target) } }), { threshold: .5 });
res.querySelectorAll('.jtl').forEach(t => { t.classList.add('wait'); once.observe(t) });
// on phones the corner buttons would sit on the boxes
new IntersectionObserver(([e]) => document.body.classList.toggle('inres', e.isIntersecting), { rootMargin: '0px 0px -25% 0px' }).observe(res);
