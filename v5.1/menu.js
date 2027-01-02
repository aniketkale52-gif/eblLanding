/* menu: "What we offer" opens a panel on hover, on tap or with the small arrow button; phones get the same links as one fold-out row.
   Runs after flow.js, which copies the plain links into the phone menu; without this file all of them stay plain links. */
{
const nav = document.querySelector('.bar nav'), phone = document.querySelector('.mm>div'), deck = document.querySelector('.deck'), HOME = deck.hidden ? 'index.html' : '';   // other pages carry the deck hidden, only for these previews
const im = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`, row = (i, t, d) => `${im(i)}<span><b>${t}</b><small>${d}</small></span>`;

/* tab and scene in the hero that show each one; the preview is a copy of that scene */
const tools = [['shield', 'Job Readiness Test', 'See your grade and next step', 0, 2, 'jree.html'], ['chat', 'Speak English with Riya', 'A little every day, no marks', 1, 0, 'voice.html'], ['case', 'Resume and interviews', 'Get ready, then apply for jobs', 2, 0, 'sahicareer.html'], ['plane', 'International placement', 'Nurses to Germany first', 3, 0]];
const tool = ([i, t, d, tab, sc, page]) => `<a ${page ? `href="${page}"` : `href="${HOME}#tb${tab}" data-tab="${tab}" data-sc="${sc}"`}>${row(i, t, d)}</a>`;
const shot = (tab, sc) => { const s = deck.querySelectorAll('.pan5')[tab].querySelectorAll('.sc')[sc].cloneNode(true); s.className = 'sc'; return `<div class="art" aria-hidden="true">${s.outerHTML}</div>` };

const PANELS = { 'What we offer': `<ul class="ml5">${tools.map(t => `<li data-tone="${t[3]}">${tool(t)}${shot(t[3], t[4])}</li>`).join('')}</ul>` };
const FOLDS = { 'What we offer': tools.map(tool).join('') };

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
  const at = m.w.getBoundingClientRect(), wide = m.p.offsetWidth, bar = nav.parentElement.getBoundingClientRect();   // the panel stays inside the bar's own edges
  m.p.style.left = Math.max(bar.left, Math.min(bar.right - wide, at.left + at.width / 2 - wide / 2)) - nav.getBoundingClientRect().left + 'px';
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
console.assert(tools.every(t => deck.querySelectorAll('.pan5')[t[3]].querySelectorAll('.sc')[t[4]]), 'every preview copies a real scene');
}
