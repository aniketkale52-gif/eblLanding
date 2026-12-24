{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, hero = $('.hero');
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .9 });

/* nav: flat at the top, glass pill after a little scroll */
const pill = () => $('#nav').classList.toggle('pill', scrollY > 24);
addEventListener('scroll', pill, { passive: true }); pill();

/* coloured dots follow the cursor and fade out around it */
const dots = $('.dots'), at = { x: innerWidth / 2, y: 300 }, set = () => { dots.style.setProperty('--x', at.x + 'px'); dots.style.setProperty('--y', at.y + 'px') };
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(), to = { x: e.clientX - b.left, y: e.clientY - b.top }; if (!dots.classList.contains('on')) Object.assign(at, to); dots.classList.add('on'); gsap.to(at, { ...to, duration: still ? 0 : .5, overwrite: true, onUpdate: set }) });
  hero.addEventListener('pointerleave', () => dots.classList.remove('on'));
}

/* students: the bubble shows only for the one you hover, tab to or tap */
const crew = $$('.st'), say = b => crew.forEach(x => x.classList.toggle('on', x === b));
crew.forEach(b => ['pointerenter', 'focus', 'click'].forEach(e => b.addEventListener(e, () => say(b))));
$('.crew').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') say(null) });
$('.crew').addEventListener('focusout', () => say(null));
document.addEventListener('pointerdown', e => { if (!e.target.closest('.st')) say(null) });

/* what we do: tabs, and a small demo that plays in the open card while it is on screen */
{
  const tabs = $$('.tabs button'), panels = $$('.hp'), bar = $('.tabs'), demos = $$('.demo'), CAPS = demos.map(d => d.dataset.cap.split('|')); // one caption per step, see .s1 to .s5 in the css
  let at = 0, step = 0, timer, seen = false;
  const last = () => CAPS[at].length - 1;
  const paint = () => {
    const d = demos[at], cap = d.lastElementChild, text = CAPS[at][step];
    for (let k = 1; k <= 5; k++) d.classList.toggle('s' + k, step >= k);
    if (cap.textContent !== text) cap.replaceChildren(Object.assign(document.createElement('span'), { textContent: text }));
  };
  const play = () => { clearTimeout(timer); if (seen && !still) timer = setTimeout(() => { step = step < last() ? step + 1 : 0; paint(); play() }, step === last() ? 3400 : 1900) };
  const show = (i, focus) => {
    at = (i + tabs.length) % tabs.length; step = still ? last() : 0;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at) });
    bar.style.setProperty('--at', at); bar.style.setProperty('--c', getComputedStyle(panels[at]).getPropertyValue('--c'));
    if (focus) tabs[at].focus();
    paint(); play();
  };
  tabs.forEach((t, k) => t.addEventListener('click', () => k !== at && show(k)));
  bar.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(at + d, true) } });
  $$('.ar').forEach(b => b.addEventListener('click', () => show(at + +b.dataset.d)));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, { threshold: .3 }).observe($('.box'));
  show(0);
}

