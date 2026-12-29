// One sign-up for every version: any link to register/index.html opens the popup; that page is the full version.
// shortcut: design preview, any code works and nothing is sent or saved; connect the real sign-up before launch
{
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="i-arrow" viewBox="0 0 24 24" fill="none"><path d="M12 19L19 12L12 5M19 12L5 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-check" viewBox="0 0 24 24" fill="none"><circle class="t" cx="12" cy="11.9999" r="9" /><circle cx="12" cy="11.9999" r="9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 10L11 14L9 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-eye" viewBox="0 0 24 24" fill="none"><path class="t" d="M3 12C5 8 8.2 6 12 6S19 8 21 12C19 16 15.8 18 12 18S5 16 3 12Z"/><path d="M3 12C5 8 8.2 6 12 6S19 8 21 12C19 16 15.8 18 12 18S5 16 3 12Z" stroke="currentColor" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.5" stroke="currentColor"/><path class="slash" d="M5 19L19 5" stroke="currentColor" stroke-linecap="round"/></symbol><symbol id="i-plus" viewBox="0 0 24 24" fill="none"><path d="M12 6V18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12H18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-file" viewBox="0 0 24 24" fill="none"><path class="t" d="M7 21C5.89543 21 5 20.1046 5 19V3H13V9H19V19C19 20.1046 18.1046 21 17 21H7Z"/> <path d="M7 21C5.89543 21 5 20.1046 5 19V3H14L19 8V19C19 20.1046 18.1046 21 17 21H7Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13 3V9H19" stroke="currentColor" stroke-linejoin="round"/> <path d="M9 13H15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/> <path d="M9 17H15" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-shield" viewBox="0 0 24 24" fill="none"><path class="t" d="M5.60608 5.74025L12 3L18.3939 5.74025C18.7616 5.89783 19 6.25937 19 6.6594V13.5181C19 15.6712 17.8463 17.6593 15.9768 18.7275L12 21L8.02317 18.7275C6.15372 17.6593 5 15.6712 5 13.5181V6.6594C5 6.25937 5.2384 5.89783 5.60608 5.74025Z"/> <path d="M12 3L12.3939 2.08085C12.1424 1.97305 11.8576 1.97305 11.6061 2.08085L12 3ZM12 21L11.5039 21.8682C11.8113 22.0439 12.1887 22.0439 12.4961 21.8682L12 21ZM18.3939 5.74025L18 6.6594L18.3939 5.74025ZM8.02317 18.7275L7.52703 19.5958L8.02317 18.7275ZM11.6061 2.08085L5.21216 4.82111L6 6.6594L12.3939 3.91915L11.6061 2.08085ZM4 6.6594V13.5181H6V6.6594H4ZM7.52703 19.5958L11.5039 21.8682L12.4961 20.1318L8.51931 17.8593L7.52703 19.5958ZM12.4961 21.8682L16.473 19.5958L15.4807 17.8593L11.5039 20.1318L12.4961 21.8682ZM20 13.5181V6.6594H18V13.5181H20ZM18.7878 4.82111L12.3939 2.08085L11.6061 3.91915L18 6.6594L18.7878 4.82111ZM20 6.6594C20 5.85934 19.5232 5.13626 18.7878 4.82111L18 6.6594H20ZM16.473 19.5958C18.654 18.3495 20 16.0301 20 13.5181H18C18 15.3123 17.0386 16.9691 15.4807 17.8593L16.473 19.5958ZM4 13.5181C4 16.0301 5.346 18.3495 7.52703 19.5958L8.51931 17.8593C6.96143 16.9691 6 15.3123 6 13.5181H4ZM5.21216 4.82111C4.47679 5.13626 4 5.85934 4 6.6594H6L6 6.6594L5.21216 4.82111Z" fill="currentColor"/> <path d="M15 10L11 14L9 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></symbol></defs></svg>`;
const base = new URL('.', document.currentScript.src).href;
const v = (location.pathname + location.search).match(/\bv(5\.1|[1-5])\b/)?.[0] || 'v5.1'; // which design sent them here
const im = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const input = (label, name, attrs, hint = '') => `<label class="f"><span>${label}</span><input name="${name}" ${attrs}>${hint && `<small>${hint}</small>`}</label>`;
const chips = (label, name, all) => `<fieldset class="chips"><legend>${label}</legend>${all.map(o => `<label><input type="radio" name="${name}" value="${o}" required><span>${o}</span></label>`).join('')}</fieldset>`;
const need = (icon, title, why) => `<li>${im(icon)}<span><b>${title}</b><small>${why}</small></span></li>`;
const tick = (name, title, why = '') => `<label><input type="checkbox" name="${name}" value="yes"><span>${title}${why && `<small>${why}</small>`}</span></label>`;
const pass = (label, name, hint, auto = 'new-password') => `<div class="f"><label for="reg-${name}">${label}</label><span class="in"><input id="reg-${name}" name="${name}" type="password" autocomplete="${auto}"${auto === 'new-password' ? ' minlength="8"' : ''} required><button type="button" class="eye" aria-label="Show password" aria-pressed="false">${im('eye')}</button></span>${hint === null ? '' : `<small${name === 'confirm' ? ' role="status"' : ''}>${hint}</small>`}</div>`;
// the field an OTP proves (locked once the OTP is sent, with a link to change it), and the OTP boxes that open under it
const verified = (label, name, attrs) => `<div class="f ver"><div class="lab"><label for="reg-${name}">${label}</label><button type="button" class="change" hidden>Change ${label.toLowerCase()}</button></div><span class="in"><input id="reg-${name}" name="${name}" ${attrs} required><b class="ok" role="status"></b></span></div>`;
const otp = (label, tip) => `<div class="f codes" hidden><label for="reg-code">${label}</label><span class="otp"><input id="reg-code" inputmode="numeric" autocomplete="one-time-code">${'<i></i>'.repeat(4)}</span><p class="hint">${tip} <button type="button" class="again"></button></p></div>`;

// The dashboard is a separate project. On the live site vercel.json shows it under /app; localhost has no such rule.
const local = /^(localhost|127\.|$)/.test(location.hostname);
const dash = path => local ? path.replace('/app/', 'https://eblearning.vercel.app/') : path;
const HOME = dash('/app/p6-06?flow=new');

// demo person: the same one the dashboard greets
const data = { name: 'Priya Rao', email: 'priya.rao@example.com', password: 'demo-pass-1', confirm: 'demo-pass-1', phone: '+91 98765 43210', user: 'priya.rao@example.com', work: 'anita.shetty@example.com', workpass: 'demo-pass-1' };
const fromId = { college: 'Demo Govt First Grade College, Mandya', course: 'B.Com', pin: '571401', year: '1st year' };

// consent: three ticks on the last screen, the full words in a box behind the link
const CONSENT = `<section class="agree" aria-labelledby="reg-agree"><div class="head"><h3 id="reg-agree">Your data, your choice</h3><button type="button" class="full-link">Read full consent</button></div>
    ${tick('agree', '<b>I agree to what’s needed to join</b>', 'Run my classes and tests, share my progress with my college and programme sponsor, and check it’s me by face and voice')}
    ${tick('record', 'Record my speaking practice <i>Optional</i>')}
    ${tick('alerts', 'Job alerts on SMS and WhatsApp <i>Optional</i>')}</section>
  <dialog class="sheet" aria-labelledby="reg-full"><div class="sheet-top"><h2 id="reg-full" tabindex="-1" autofocus>Your data, your choice</h2><button type="button" class="x" aria-label="Close">${im('plus')}</button></div>
    <div class="sheet-body"><p>This is what we may use, and why. You can change it any time in Profile.</p>
      <h3>Needed to join</h3><ul>
        ${need('file', 'Run your classes and tests', 'Name, mobile, email, college, attendance, scores')}
        ${need('check', 'Share progress with your college and programme sponsor', 'Attendance and test results, for programme reports')}
        ${need('shield', 'Use your face and voice to check it’s you', 'At tests, so nobody else sits them for you. Never to score you')}</ul>
      <h3>Your choice</h3><ul>
        ${need('check', 'Record your speaking practice', 'So you and your trainer can hear your progress')}
        ${need('check', 'Job alerts on SMS and WhatsApp', 'New jobs that fit you')}</ul>
      <p>Under 18? A parent or guardian needs to agree too. <a href="https://www.edubridgeindia.com/privacy-and-policy" target="_blank" rel="noopener">Privacy policy</a></p></div>
    <button type="button" class="btn yes">I agree to what’s needed</button></dialog>`;

const STEPS = {
  // log in: the two screens without a step number
  login: { title: 'Welcome back', sub: 'Log in to continue your course or test.', cta: 'Log in', go: dash('/app/p6-08?flow=day4'),
    body: input('Email or mobile number', 'user', 'autocomplete="username" pattern="[^\\s@]+@[^\\s@]+\\.[^\\s@]+|[+0-9 ]{10,16}" title="Your email or 10-digit mobile number" required') + pass('Password', 'password', null, 'current-password') },
  // shortcut: there are no staff pages yet, so Log in only says so; add `go` once they exist
  staff: { title: 'Welcome back', sub: 'For EduBridge admins and content managers.', cta: 'Log in', soon: 'Staff pages aren’t ready yet.',
    body: input('Work email', 'work', 'type="email" autocomplete="username" required') + pass('Password', 'workpass', null, 'current-password') },
  about: { part: 1, title: 'About you', sub: 'Register once for courses, your free test and jobs.', cta: 'Continue', next: 'phone',
    body: input('Full name', 'name', 'autocomplete="name" required', 'As on your ID') + verified('Email', 'email', 'type="email" autocomplete="email"') + otp('Enter the 4-digit OTP from your email', 'Not in your inbox? Look in Spam.') + `<fieldset class="two pw" aria-label="Password" hidden disabled>${pass('Password', 'password', 'At least 8 characters')}${pass('Confirm password', 'confirm', '')}</fieldset>` },
  phone: { part: 2, title: 'Your mobile number', sub: 'We’ll send a 4-digit OTP by SMS.', cta: 'Continue', next: 'id', back: 'about',
    body: verified('Mobile number', 'phone', 'type="tel" autocomplete="tel" pattern="[+0-9 ]{10,16}" title="Your 10-digit mobile number"') + otp('Enter the 4-digit OTP from your SMS', 'It can take a minute.') },
  id: { part: 3, title: 'Add your college ID or marks memo', sub: 'We read your details from it, so you don’t have to type.', cta: 'Continue', next: 'details', back: 'phone',
    body: `<div class="drop" role="status">${im('file')}<b>Front side</b><span>College ID or marks memo</span><div><button type="button" class="btn">Choose a file</button></div></div>
      <ul class="tips"><li>${im('check')}Flat, dark surface, all 4 corners showing</li><li>${im('check')}No shadow or glare on the name</li><li>${im('shield')}Only your trainer and our team can see this</li></ul>` },
  details: { part: 4, title: 'Check your details', sub: 'Fix anything that looks wrong.', cta: 'Go to my dashboard', go: HOME, back: 'id',
    body: input('College', 'college', 'required') + `<div class="two">${input('Course or stream', 'course', 'required')}${input('Your pincode', 'pin', 'inputmode="numeric" pattern="[0-9]{6}" maxlength="6" title="6 digits" required')}</div>` + chips('Year', 'year', ['1st year', '2nd year', '3rd year', 'Finished']) + chips('Gender', 'gender', ['Woman', 'Man', 'Other', 'Prefer not to say']) + chips('How old are you?', 'age', ['Under 18', '18 or older'])
      + `<fieldset class="kid" aria-label="Parent or guardian" hidden disabled>${input('Parent or guardian’s name', 'parentname', 'autocomplete="off" required')}${input('Parent or guardian’s email', 'parent', 'type="email" autocomplete="off" required', 'You’re under 18, so we’ll email them to ask if you can join.')}</fieldset>` + CONSENT },
};

function signUp(form, start) {
  const parts = 4;
  let at;
  const keep = () => Object.assign(data, at === 'details' && { agree: '', record: '', alerts: '' }, Object.fromEntries(new FormData(form)));
  const swap = form.closest('.scroll').querySelector('.swap'); // the link between Register and Log in
  function show(id, first, pop) {
    const tab = !!at && !STEPS[at].part && !STEPS[id].part;
    form.classList.toggle('still', tab); // no slide between the two tabs
    // full page: each step is a browser history entry, so the phone's own back button goes one step back
    if (page && !pop) { const n = history.state?.n ?? 0; first || tab ? history.replaceState({ step: id, n }, '') : history.pushState({ step: id, n: n + 1 }, '') }
    const s = STEPS[at = id];
    swap.innerHTML = s.part ? '<span>Already have an account?</span> <a href="#login">Log in</a>' : '<span>New here?</span> <a href="#">Register for free</a>';
    swap.style.visibility = id === 'staff' ? 'hidden' : ''; // staff don't register
    if (page) document.title = `${s.part ? 'Register' : 'Log in'} · EduBridge Learning`;
    form.innerHTML = `
      ${s.part ? `<div class="bar"><button type="button" class="back" aria-label="Back"${s.back ? '' : ' hidden'}>${im('arrow')}</button><div class="prog"><span>Step ${s.part} of ${parts}</span><div>${Array.from({ length: parts }, (_, i) => `<i${i < s.part ? ' class="on"' : ''}></i>`).join('')}</div></div></div>` : `<div class="tabs" role="group" aria-label="Who is logging in">${[['login', 'Learner login'], ['staff', 'Staff login']].map(([to, who]) => `<button type="button" data-to="${to}" aria-pressed="${to === id}">${who}</button>`).join('')}</div>`}
      <h2 tabindex="-1" id="reg-title">${s.title}</h2><p class="sub">${s.sub}</p>
      ${s.body}
      <button class="btn big">${s.cta}${im('arrow')}</button>
      ${id === 'about' ? '<p class="fine">By registering, you agree to our <a href="https://www.edubridgeindia.com/terms-and-conditions" target="_blank" rel="noopener">Terms</a> and <a href="https://www.edubridgeindia.com/privacy-and-policy" target="_blank" rel="noopener">Privacy Policy</a>.</p>' : ''}`;
    form.querySelectorAll('[name]').forEach(f => /radio|checkbox/.test(f.type) ? f.checked = data[f.name] === f.value : f.value = data[f.name] ?? '');
    paint(); check();
    const go = form.querySelector('.btn.big'), drop = form.querySelector('.drop');
    if (drop) {
      const verify = () => { drop.classList.add('ok'); drop.innerHTML = `${im('check')}<b>College ID or marks memo verified</b><span>We filled in your details from it.</span>` };
      go.disabled = !data.idOk;
      if (data.idOk) verify(); // coming back to this step keeps it
      drop.addEventListener('click', e => { if (!e.target.closest('button')) return;
        Object.assign(data, fromId, { idOk: true }); go.disabled = false; verify(); go.focus() });
    }
    form.closest('.scroll').scrollTop = 0;
    if (page && !first) scrollTo(0, 0); // on phones the whole page scrolls, not .scroll
    if (!first) form.querySelector('.f input, h2').focus({ preventScroll: true });
  }
  // code boxes: one real input (so paste and autofill work) over boxes that show each digit
  const paint = () => form.querySelectorAll('.otp').forEach(o => { const c = o.firstChild, all = o.querySelectorAll('i'); c.value = c.value.replace(/\D/g, '').slice(0, all.length);
    all.forEach((b, i) => { b.textContent = c.value[i] ?? ''; b.classList.toggle('at', i === Math.min(c.value.length, all.length - 1)) }) });
  // what the current step still needs: the code, then two passwords that match
  function check() {
    const f = form.querySelector('.ver'), codes = form.querySelector('.codes'), big = form.querySelector('.btn.big'), two = form.querySelector('[name=confirm]'), pw = form.querySelector('.pw');
    if (f) {
      const el = f.querySelector('input'), ok = !!el.value && data[el.name + 'Ok'] === el.value;
      f.classList.toggle('done', ok);
      const say = f.querySelector('.ok'); if (!!say.firstChild !== ok) say.innerHTML = ok ? im('check') + 'Verified' : '';
      big.firstChild.data = ok || !codes.hidden ? 'Continue' : 'Send OTP';
      big.disabled = !ok && !codes.hidden;
      el.readOnly = ok || !codes.hidden; f.querySelector('.change').hidden = !el.readOnly;
      if (pw) pw.hidden = pw.disabled = !ok; // disabled too, or the hidden required boxes would block Send OTP
    }
    const kid = form.querySelector('.kid');
    if (kid) {
      kid.hidden = kid.disabled = form.elements.age.value !== 'Under 18';
      const el = kid.querySelector('[name=parent]'); el.setCustomValidity(el.value && el.value.toLowerCase() === data.email.toLowerCase() ? 'This is your email. Add your parent or guardian’s' : '');
    }
    const agree = form.querySelector('[name=agree]');
    agree?.setCustomValidity(agree.checked ? '' : 'Tick this box to join');
    if (two) {
      const same = two.value === form.querySelector('[name=password]').value;
      two.setCustomValidity(same ? '' : 'Type the same password in both boxes');
      two.closest('.f').querySelector('small').textContent = !two.value ? '' : same ? 'Passwords match' : 'Not the same yet';
    }
  }
  let timer;
  function send() {
    const codes = form.querySelector('.codes'), again = codes.querySelector('.again'), el = codes.querySelector('input');
    codes.hidden = false; el.value = ''; paint(); check(); el.focus({ preventScroll: true }); codes.scrollIntoView({ block: 'center', behavior: 'smooth' });
    let left = 30; clearInterval(timer);
    const tick = () => { again.disabled = left > 0; again.textContent = left > 0 ? `Resend in 0:${String(left).padStart(2, '0')}` : 'Resend OTP'; if (left-- <= 0) clearInterval(timer) };
    tick(); timer = setInterval(tick, 1000);
  }
  form.addEventListener('input', e => {
    paint();
    const el = form.querySelector('.ver input'), codes = form.querySelector('.codes');
    if (e.target.id === 'reg-code' && e.target.value.length === 4) {
      data[el.name + 'Ok'] = el.value; codes.hidden = true; check(); (form.querySelector('.pw input') || form.querySelector('.btn.big')).focus();
    }
    check();
  });
  form.addEventListener('focusin', e => e.target.matches('.otp input') && e.target.select());
  const move = to => STEPS[to] ? show(to) : location.href = to;
  form.addEventListener('submit', e => { e.preventDefault(); keep(); const s = STEPS[at]; if (form.querySelector('.ver:not(.done)')) return send(); if (s.soon) return form.querySelector('.sub').innerHTML = `<b role="alert">${s.soon}</b>`; move(s.go || s.next) });
  form.addEventListener('click', e => {
    const sheet = form.querySelector('.sheet');
    if (e.target.closest('.full-link')) sheet.showModal();
    if (e.target === sheet || e.target.closest('.sheet .x, .yes')) {
      e.stopPropagation(); // this X closes the consent box only, not the whole sign-up
      if (e.target.closest('.yes')) { form.querySelector('[name=agree]').checked = true; check() }
      sheet.close();
    }
    if (e.target.closest('.again')) send();
    if (e.target.closest('.change')) { // a new address needs a new OTP
      const el = form.querySelector('.ver input');
      delete data[el.name + 'Ok']; form.querySelector('.codes').hidden = true; clearInterval(timer); check(); el.focus(); el.select();
    }
    const tab = e.target.closest('[data-to]');
    if (tab) { keep(); show(tab.dataset.to) }
    const eye = e.target.closest('.eye');
    if (eye) { const el = eye.previousElementSibling, on = el.type === 'password'; el.type = on ? 'text' : 'password'; eye.setAttribute('aria-pressed', on) }
    if (e.target.closest('.back')) { keep(); page && history.state.n ? history.back() : show(STEPS[at].back) }
  });
  swap.addEventListener('click', e => { if (!e.target.closest('a')) return; e.preventDefault(); keep(); show(STEPS[at].part ? 'login' : 'about') });
  if (page) { history.scrollRestoration = 'manual'; addEventListener('popstate', e => { if (e.state) { keep(); show(e.state.step, false, true) } }) }
  show(page && STEPS[history.state?.step] ? history.state.step : start, true);
  return id => { if (!STEPS[at].part !== (id === 'login')) show(id, true) }; // reopening keeps the step they were on
}

const page = document.querySelector('form.reg');
if (page) {
  document.body.insertAdjacentHTML('afterbegin', SPRITE);
  document.querySelectorAll('[data-home]').forEach(a => a.href = `../${v}/index.html`);
  if (v < 'v3') { document.documentElement.style.setProperty('--sans', '"Source Sans 3",sans-serif'); document.documentElement.style.setProperty('--serif', '"Source Serif 4",serif') }
  // X quits from any step: back to the page they came from, or (as a plain link) the site's home if they came straight here
  document.querySelector('.fill>.x').addEventListener('click', e => { if (document.referrer.startsWith(location.origin + '/')) { e.preventDefault(); history.go(-1 - history.state.n) } });
  signUp(page, location.hash === '#login' ? 'login' : 'about');
} else {
  // Register and Log in (#login) links open the popup; phones, new tabs and no-JS get the full page
  let box, goTo;
  const isReg = a => a?.pathname.endsWith('/register/index.html');
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!isReg(a)) return;
    a.search = '?v=' + v;
    if (e.ctrlKey || e.metaKey || e.shiftKey || innerWidth <= 640) return;
    e.preventDefault();
    const id = a.hash === '#login' ? 'login' : 'about';
    if (!box) {
      const root = document.body.appendChild(document.createElement('div')).attachShadow({ mode: 'open' });
      root.innerHTML = `<link rel="stylesheet" href="${base}register.css">${SPRITE}`;
      box = root.appendChild(Object.assign(document.createElement('dialog'), { className: 'pop' }));
      box.addEventListener('close', () => document.documentElement.style.overflow = '');
      box.setAttribute('aria-labelledby', 'reg-title');
      box.innerHTML = `<div class="side"><p>One sign-up.<br><em>Everything you need.</em></p><ul><li>${im('check')}Free to join</li><li>${im('check')}Your first test is free</li><li>${im('check')}Help until you’re ready to earn</li></ul></div>
        <div class="main"><button class="x" aria-label="Close">${im('plus')}</button><div class="scroll"><form class="reg"></form><p class="have swap"></p></div></div>`;
      goTo = signUp(box.querySelector('form'), id);
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.x')) box.close() });
    }
    goTo(id);
    const open = () => { document.documentElement.style.overflow = 'hidden'; box.showModal(); box.querySelector('h2').focus() };
    const css = box.getRootNode().querySelector('link');
    if (css.sheet) open(); else css.onload = css.onerror = open; // never flash it unstyled
  });
}
}
