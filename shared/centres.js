/* "Is there a centre near you?" for V1, V2 and V4: pick a state, see its cities. */
// Every centre edubridgeindia.com's own search returned on 24 Dec 2026: 19 of the 95 cities it lists.
// shortcut: typed in by hand without addresses, load centres from the API when live
const CENTRES = [ // state, city, centres, what you can learn
  ['Andhra Pradesh', 'Visakhapatnam', 2, 'IT, banking and finance'],
  ['Haryana', 'Gurugram', 2, 'IT, banking and finance'],
  ['Himachal Pradesh', 'Chamba', 1, 'Retail and hospitality'],
  ['Himachal Pradesh', 'Shimla', 1, 'Retail and hospitality'],
  ['Karnataka', 'Bengaluru', 2, 'IT, banking, Tally and service desk'],
  ['Karnataka', 'Hubballi', 1, 'Banking and finance'],
  ['Karnataka', 'Mysuru', 1, 'Banking and finance'],
  ['Maharashtra', 'Mumbai', 1, 'IT'],
  ['Maharashtra', 'Nashik', 1, 'Banking, finance, Tally and GST'],
  ['Maharashtra', 'Palghar', 1, 'Banking, finance, Tally and GST'],
  ['Maharashtra', 'Pune', 3, 'IT, banking and service desk'],
  ['Maharashtra', 'Thane', 2, 'IT, banking, Tally and GST'],
  ['Odisha', 'Bhubaneswar', 1, 'Banking and finance'],
  ['Rajasthan', 'Jaipur', 2, 'Banking, finance and tailoring'],
  ['Rajasthan', 'Jodhpur', 1, 'Front office'],
  ['Tamil Nadu', 'Chennai', 5, 'IT, banking, finance, Tally and GST'],
  ['Telangana', 'Hyderabad', 3, 'IT, banking and finance'],
  ['Uttar Pradesh', 'Noida', 2, 'IT, banking and finance'],
  ['West Bengal', 'Kolkata', 1, 'IT and finance']];
const OTHERS = 'Andaman and Nicobar Islands,Arunachal Pradesh,Assam,Bihar,Chandigarh,Chhattisgarh,Dadra and Nagar Haveli and Daman and Diu,Delhi,Goa,Gujarat,Jammu and Kashmir,Jharkhand,Kerala,Ladakh,Lakshadweep,Madhya Pradesh,Manipur,Meghalaya,Mizoram,Nagaland,Puducherry,Punjab,Sikkim,Tripura,Uttarakhand'.split(',');
const NEAR = { Delhi: 'Gurugram and Noida are right next door.', Puducherry: 'Chennai is the closest one.' };
if (document.querySelector('#state')) {
  const $ = s => document.querySelector(s), pick = $('#state'), states = [...new Set(CENTRES.map(c => c[0]))].sort();
  console.assert(states.length + OTHERS.length === 36 && !states.some(s => OTHERS.includes(s)), 'every state and union territory is listed once');
  const opts = list => list.map(s => `<option>${s}</option>`).join('');
  pick.innerHTML = `<optgroup label="With a centre">${opts(states)}</optgroup><optgroup label="Other states">${opts(OTHERS)}</optgroup>`;
  pick.value = 'Maharashtra';
  const show = () => { const s = pick.value, here = CENTRES.filter(c => c[0] === s), n = here.reduce((sum, c) => sum + c[2], 0);
    $('.cf-sum').textContent = n ? `${n} ${n > 1 ? 'centres' : 'centre'} in ${here.length > 1 ? here.length + ' cities' : here[0][1]}` : `We’re not in ${s} yet`;
    $('.cf-list').innerHTML = here.map(([, city, , learn]) => `<li><b>${city}</b>${learn}</li>`).join('');
    $('.cf-none').textContent = n ? '' : NEAR[s] || 'You can still start with a free course, and we’ll help you find the closest centre.';
    $('.cf-none').hidden = $('.cf-free').hidden = !!n };
  pick.addEventListener('change', () => { show();
    matchMedia('(prefers-reduced-motion:reduce)').matches || gsap.from('.cf-sum, .cf-list li, .cf-none', { y: 8, opacity: 0, duration: .4, stagger: .04, clearProps: 'all' }) });
  $('.cf-free').addEventListener('click', () => $('[data-g=free]')?.click());
  show();
}