/* courses: facts come from shared/courses.js. Each picture is one object from that job: still at first, it plays on hover */
{
  const SETS = { biz: ['banking', 'tally', 'customer', 'supply', 'research', 'crime'], tech: ['java', 'testing', 'desk', 'automation', 'aws', 'genai'], free: ['excel', 'interview', 'marketing', 'cis', 'cyber', 'powerpoint'] };
  const ic = n => `<svg class="im"><use href="#i-${n}"/></svg>`;
  // --i is the turn each part waits for. show: fades in, type: writes itself, turn: a becomes b
  const show = (i, h, c = '') => `<span class="p-in ${c}" style="--i:${i}">${h}</span>`, ghost = (i, h) => `<span class="gh">${type(i, h)}</span>`, type = (i, h) => `<span class="p-ty" style="--i:${i}">${h}</span>`, turn = (i, a, b, c = '') => `<span class="p-sw ${c}" style="--i:${i}"><span>${a}</span><span>${b}</span></span>`;
  const row = (a, b, c = '') => `<span class="p-row ${c}"><span>${a}</span>${b}</span>`, bar = (i, a, b, c = '') => `<span class="p-bar ${c}" style="--i:${i};--a:${a};--b:${b}"></span>`;
  const top = t => `<span class="p-top"><i></i><i></i><i></i>${t}</span>`;
  const ART = {
    java: `<span class="p dark">${top('Hello.java')}<span>public class Hello {<b class="cur"></b></span>${type(0, '&nbsp; String say = "Hi!";')}${type(3, '}')}${show(5, '▶ Build successful', 'ok')}</span>`,
    testing: `<span class="p">${row('<b>Test run</b>', turn(5, 'Ready', '3 passed', 'tag'))}${['Log in', 'Search', 'Pay'].map((t, i) => `<span class="p-chk"><i>${show(i + 1, ic('check'))}</i>${t}</span>`).join('')}</span>`,
    desk: `<span class="p">${row('<b>Ticket 204</b>', turn(5, 'Open', 'Solved', 'tag'))}<span>“My Wi-Fi is not working.”</span>${show(1, 'Let’s restart the router.', 'me')}${show(3, 'It works now!', 'them')}</span>`,
    automation: `<span class="p"><b>Every morning at 9</b><span class="p-flow"><i class="ball"></i>${['file', 'bolt', 'chat'].map((n, i) => `<span class="node" style="--i:${i * 2}">${ic(n)}</span>`).join('')}</span>${row('Report', turn(5, 'Waiting', 'Sent by itself', 'tag'))}</span>`,
    aws: `<span class="p sky">${ic('cloud')}<span class="p-up">${[0, 1, 2].map(i => `<i style="--i:${i}">${ic('file')}</i>`).join('')}</span>${row('Your app', turn(5, 'Uploading', 'Online', 'tag'))}</span>`,
    genai: `<span class="p"><span class="p-ask">Write a thank-you note<i>${ic('bolt')}</i></span>${ghost(1, 'Dear Ma’am, thank you for')}${ghost(3, 'your time today. I enjoyed')}${ghost(5, 'learning about the team.')}</span>`,
    banking: `<span class="p">${row(`<span class="p-ic">${ic('card')}</span>`, '<span>Savings account</span>')}<span class="p-big">${turn(3, '₹12,400', '₹14,900')}</span>${show(1, row('Money received', '<b>+ ₹2,500</b>'), 'note')}</span>`,
    tally: `<span class="p"><b>Invoice 27</b>${row('Two chairs', '<span>₹1,000</span>')}${row('GST 18%', turn(1, '…', '₹180'))}${row('<b>Total</b>', turn(3, '…', '<b>₹1,180</b>'), 'sum')}</span>`,
    customer: `<span class="p"><span class="them">Where is my order?</span>${show(1, 'Let me check for you.', 'me')}${show(3, 'It reaches you today!', 'me')}${show(5, `Thank you ${ic('heart')}`, 'them')}</span>`,
    supply: `<span class="p"><b>Order 118</b><span class="p-way"><i class="p-go">${ic('box')}</i>${ic('pin')}</span>${row('Mumbai to Pune', turn(5, 'Packed', 'Delivered', 'tag'))}</span>`,
    research: `<span class="p"><b>Tea or coffee?</b>${row('Tea', turn(2, '?', '64%'))}${bar(0, .12, .64)}${row('Coffee', turn(2, '?', '36%'))}${bar(1, .12, .36, 'g')}</span>`,
    crime: `<span class="p"><i class="scan"></i>${row('₹800', '<span>Groceries</span>')}${row('₹1,200', '<span>Phone bill</span>')}${row('₹9,00,000', turn(3, 'Unknown', 'Check this', 'tag'), 'odd')}${row('₹450', '<span>Bus pass</span>')}</span>`,
    excel: `<span class="p"><span class="p-fx"><i>fx</i>${type(0, '=SUM(B1:B3)')}</span><span class="p-grid">${['Rent', '30', 'Food', '33', 'Bus', '47'].map(t => `<span>${t}</span>`).join('')}<span><b>Total</b></span><span class="hit">${turn(3, '&nbsp;', '<b>110</b>')}</span></span></span>`,
    interview: `<span class="p"><b>“Tell me about yourself.”</b>${['Say who you are', 'Share one thing you did', 'Say why this job'].map((t, i) => `<span class="p-chk"><i>${show(i * 2 + 1, ic('check'))}</i>${t}</span>`).join('')}</span>`,
    marketing: `<span class="p"><span class="p-ask"><span class="p-ph">Search</span>${type(0, 'cake shop near me')}<i>${ic('trend')}</i></span><span class="p-rank"><span>City Bakes</span><span>Sweet Corner</span><span class="mine">Your shop</span></span></span>`,
    cis: `<span class="p talk"><span class="p-mic">${ic('mic')}</span><span class="wv">${'<i></i>'.repeat(9)}</span><span class="p-say">${['Hello', 'everyone,', 'I’m', 'happy', 'to', 'be', 'here.'].map((t, i) => `<span class="word" style="--i:${i * .8}">${t}</span>`).join(' ')}</span></span>`,
    cyber: `<span class="p">${row('<b>New password</b>', `<span class="p-ic">${ic('shield')}</span>`)}<span class="p-ask"><span class="p-pw">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<i class="${i > 3 ? 'p-in' : ''}" style="--i:${(i - 3) * .5}"></i>`).join('')}</span></span>${bar(1, .25, 1)}${row('Strength', turn(4, 'Weak', 'Strong', 'tag'))}</span>`,
    powerpoint: `<span class="p slide"><b>My first presentation</b><span class="p-sl"><span>${ghost(1, '• Who we are')}${ghost(2, '• What we do')}${ghost(3, '• What comes next')}</span><span class="p-col">${[.45, .7, 1].map((h, i) => `<i style="--h:${h};--i:${i + 3}"></i>`).join('')}</span></span></span>`,
  };
  console.assert(Object.values(SETS).flat().length === COURSES.length && COURSES.every(c => ART[c.id]), 'every course is shown once, with its own picture');
  const cards = $('#cards'), picks = $$('.pick button');
  const card = id => { const c = COURSES.find(x => x.id === id); return `<li><a href="../register/index.html"><span class="pic" aria-hidden="true">${ART[id]}</span><h3>${c.name}</h3><p>${c.line}</p><span class="facts"><span>${c.hours} hours</span><span>${feeText(c)}</span><b>Register<svg class="im" aria-hidden="true"><use href="#i-arrow"/></svg></b></span></a></li>` };
  // no hover on touch screens, so there a card plays once it is fully in view
  const touch = !matchMedia('(hover:hover)').matches && new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('play', e.isIntersecting)), { threshold: .85 });
  const all = $('.all .more');
  // three per tab; 'all' shows every course
  const fill = g => { const every = g === 'all'; picks.forEach(x => x.setAttribute('aria-pressed', x.dataset.g === g)); all.setAttribute('aria-expanded', every); all.firstChild.textContent = every ? 'Show fewer' : 'View all courses'; cards.innerHTML = (every ? Object.values(SETS).flat() : SETS[g].slice(0, 3)).map(card).join(''); cards.scrollLeft = 0; if (touch) { touch.disconnect(); $$('.cards a').forEach(a => touch.observe(a)) } };
  const rise = () => still || gsap.from('.cards li', { y: 28, opacity: 0, duration: .6, stagger: .06, clearProps: 'all' });
  picks.forEach(b => b.addEventListener('click', () => { fill(b.dataset.g); rise() }));
  all.addEventListener('click', () => { const open = all.getAttribute('aria-expanded') === 'true'; fill(open ? 'biz' : 'all'); rise(); if (open) $('#courses').scrollIntoView() });
  fill('biz');
  if (!still) ScrollTrigger.create({ trigger: cards, start: 'top 85%', once: true, onEnter: rise });
}

/* scholarships: the slip follows the two answers */
{
  const form = $('#aid'), slip = $('.slip'), rs = n => '₹' + n.toLocaleString('en-IN');
  const work = (fee, inc) => ({
    low: ['− ' + rs(fee), 'You could pay', rs(0), 'Bring proof of your family income when you join.'],
    high: [rs(0), 'You pay', rs(fee), 'Want to try first? Some courses are free for everyone.'],
    unsure: ['We’ll check', 'You could pay', `${rs(0)} to ${rs(fee)}`, 'That’s okay. Register and we’ll help you check.'] })[inc];
  console.assert(work(2000, 'low')[2] === '₹0' && work(2000, 'high')[2] === '₹2,000', 'scholarship sums');
  form.aidc.innerHTML = COURSES.filter(c => c.fee).map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  const show = () => { const c = COURSES.find(x => x.id === form.aidc.value), inc = form.inc.value, [off, who, total, say] = work(c.fee, inc);
    slip.dataset.inc = inc; $('.slip h3').textContent = c.name; $('.slip .fee').textContent = rs(c.fee); $('.slip .off').textContent = off; $('.slip .tot span').textContent = who; $('.slip .tot b').textContent = total; $('.aid-say').textContent = say };
  form.addEventListener('change', e => { show(); if (e.target.name === 'inc') $('.paper').scrollIntoView({ block: 'nearest' }); still || gsap.fromTo('.slip .tot b', { scale: .8, opacity: .3 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2.5)' }) });
  $('.slip .more').addEventListener('click', () => $('[data-g=free]').click());
  show();
}

/* Riya waves hello, then again after a 3 second rest. The still picture stays for reduced motion, or if her parts can't load */
if (!still) {
  const box = $('.hey-riya'), cv = box.lastElementChild, ctx = cv.getContext('2d'), riya = new RiyaMachine(), atlas = new Image();
  let on = false, last = 0, rest = 2.6;
  const draw = now => {
    if (!on) return;
    const dt = Math.min(Math.max(now - last, 0) / 1000, .1); last = now;
    if (riya.state === 'idle' && (rest += dt) >= 3) { rest = 0; riya.fire('wave') }
    const { pose, overlay } = riya.advance(dt), px = Math.round(box.clientWidth * Math.min(devicePixelRatio, 2));
    if (cv.width !== px) cv.width = cv.height = px;
    drawRiya(ctx, atlas, RIYA_ATLAS, pose, px, overlay); box.classList.add('on'); requestAnimationFrame(draw);
  };
  atlas.onload = () => new IntersectionObserver(([e]) => { if (e.isIntersecting === on) return; on = e.isIntersecting; last = performance.now(); if (on) requestAnimationFrame(draw) }).observe(box);
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { atlas.src = '../shared/assets/riya_atlas.webp'; io.disconnect() } }, { rootMargin: '600px' }).observe(box);
}

/* entrance */
if (!still) {
  gsap.from('.msg > *', { y: 28, opacity: 0, stagger: .1, clearProps: 'all' });
  gsap.fromTo('.flow', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.8, ease: 'power2.inOut', clearProps: 'clipPath' });
  gsap.from('.ring', { scale: .9, opacity: 0, duration: 1.6, clearProps: 'all' });
  gsap.from('.crew li', { yPercent: 60, opacity: 0, stagger: { each: .07, from: 'center' }, delay: .35, duration: 1, clearProps: 'all' });
  gsap.from('.trust h2, .belt, .nums', { y: 40, opacity: 0, stagger: .12, clearProps: 'all', scrollTrigger: { trigger: '.trust', start: 'top 78%', once: true } });
  gsap.from('.how h2, .lead, .ctl, .box', { y: 40, opacity: 0, stagger: .1, clearProps: 'all', scrollTrigger: { trigger: '.how', start: 'top 72%', once: true } });
  gsap.from('.sto li', { y: 60, rotation: 10, opacity: 0, stagger: .12, duration: .8, ease: 'back.out(1.4)', clearProps: 'all', scrollTrigger: { trigger: '.sto ul', start: 'top 80%', once: true } });
  gsap.from('.hey-say', { scale: .6, opacity: 0, duration: .6, ease: 'back.out(1.7)', clearProps: 'all', scrollTrigger: { trigger: '.hey', start: 'top 70%', once: true } });
  $$('.nums dd').forEach(d => { const end = +d.dataset.n, unit = d.textContent.replace(/[\d.]+/, ''), n = { v: 0 }, dec = end % 1 ? 1 : 0;
    gsap.to(n, { v: end, duration: 1.6, scrollTrigger: { trigger: '.nums', start: 'top 88%', once: true }, onUpdate: () => d.textContent = n.v.toFixed(dec) + unit }) });
}
}
