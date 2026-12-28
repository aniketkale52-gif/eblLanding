/* menu: Courses, Programmes and Get job-ready open a panel on hover, on tap or with the small arrow button; phones get the same links as fold-out rows.
   Runs after flow.js, which copies the plain links into the phone menu; without this file all of them stay plain links. */
{
const nav = document.querySelector('.bar nav'), phone = document.querySelector('.mm>div'), deck = document.querySelector('.deck'), REG = '../register/index.html', HOME = deck.hidden ? 'index.html' : '';   // other pages carry the deck hidden, only for these previews
const im = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`, row = (i, t, d) => `${im(i)}<span><b>${t}</b><small>${d}</small></span>`;
const find = `<a class="lk5" href="${HOME}#courses">${im('pin')}Find a course near you${im('arrow')}</a>`;

const topics = [['money', 'card', 'Finance', 'Banking, Tally and GST'], ['tech', 'cloud', 'IT and software', 'Java, testing, cloud and AI'], ['biz', 'trend', 'Business', 'Marketing and supply chain'], ['office', 'file', 'Office skills', 'Excel, slides and interviews']];
const programmes = [['centre', 'Skills to Win', 'Banking, IT and retail', HOME + '#courses'], ['ailab', 'School of AI', 'AI and cybersecurity', REG], ['germany', 'Work in Germany', 'For nurses, to begin', HOME + '#germany']];
const more = [['case', 'Earn while you learn', REG], ['heart', 'See if I qualify for free', '../v4/index.html#scholarships'], ['pin', 'Learn at your college', HOME + '#places']];
/* tab and scene in the hero that show each one; the preview is a copy of that scene */
const tools = [['shield', 'Job Readiness Test', 'See your grade and next step', 0, 2], ['chat', 'Speak English with Riya', 'A little every day, no marks', 1, 0], ['file', 'Resume', 'One that hiring software can read', 2, 0], ['mic', 'Practice interviews', 'On video, at home', 2, 1], ['case', 'Jobs', 'Find one that fits you, and apply', 2, 2]];
const tool = ([i, t, d, tab, sc]) => `<a href="${HOME}#tb${tab}" data-tab="${tab}" data-sc="${sc}">${row(i, t, d)}</a>`;
const shot = (tab, sc) => { const s = deck.querySelectorAll('.pan5')[tab].querySelectorAll('.sc')[sc].cloneNode(true); s.className = 'sc'; return `<div class="art" data-tone="${tab}" aria-hidden="true">${s.outerHTML}</div>` };
const course = c => `<li><a href="${REG}"><b>${c.name}</b><small>${c.hours} hours</small><small class="fee5">${feeText(c)}</small>${im('arrow')}</a></li>`;

const PANELS = {
  Courses: `<ul class="ml5">${topics.map(([k, i, t, d]) => `<li><button>${row(i, t, d)}</button><div class="mr5"><p>Pick a course to register</p><ul>${COURSES.filter(c => c.topic === k).map(course).join('')}</ul></div></li>`).join('')}<li>${find}</li></ul>`,
  Programmes: `<ul class="mc5">${programmes.map(([k, t, d, h]) => `<li><a href="${h}"><b>${t}</b><small>${d}</small><span class="pic5" aria-hidden="true">${`<img src="img/places/${k}.webp" width="560" height="651" alt="" loading="lazy">`.repeat(2)}</span></a></li>`).join('')}</ul><div class="mo5"><p>More ways in</p>${more.map(([i, t, h]) => `<a href="${h}">${im(i)}<b>${t}</b>${im('arrow')}</a>`).join('')}</div>`,
  'Get job-ready': `<ul class="ml5">${tools.map(t => `<li>${tool(t)}${shot(t[3], t[4])}</li>`).join('')}</ul>`,
};
const FOLDS = {
  Courses: find + `<p>Free online courses</p>` + ['excel', 'interview', 'marketing'].map(id => COURSES.find(c => c.id === id)).map(c => `<a href="${REG}">${im('check')}<span><b>${c.name}</b><small>${c.hours} hours</small></span></a>`).join(''),
  Programmes: programmes.map(([k, t, d, h]) => `<a href="${h}"><img src="img/places/${k}.webp" width="560" height="651" alt="" loading="lazy">${`<span><b>${t}</b><small>${d}</small></span>`}</a>`).join('') + more.map(([i, t, h]) => `<a href="${h}">${im(i)}<span><b>${t}</b></span></a>`).join(''),
  'Get job-ready': tools.map(tool).join(''),
};

const word = (box, t) => [...box.children].find(a => a.textContent === t);
for (const t in FOLDS) word(phone, t).outerHTML = `<details name="fold5"><summary>${t}${im('chev')}</summary><div>${FOLDS[t]}</div></details>`;

const words = Object.keys(PANELS).map((t, i) => {
  const a = word(nav, t), w = document.createElement('span'), b = document.createElement('button'), p = document.createElement('div');
  w.className = 'mw5'; a.replaceWith(w); w.append(a, b);
  b.innerHTML = im('chev'); b.ariaLabel = t + ' menu'; b.ariaExpanded = 'false'; b.setAttribute('aria-controls', p.id = 'mp5-' + i);
  p.className = 'mp5'; p.innerHTML = PANELS[t]; w.append(p);
  return { w, a, b, p };
});
let on = null, wait;
const soon = (f, ms) => { clearTimeout(wait); wait = setTimeout(f, ms) };
const pick = li => { for (const x of li.parentElement.children) { x.classList.toggle('on', x === li); x.querySelector('.sc')?.classList.toggle('now', x === li) } };
const open = m => {
  clearTimeout(wait); if (m === on) return;
  on = m; for (const x of words) { x.w.classList.toggle('on', x === m); x.b.ariaExpanded = x === m }
  if (!m) return;
  const at = m.w.getBoundingClientRect(), wide = m.p.offsetWidth, room = document.documentElement.clientWidth;
  m.p.style.left = Math.max(16, Math.min(room - wide - 16, at.left + at.width / 2 - wide / 2)) - nav.getBoundingClientRect().left + 'px';
  const first = m.p.querySelector('.ml5>li'); if (first) pick(first);
};
for (const m of words) {
  m.w.addEventListener('pointerenter', e => e.pointerType === 'mouse' && soon(() => open(m), on ? 90 : 60));
  m.w.addEventListener('pointerleave', e => e.pointerType === 'mouse' && soon(() => open(null), 220));
  m.b.addEventListener('click', () => open(on === m && !m.w.matches(':hover') ? null : m));
  /* a finger can't hover: the first tap on the word opens the panel, the second follows the link */
  m.a.addEventListener('click', e => { if (matchMedia('(hover:none)').matches && on !== m) { e.preventDefault(); e.stopPropagation(); open(m) } });
  m.p.addEventListener('pointerover', e => { const li = e.target.closest('.ml5>li'); if (li && !li.matches('.on') && li.children[1] && e.pointerType === 'mouse') soon(() => pick(li), 70); else if (on === m) clearTimeout(wait) });
  m.p.addEventListener('click', e => { const li = e.target.closest('.ml5>li'); if (e.target.closest('button')) pick(li) });
  m.p.addEventListener('focusin', e => { const li = e.target.closest('.ml5>li'); if (li?.children[1]) pick(li) });
  m.w.addEventListener('focusout', e => on === m && e.relatedTarget && !m.w.contains(e.relatedTarget) && open(null));
  m.w.addEventListener('keydown', e => { if (e.key === 'Escape' && on) { open(null); m.b.focus() } });
}
document.addEventListener('click', e => { if (on && (e.target.closest('a') || !on.w.contains(e.target))) open(null) });
/* the three pictures load as the mouse nears the menu, not with the page */
nav.addEventListener('pointerenter', () => { for (const [k] of programmes) new Image().src = `img/places/${k}.webp` }, { once: true });
console.assert(tools.every(t => deck.querySelectorAll('.pan5')[t[3]].querySelectorAll('.sc')[t[4]]), 'every preview copies a real scene');
}
