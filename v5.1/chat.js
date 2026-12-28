/* bottom right corner: the back to top arrow, and Riya's chat. She answers from the list below; nothing typed here is saved or sent.
   shortcut: ready answers matched by words, swap answer() for the real Riya once she can be reached from the website */
{
const HOME = document.querySelector('.deck').hidden ? 'index.html' : '', REG = '../register/index.html', FEES = HOME + '#scholarship', CALL = ['Call 1800 120 1193', 'tel:18001201193'];
/* topics: id: [question on the chip, words that mean it, her answer, [button, link], what to ask next]. The first match wins, so the narrow ones come first */
const TOPICS = {
  person: ['Talk to a person', /\b(call|phone|contact|human|person|someone|agent|number|complain\w*|whatsapp|e?mail)\b/, 'Of course. Our team picks up from 8 am to 8 pm, and the call is free.', CALL, ['course', 'free']],
  germany: ['Can I work in Germany?', /\b(german\w*|abroad|nurs\w*|foreign|overseas|bridge ?beyond)\b/, 'We’re starting with nurses. You need a BSc or MSc in nursing, at least 1 year of experience and to be 20 to 36. You train for 36 weeks here in India first.', ['See the Germany path', HOME + '#tb3'], ['person', 'english']],
  fees: ['Can I get a scholarship?', /\b(scholar\w*|lakh|income|poor|afford\w*|qualify|discount|sponsor\w*|help with (my )?fees?)\b/, 'You could pay less, or nothing, if your family earns under ₹8 lakh a year, you’re 18 to 28 and you have a degree. Each course is a little different.', ['See if I qualify', FEES], ['course', 'need']],
  test: ['What’s the job test?', /\b(tests?|jrt|exams?|score|grade|certificate|job[ -]?ready|readiness)\b/, 'It shows if you’re ready for a job. You take it at home, then you get a grade and a clear list of what to work on. Your first try is free.', ['Take the free job test', REG], ['english', 'need']],
  resume: ['Help with my resume', /\b(resumes?|cv|bio ?data|interviews?)\b/, 'I’ll help you fix your resume so hiring software can read it. Then you can practice real interview questions on video, at home.', ['Start now', REG], ['test', 'job']],
  english: ['I’m shy to speak English', /\b(english|speak\w*|shy|spoken|talking|afraid|scared|nervous|fluent|grammar|confiden\w*)\b/, 'That’s okay. We’ll go slow, a little every day. No marks, no judging, just you and me talking.', ['Practice with me', REG], ['test', 'course']],
  need: ['What do I need to register?', /\b(register|registration|sign ?up|join|documents?|papers|aadha?ar|marks ?(memo|sheet)|marksheet|age|eligib\w*|degree|log ?in|admission|apply|enroll?\w*)\b/, 'Your name, email, mobile number and your college ID or marks memo. Don’t have it with you? Just type your details instead.', ['Register for free', REG], ['free', 'person']],
  free: ['Is it really free?', /\b(free|fees?|cost\w*|price|pay|paid|money|charges?|paisa|kitna|muft|rupees)\b/, 'Registering is free. So are our short online courses and your first job test. Some longer courses have a fee, and you could get help with that.', ['See free courses', HOME + '#courses'], ['fees', 'test']],
  near: ['Is there a centre near me?', /\b(cent(re|er)s?|near\w*|city|state|class ?room|offline|location|address|where|kahan)\b/, 'Pick your state and I’ll show you the courses near you. Nothing close by? The short courses are online, so you can start from home.', ['Choose my state', HOME + '#courses'], ['free', 'person']],
  job: ['Will I get a job?', /\b(jobs?|placements?|placed|work|salary|hiring|naukri|career|internships?)\b/, 'I can’t promise you one, but we’ll get you ready for it. You’ll get help with your resume and practice interviews, and we work with 321+ companies that hire.', ['Read their stories', HOME + '#stories'], ['resume', 'test']],
  course: ['Help me find a course', /\b(courses?|learn\w*|stud(y|ies)|class(es)?|train\w*|excel|java|python|tally|bank\w*|market\w*|cloud|coding|computers?|skills?|online)\b/, 'Happy to. You can start free at home with Excel, interview skills or digital marketing. Or pick your state to see the longer courses near you.', ['See courses', HOME + '#courses'], ['near', 'free']],
  hello: ['Hello', /\b(hi+|hello|hey|namaste|namaskar|good (morning|afternoon|evening)|thanks?|thank you|ok(ay)?|bye)\b/, 'Hello! I’m glad you’re here. Pick one of these, or type your question.', , ['course', 'free', 'test', 'english']]
};
const FIRST = ['course', 'free', 'test', 'english', 'person'];
const answer = text => Object.keys(TOPICS).find(k => TOPICS[k][1].test(text.toLowerCase()));
/* end of topics */

const im = n => `<svg class="im" aria-hidden="true"><use href="#i-${n}"/></svg>`, X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
document.body.insertAdjacentHTML('beforeend', `<div class="cor5">
  <button type="button" class="top5" aria-label="Back to top">${im('arrow')}</button>
  <p class="hey5"><button type="button">Not sure where to start? Ask me</button></p>
  <button type="button" class="ask5" aria-label="Chat with Riya" aria-expanded="false"><img src="img/riya-chat.webp" width="200" height="189" alt=""></button>
</div>
<section class="chat5" role="dialog" aria-label="Chat with Riya" tabindex="-1" hidden>
  <header><img src="img/riya-chat.webp" width="200" height="189" alt=""><p><b>Riya</b>Your guide at EduBridge</p><button type="button" aria-label="Close chat">${X}</button></header>
  <div class="log5" role="log"></div>
  <form><input name="q" aria-label="Your question" placeholder="Type your question" autocomplete="off" maxlength="200" enterkeyhint="send"><button aria-label="Send">${im('arrow')}</button></form>
</section>`);
const cor = document.querySelector('.cor5'), ask = cor.querySelector('.ask5'), chat = document.querySelector('.chat5'), log = chat.querySelector('.log5'), form = chat.querySelector('form');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const up = () => cor.classList.toggle('far', scrollY > innerHeight);
addEventListener('scroll', up, { passive: true }); up();
cor.querySelector('.top5').onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });

