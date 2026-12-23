/* "Is there a centre near you?" for V1, V2 and V4: pick a state, the map glides there and names its cities. */
// Every centre edubridgeindia.com's own search returned on 24 Dec 2026: 19 of the 95 cities it lists.
// shortcut: typed in by hand without addresses, load centres from the API when live
const CENTRES = [ // state, city, centres, what you can learn, longitude, latitude, name sits on the left of its dot
  ['Andhra Pradesh', 'Visakhapatnam', 2, 'IT, banking and finance', 83.2, 17.7],
  ['Haryana', 'Gurugram', 2, 'IT, banking and finance', 77, 28.3],
  ['Himachal Pradesh', 'Chamba', 1, 'Retail and hospitality', 76.1, 32.6, 1],
  ['Himachal Pradesh', 'Shimla', 1, 'Retail and hospitality', 77.2, 31.1],
  ['Karnataka', 'Bengaluru', 2, 'IT, banking, Tally and service desk', 77.6, 13],
  ['Karnataka', 'Hubballi', 1, 'Banking and finance', 75.1, 15.4],
  ['Karnataka', 'Mysuru', 1, 'Banking and finance', 76.6, 12.3, 1],
  ['Maharashtra', 'Mumbai', 1, 'IT', 72.9, 18.9, 1],
  ['Maharashtra', 'Nashik', 1, 'Banking, finance, Tally and GST', 73.8, 20],
  ['Maharashtra', 'Palghar', 1, 'Banking, finance, Tally and GST', 72.8, 19.9, 1],
  ['Maharashtra', 'Pune', 3, 'IT, banking and service desk', 73.9, 18.4],
  ['Maharashtra', 'Thane', 2, 'IT, banking, Tally and GST', 73.2, 19.3],
  ['Odisha', 'Bhubaneswar', 1, 'Banking and finance', 85.8, 20.3],
  ['Rajasthan', 'Jaipur', 2, 'Banking, finance and tailoring', 75.8, 26.9],
  ['Rajasthan', 'Jodhpur', 1, 'Front office', 73, 26.3],
  ['Tamil Nadu', 'Chennai', 5, 'IT, banking, finance, Tally and GST', 80.2, 13.1],
  ['Telangana', 'Hyderabad', 3, 'IT, banking and finance', 78.5, 17.4],
  ['Uttar Pradesh', 'Noida', 2, 'IT, banking and finance', 77.6, 28.6],
  ['West Bengal', 'Kolkata', 1, 'IT and finance', 88.4, 22.6]];
{
  const OTHERS = 'Andaman and Nicobar Islands,Arunachal Pradesh,Assam,Bihar,Chandigarh,Chhattisgarh,Dadra and Nagar Haveli and Daman and Diu,Delhi,Goa,Gujarat,Jammu and Kashmir,Jharkhand,Kerala,Ladakh,Lakshadweep,Madhya Pradesh,Manipur,Meghalaya,Mizoram,Nagaland,Puducherry,Punjab,Sikkim,Tripura,Uttarakhand'.split(',');
  const NEAR = { Delhi: 'Gurugram and Noida are right next door.', Puducherry: 'Chennai is the closest one.' };
  // one landmark a state, drawn in four flat colours: a violet, b gold, c navy, d pale
  const ART = {
    'Maharashtra': '<path class="b" d="M10 74V38h18V28h40v10h18v36z"/><path class="c" d="M37 74V52a11 11 0 0 1 22 0v22zM16 74V58a5 5 0 0 1 10 0v16zM70 74V58a5 5 0 0 1 10 0v16z"/><path class="a" d="M27 28V17a4 4 0 0 1 8 0v11zM61 28V17a4 4 0 0 1 8 0v11zM38 28a10 10 0 0 1 20 0z"/>',
    'Telangana': '<path class="b" d="M24 74V40h48v34z"/><path class="d" d="M24 32h48v8H24z"/><path class="c" d="M36 74V60a12 12 0 0 1 24 0v14zM30 35h5v5h-5zM40 35h5v5h-5zM51 35h5v5h-5zM61 35h5v5h-5z"/><path class="a" d="M15 74V22h10v52zM71 74V22h10v52zM13 22c0-6 5-8 7-14 2 6 7 8 7 14zM69 22c0-6 5-8 7-14 2 6 7 8 7 14z"/>',
    'Rajasthan': '<path class="b" d="M10 74V56a8 8 0 0 1 14-5V42a8 8 0 0 1 14-5V22a10 10 0 0 1 20 0v15a8 8 0 0 1 14 5v9a8 8 0 0 1 14 5v18z"/><path class="c" d="M44 34V24a4 4 0 0 1 8 0v10zM29 54v-8a3 3 0 0 1 6 0v8zM45 54v-8a3 3 0 0 1 6 0v8zM61 54v-8a3 3 0 0 1 6 0v8zM14 70v-9a3 3 0 0 1 6 0v9zM29 70v-9a3 3 0 0 1 6 0v9zM45 74V62a3 3 0 0 1 6 0v12zM61 70v-9a3 3 0 0 1 6 0v9zM76 70v-9a3 3 0 0 1 6 0v9z"/>',
    'Karnataka': '<path class="d" d="M8 74V46h80v28z"/><path class="a" d="M28 46v-8h40v8zM13 50h5v20h-5zM23 50h5v20h-5zM33 50h5v20h-5zM58 50h5v20h-5zM68 50h5v20h-5zM78 50h5v20h-5zM6 70h84v5H6z"/><path class="b" d="M33 38a15 16 0 0 1 30 0zM10 46a7 7 0 0 1 14 0zM72 46a7 7 0 0 1 14 0z"/><path class="c" d="M47 12h2v11h-2zM43 74V58a5 5 0 0 1 10 0v16z"/>',
    'Tamil Nadu': '<path class="b" d="M20 74l4-16h48l4 16z"/><path class="a" d="M26 56l3-12h38l3 12z"/><path class="b" d="M32 42l3-11h26l3 11z"/><path class="a" d="M37 29l3-9h16l3 9z"/><path class="d" d="M38 18a10 9 0 0 1 20 0z"/><path class="c" d="M42 74V64a6 6 0 0 1 12 0v10zM45 47h6v6h-6zM36 48h4v5h-4zM56 48h4v5h-4zM46 34h4v5h-4z"/>',
    'Odisha': '<circle class="b" cx="48" cy="42" r="32"/><circle class="d" cx="48" cy="42" r="24"/><path class="c" d="M46.5 18h3v48h-3zM24 40.5h48v3H24zM30 26l2-2 34 34-2 2zM64 24l2 2-34 34-2-2z"/><circle class="a" cx="48" cy="42" r="8"/>',
    'West Bengal': '<path class="d" d="M2 66h92v10H2z"/><path class="c" d="M2 58h92v5H2z"/><path fill="none" class="l" d="M4 58L28 18Q48 46 68 18L92 58M28 18v40M68 18v40M16 38v20M38 29v29M48 32v26M58 29v29M80 38v20"/><path class="b" d="M24 12h8v54h-8zM64 12h8v54h-8z"/>',
    'Uttar Pradesh': '<path class="d" d="M24 70V46h48v24z"/><path class="b" d="M36 46c-9-13 6-18 12-30 6 12 21 17 12 30zM25 46a5 6 0 0 1 10 0zM61 46a5 6 0 0 1 10 0z"/><path class="c" d="M41 70V58a7 7 0 0 1 14 0v12zM29 66v-9a3 3 0 0 1 6 0v9zM61 66v-9a3 3 0 0 1 6 0v9z"/><path class="a" d="M10 70V28h6v42zM80 70V28h6v42zM9 28a4 5 0 0 1 8 0zM79 28a4 5 0 0 1 8 0zM5 70h86v5H5z"/>',
    'Himachal Pradesh': '<circle class="b" cx="74" cy="22" r="10"/><path class="a" d="M4 74l30-50 17 28 11-16 30 38z"/><path class="d" d="M34 24L23 42l6 4 5-5 6 5 5-3zM62 36l-7 10 6 3 5-4 4 1z"/><path class="c" d="M18 74v-4h-7l6-9h-4l7-10 7 10h-4l6 9h-7v4zM76 74v-4h-6l5-8h-3l6-9 6 9h-3l5 8h-6v4z"/>',
    'Haryana': '<path class="a" d="M12 74V34h20v40z"/><path class="b" d="M36 74V12l22 8v54z"/><path class="d" d="M62 74V42h22v32z"/><path class="c" d="M17 40h4v5h-4zM24 40h4v5h-4zM17 50h4v5h-4zM24 50h4v5h-4zM17 60h4v5h-4zM24 60h4v5h-4zM42 26h4v6h-4zM49 26h4v6h-4zM42 38h4v6h-4zM49 38h4v6h-4zM42 50h4v6h-4zM49 50h4v6h-4zM43 63h9v11h-9zM67 48h4v5h-4zM75 48h4v5h-4zM67 59h4v5h-4zM75 59h4v5h-4z"/>',
    'Andhra Pradesh': '<path class="b" d="M38 62l4-36h12l4 36z"/><path class="c" d="M36 22h24v5H36zM40.5 38h15l.8 7H39.7zM43 12h10v10H43z"/><path class="a" d="M41 12a7 7 0 0 1 14 0z"/><path class="d" d="M56 13l28-7v16l-28-3zM40 13L12 6v16l28-3z"/><path class="a" d="M4 64q8-7 16 0t16 0 16 0 16 0 16 0v12H4z"/>' };
  const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const pick = $('#state'), map = $('.cf-map'), states = Object.keys(ART), many = n => `${n} ${n > 1 ? 'centres' : 'centre'}`;
  console.assert(states.length + OTHERS.length === 36 && CENTRES.every(c => ART[c[0]]) && !states.some(s => OTHERS.includes(s)), 'every state and union territory is listed once');
  const opts = list => list.map(s => `<option>${s}</option>`).join('');
  pick.innerHTML = `<optgroup label="With a centre">${opts(states.sort())}</optgroup><optgroup label="Other states">${opts(OTHERS)}</optgroup>`;
  pick.value = 'Maharashtra';

  // shortcut: outline typed by hand from official Indian maps (longitude, latitude), have EduBridge approve it before launch
  const LAND = [68.2,23.7,68.7,24.3,71,24.4,70.6,25.4,70.1,25.9,70.2,26.6,69.5,27,70.4,28,71.9,27.9,72.3,28.7,73.4,29.9,73.9,30.4,74.7,31.1,74.6,31.9,75.3,32.3,74.6,32.8,73.7,33.1,73.4,34.3,73.7,35,72.6,36,73,36.7,74.6,37.05,75.7,36.8,77,36,78,35.5,79.5,35.9,80.3,35.5,80.2,34.6,79,33.3,79.3,32.6,78.5,32.4,78.8,31.4,79.6,30.9,81,30.2,80.3,29.7,80.1,28.9,81,28.4,82.7,27.6,84.2,27.4,85.5,26.8,87,26.4,88.1,26.5,88.1,27.9,88.7,28.1,88.9,27.3,89.7,26.8,91.5,26.8,92.1,27,91.7,27.8,92.8,28.2,94.2,29.1,95.4,29.1,96.4,29.4,97.4,28.2,97,27.4,95.2,26.6,94.6,25.2,94.3,24.2,93.4,24,93,22.1,92.6,21.95,92.3,23.7,91.6,23,91.2,23.7,92.2,24.6,92.4,25,89.9,25.3,89.8,26,88.9,26.3,88.2,25.8,88.9,25.2,88.1,24.6,88.7,24.2,88.8,23.2,89,21.7,88.1,21.7,87,21.4,86.9,20.7,86.4,19.95,85,19.3,83.9,18.2,82.3,16.7,81.2,16.1,80.3,15.7,80.1,14.5,80.3,13.4,79.8,11.6,79.85,10.3,79,9.3,78.2,8.8,77.55,8.08,76.6,8.9,75.8,11.2,74.8,12.9,74.1,14.8,73.4,16.5,72.8,18.9,72.7,20.5,72.6,21.4,72.2,21.1,71,20.75,70,21.4,69,22.3,70.3,22.9,69,22.8];
  const spot = (lon, lat) => [(lon - 67.5) * 9.27, (37.8 - lat) * 10], land = [], G = 4.5;
  for (let i = 0; i < LAND.length; i += 2) land.push(spot(LAND[i], LAND[i + 1]));
  const onLand = (x, y) => land.reduce((yes, [x1, y1], i) => { const [x2, y2] = land[(i + 1) % land.length]; return (y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1 ? !yes : yes }, false);
  let dots = '';
  for (let y = 4, odd = 0; y < 305; y += G * .866, odd ^= 1) for (let x = 2 + odd * G / 2; x < 285; x += G) if (onLand(x, y)) dots += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
  for (const p of [[92.8, 13.3], [92.7, 12.4], [92.6, 11.6], [92.5, 10.7], [93.2, 8.2], [93.8, 7.1], [72.2, 11.7], [72.7, 10.6], [73, 8.3]]) dots += `M${spot(...p).join(' ')}h0`;

  map.innerHTML = `<svg><path class="land" d="M${land.join('L')}z"/><path d="${dots}"/></svg>${CENTRES.map(([s, city, , , , , left]) => `<button type="button" tabindex="-1" class="cf-pin${left ? ' left' : ''}" data-s="${s}" data-c="${city}"><i></i><span>${city}</span></button>`).join('')}<div class="cf-card"></div><button type="button" tabindex="-1" class="cf-out">See all of India</button>`;
  const svg = map.firstChild, card = $('.cf-card'), pins = [...map.querySelectorAll('.cf-pin')];
  const at = CENTRES.map(c => spot(c[4], c[5]));
  const view = {}; let far = true;
  const draw = () => { const W = map.clientWidth, H = map.clientHeight, k = W / view.w;
    svg.setAttribute('viewBox', [view.x - view.w / 2, view.y - H / k / 2, view.w, H / k].join(' '));
    pins.forEach((p, i) => { const x = (at[i][0] - view.x) * k + W / 2, y = (at[i][1] - view.y) * k + H / 2;
      p.style.transform = `translate(${x}px,${y}px)`; p.hidden = x < 14 || y < 14 || x > W - 14 || y > H - 14 }) };
  const move = jump => { const W = map.clientWidth, H = map.clientHeight, here = at.filter((_, i) => CENTRES[i][0] === pick.value)
      .flatMap((p, i) => [p, [p[0] + (CENTRES.filter(c => c[0] === pick.value)[i][6] ? -27 : 27), p[1]]]); // leave room for the city names too
    const lo = n => Math.min(...here.map(p => p[n])), hi = n => Math.max(...here.map(p => p[n]));
    map.classList.toggle('far', far);
    const to = far ? { x: 142, y: 152, w: Math.max(300, 326 * W / H) } : { x: (lo(0) + hi(0)) / 2, y: (lo(1) + hi(1)) / 2 + 9, w: Math.max(W / 4.4, hi(0) - lo(0) + 14) };
    jump || still ? (Object.assign(view, to), draw()) : gsap.to(view, { ...to, duration: 1.1, ease: 'power3.inOut', overwrite: true, onUpdate: draw }) };
  const show = () => { const s = pick.value, here = CENTRES.filter(c => c[0] === s), none = !here.length;
    $('.cf-list').innerHTML = here.map(([, city, n, learn]) => `<li data-c="${city}"><b>${city} <i>${many(n)}</i></b>${learn}</li>`).join('');
    $('.cf-none').textContent = none ? `We’re not in ${s} yet. ${NEAR[s] || 'You can still start with a free course, and we’ll help you find the closest centre.'}` : '';
    $('.cf-none').hidden = $('.cf-free').hidden = !none;
    card.hidden = none;
    if (!none) card.innerHTML = `<svg viewBox="0 0 96 80">${ART[s]}</svg><span><b>${s}</b>${many(here.reduce((n, c) => n + c[2], 0))} in ${here.length} ${here.length > 1 ? 'cities' : 'city'}</span>`;
    pins.forEach(p => p.classList.toggle('on', p.dataset.s === s)) };
  const choose = () => { show(); far = card.hidden; move();
    still || gsap.from('.cf-list li, .cf-none, .cf-card > *', { y: 12, opacity: 0, duration: .45, stagger: .04, clearProps: 'all' }) };
  pick.addEventListener('change', choose);
  map.addEventListener('click', e => { const pin = e.target.closest('.cf-pin');
    if (pin) { pick.value = pin.dataset.s; choose() } else if (e.target.closest('.cf-out')) { far = true; move() } });
  // point at a city in the list and its name lifts on the map
  $('.cf-list').addEventListener('pointerover', e => { const c = e.target.closest('li')?.dataset.c; pins.forEach(p => p.classList.toggle('hi', p.dataset.c === c)) });
  $('.cf-list').addEventListener('pointerleave', () => pins.forEach(p => p.classList.remove('hi')));
  $('.cf-free').addEventListener('click', () => $('[data-g=free]')?.click());
  new ResizeObserver(() => move(true)).observe(map);
  show(); move(true);
  new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { io.disconnect(); far = card.hidden; move() } }, { threshold: .5 }).observe(map);
}
