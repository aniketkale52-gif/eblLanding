/* All the terms on one page. The menu opens the part you are reading and follows you as you scroll.
   The text is TERMS in shared/terms-page.js, word for word and in its own order. Only the short menu names are written here. */
{
const MENU = [
  ['About these terms', { updation_of_term: 'Updates to these terms', EduBridge_NSDC_Partnership: 'NSDC partnership' }],
  ['Privacy policy', { EduBridge_Privacy_Policy: 'About this policy' }, true], // true: list the headings inside it too
  ['Fees and payments', { EduBridge_Pricing_And_Refund_Policy: 'Fees and refunds', Payment_Fraud_Prevention_Policy: 'Payment fraud prevention', Payment_EMI_Provider_Relationship: 'EMI providers' }],
  ['Honor code', { EduBridge_Honor_code: 'Honor code' }],
  ['Terms of use', { acceptance_terms_and_conditions: 'Accepting the terms' }, true],
  ['Offers and partners', { t_andc_referandearn: 'Refer and earn', educational_partners_and_accreditation: 'Partners and accreditation', sys_dgt_tpp: 'Digit Total Protect policy' }],
  ['Programs', { program_related_key_t_n_c: 'Key program terms', elc_tc: 'Elite Learner’s Club' }],
  ['Revision', { revision: 'Revision' }],
];
const box = document.querySelector('#all-terms'), still = matchMedia('(prefers-reduced-motion:reduce)');
box.innerHTML = `<div class="tsel"><select aria-label="Pick a topic"></select></div><nav class="toc" aria-label="Topics"></nav><div class="tdoc">${TERMS}</div>`;
const toc = box.querySelector('.toc'), pick = box.querySelector('select'), docs = [...box.querySelectorAll('article')];
for (const d of docs) { d.hidden = false; d.querySelector('h2').insertAdjacentHTML('afterend', `<p class="tv">${d.dataset.v}</p>`) }

// "2. DATA OWNERSHIP" reads as "Data ownership" in the menu
const plain = h => { const t = h.textContent.replace(/^\d+\.\s*/, '').trim(); return t === t.toUpperCase() ? (t[0] + t.slice(1).toLowerCase()).replace('edubridge', 'EduBridge') : t };
const groups = MENU.map(([name, items, inside]) => {
  const links = Object.entries(items);
  if (inside) document.getElementById(links[0][0]).querySelectorAll('h3').forEach((h, i) => { h.id = `${links[0][0]}-${i + 1}`; links.push([h.id, plain(h)]) });
  return { name, links };
});
console.assert(docs.map(d => d.id).join() === MENU.flatMap(m => Object.keys(m[1])).join(), 'terms.js: MENU and the terms do not match');

toc.innerHTML = groups.map(({ name, links }, i) => links.length < 2 ? `<a class="tone" href="#${links[0][0]}">${name}</a>`
  : `<div class="tgr"><button type="button" aria-expanded="false" aria-controls="tg${i}">${name}<svg class="im" aria-hidden="true"><use href="#i-chev"/></svg></button><div class="tin" id="tg${i}"><div>${links.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div></div></div>`).join('');
pick.innerHTML = groups.map(({ name, links }) => links.length < 2 ? `<option value="${links[0][0]}">${name}</option>`
  : `<optgroup label="${name}">${links.map(([id, t]) => `<option value="${id}">${t}</option>`).join('')}</optgroup>`).join('');

const spots = groups.flatMap(g => g.links.map(([id]) => document.getElementById(id)));
const open = (g, on) => { g.classList.toggle('open', on); g.firstChild.setAttribute('aria-expanded', on) };
let now, going;
function mark(el) {
  if (el === now) return;
  now = el; pick.value = el.id;
  toc.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const a = toc.querySelector(`a[href="#${el.id}"]`), mine = a.closest('.tgr');
  a.setAttribute('aria-current', 'true');
  for (const g of toc.querySelectorAll('.tgr')) { if (g !== mine || !g.classList.contains('open')) open(g, g === mine); g.classList.toggle('here', g === mine) }
  keep();
}
// the menu scrolls by itself, so the part you are reading stays in sight
const keep = () => { const a = toc.querySelector('[aria-current]'); if (a) toc.scrollTo({ top: toc.scrollTop + a.getBoundingClientRect().top - toc.getBoundingClientRect().top - toc.clientHeight / 2, behavior: still.matches ? 'auto' : 'smooth' }) };
toc.addEventListener('transitionend', e => { if (e.target.classList.contains('tin') && e.target.parentNode.classList.contains('here')) keep() });

function read() {
  pick.parentNode.classList.toggle('stuck', box.getBoundingClientRect().top < 50);
  if (going) return;
  const line = Math.min(220, innerHeight * .35);
  let at = spots[0];
  for (const s of spots) if (s.getBoundingClientRect().top <= line) at = s; else break;
  mark(at);
}
// a click marks its part at once and holds it while the page travels there
const hold = id => { const el = spots.find(s => s.id === id); if (!el) return; mark(el); clearTimeout(going); going = setTimeout(land, 1500) };
const land = () => { clearTimeout(going); going = 0 };
addEventListener('scroll', read, { passive: true });
addEventListener('scrollend', land);
addEventListener('click', e => { const a = e.target.closest?.('a[href*="#"]'); if (a) hold(decodeURIComponent(a.hash.slice(1))) });
pick.addEventListener('change', () => { hold(pick.value); if (location.hash === '#' + pick.value) now.scrollIntoView(); else location.hash = pick.value });
toc.addEventListener('click', e => { const b = e.target.closest('button'); if (b) open(b.parentNode, !b.parentNode.classList.contains('open')) });

const first = spots.find(s => '#' + s.id === location.hash); // the text is added after the page loads, so a direct link needs a hand
if (first) first.scrollIntoView({ behavior: 'instant' });
read();
}