/* on the home page: one hello beside her, for a few seconds */
const hey = on => cor.classList.toggle('hi5', on);
if (!HOME) setTimeout(() => { hey(!log.firstChild); setTimeout(hey, 9000, false) }, 6000);

const say = (who, text) => { const p = document.createElement('p'); p.className = who; p.textContent = text; log.append(p); return p };
const down = el => log.scrollTo({ top: el.offsetTop - 16, behavior: calm ? 'auto' : 'smooth' });
const chips = ids => log.insertAdjacentHTML('beforeend', `<div class="chips5">${ids.map(k => `<button type="button" data-k="${k}">${TOPICS[k][0]}</button>`).join('')}</div>`);
let wait;
function reply(asked, k) {
  if (wait) return;
  log.querySelector('.chips5')?.remove();
  const mine = say('me5', asked), dots = say('riya5 dot5', ''); dots.innerHTML = '<i></i><i></i><i></i>'; dots.ariaHidden = 'true'; down(mine);
  wait = setTimeout(() => {
    wait = 0; dots.remove();
    const [, , text, go, next] = TOPICS[k] || [, , 'I don’t know that one yet, but our team will. The call is free, from 8 am to 8 pm. Or pick one of these.', CALL, FIRST.slice(0, 4)];
    const p = say('riya5', text); if (go) p.insertAdjacentHTML('beforeend', `<a href="${go[1]}">${go[0]}${im('arrow')}</a>`);
    chips(next); down(mine);
  }, calm ? 0 : 750);
}
function open() {
  hey(false); chat.hidden = false; cor.classList.add('off'); ask.ariaExpanded = 'true';
  if (!log.firstChild) { say('riya5', 'Hi, I’m Riya! What can I help you with?'); chips(FIRST) }
  chat.focus({ preventScroll: true });
}
function shut() { chat.hidden = true; cor.classList.remove('off'); ask.ariaExpanded = 'false'; ask.focus({ preventScroll: true }) }
ask.onclick = cor.querySelector('.hey5 button').onclick = open;
const talk = document.querySelector('.tk5 button'); if (talk) talk.onclick = open; // the line beside the questions
chat.querySelector('header button').onclick = shut;
chat.addEventListener('keydown', e => e.key === 'Escape' && shut());
log.addEventListener('click', e => {
  const b = e.target.closest('[data-k]'), a = e.target.closest('a');
  if (b) { const k = b.dataset.k; chat.focus({ preventScroll: true }); reply(TOPICS[k][0], k) }
  if (a && !a.href.startsWith('tel:')) shut();   // it takes them somewhere on the page, so she steps aside
});
form.addEventListener('submit', e => { e.preventDefault(); const q = form.q.value.trim(); if (!q || wait) return; form.reset(); reply(q, answer(q)) });
}
