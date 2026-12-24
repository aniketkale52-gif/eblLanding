// One course list for the landing page's finder, the Courses page and the course detail page.
// Hours, fees, entry rules and topics were read from edubridgeindia.com on 22 Dec 2026, then reworded.
// shortcut: 18 courses typed in by hand, load them from the course API when live
// for: com, eng, bca = that degree · any = any graduate · all = everyone, graduate or not
const TOPICS = { money: 'Finance', tech: 'IT and software', biz: 'Business', office: 'Office skills' };
const DEGREES = { com: 'B.Com, BBA or BMS', eng: 'B.E. or B.Tech', bca: 'BCA or B.Sc IT', any: 'Any other degree', non: 'Not a graduate yet' };
const MARKS = '50% or more in 10th, 12th and graduation', GAP = 'No study gap longer than one year', U28 = 'Under 28 years old';
const DOCS = ['Degree certificate or marksheet', 'Aadhaar, and PAN card or driving licence', 'Passport-size photo', 'Family income declaration'];
const DOCS_IT = ['10th, 12th and degree marksheets', 'Address proof and ID', 'Family income declaration', 'Photo and updated resume'];

const COURSES = [
  { id: 'banking', icon: 'card', topic: 'money', for: ['com'], name: 'Banking and Finance', line: 'Learn how a bank branch works, from opening accounts to helping customers choose.', hours: 220, fee: 1000,
    jobs: ['Bank teller', 'KYC officer', 'Loan processing'],
    learn: [['Banking basics', 'Deposits, payments, accounts and loans'], ['Daily branch work', 'Opening accounts, KYC checks, cash and cheques'], ['Selling with care', 'Understand what a customer needs and answer their doubts'], ['Business banking', 'How branches support small companies and trade'], ['Digital banking', 'UPI, IMPS, NEFT and RTGS, and fixing customer problems']],
    who: ['B.Com, BBA or BMS graduate', MARKS, GAP, U28, 'Open to field sales roles'], docs: DOCS },
  { id: 'tally', icon: 'calc', topic: 'money', for: ['com'], name: 'Tally with GST', line: 'Keep the books, file GST and close the month without errors.', hours: 220, fee: 1000,
    jobs: ['Accounts executive', 'GST executive', 'Payroll'],
    learn: [['Accounting basics', 'Bookkeeping, trial balance and bank reconciliation'], ['Hands-on Tally', 'Ledgers, journals, profit and loss, balance sheet'], ['GST, TDS and payroll', 'GST invoices, e-way bills, returns and payslips'], ['Excel for accountants', 'Reports and statements that pass an audit'], ['Practice labs', 'Questions and mock sessions before you apply']],
    who: ['B.Com, BBA, BMS or BFA graduate', MARKS, GAP, U28], docs: DOCS },
  { id: 'crime', icon: 'shield', topic: 'money', for: ['com'], name: 'Financial Crime Compliance', line: 'Spot fraud and money laundering before it does harm.', hours: 280, fee: 2000,
    jobs: ['KYC and compliance', 'Risk analyst'],
    learn: [['The basics', 'Anti-money-laundering rules, KYC and sanctions lists'], ['Checking names', 'Tell a real match from a false alarm'], ['Trade red flags', 'How criminals hide money in trade'], ['Writing it down', 'Notes that explain your decision to an auditor'], ['Job practice', 'Role-play cases: raise it, watch it or let it go']],
    who: ['B.Com, BBA or BMS graduate', MARKS, GAP, U28], docs: DOCS },
  { id: 'java', icon: 'code', topic: 'tech', for: ['eng'], name: 'Java Full Stack', line: 'Build a complete web app, from the screen to the database.', hours: 605, fee: 2000,
    jobs: ['Java developer', 'Full stack developer'],
    learn: [['Core Java', 'Java 17, objects, collections and unit testing'], ['Databases', 'SQL and a Java + MySQL mini-project'], ['The front end', 'HTML, CSS, JavaScript, TypeScript and Angular'], ['The back end', 'Spring Boot, Hibernate and REST APIs'], ['Team tools', 'Git, Maven, Jenkins and SonarQube']],
    who: ['B.E. or B.Tech (IT, CS, EEE, ECE), M.Sc CS/IT or MCA', 'Graduated in 2024 or 2025', MARKS, GAP, '18 to 28 years old'], docs: DOCS_IT },
  { id: 'testing', icon: 'check', topic: 'tech', for: ['eng'], name: 'Software Testing', line: 'Find the bugs before users do, by hand and with Playwright.', hours: 420, fee: 2000,
    jobs: ['QA engineer', 'Automation tester'],
    learn: [['Testing basics', 'Test cases, defects and how agile teams work'], ['JavaScript', 'The code you need to automate a test'], ['Playwright', 'Write tests that click through a real website'], ['Tools', 'Git, API testing, reports and GitHub Actions'], ['Final project', 'A full test project and interview practice']],
    who: ['B.E. or B.Tech, final-year students too', MARKS, '21 to 24 years old', 'Not working or on another course right now'], docs: DOCS },
  { id: 'aws', icon: 'cloud', topic: 'tech', for: ['eng', 'bca'], name: 'AWS Cloud Practitioner', line: 'Start in cloud computing. The AWS exam is included.', hours: 227, fee: 2000,
    jobs: ['Cloud developer', 'Software engineer', 'Backend engineer'],
    learn: [['Cloud basics', 'What the cloud is and why companies use it'], ['Linux and scripts', 'Work on a server and automate small jobs'], ['Networks and security', 'How computers connect and stay safe'], ['AWS services', 'Computing, storage and databases on AWS']],
    who: ['B.Sc or M.Sc (IT, CS), BCA, MCA, B.E. or B.Tech', 'Graduated this year or last year', MARKS, GAP, 'Some Linux, programming and Python'], docs: ['10th, 12th and degree marksheets', 'Aadhaar and PAN card', 'Passport-size photos', 'Proof that family income is under ₹8 lakh', 'Bank passbook or cancelled cheque'], need: 'A laptop or desktop with a webcam. A phone is not enough for this one.' },
  { id: 'desk', icon: 'head', topic: 'tech', for: ['bca'], name: 'Service Desk Analyst', line: 'Be the person who fixes it when the computer stops working.', hours: 337, fee: 2000,
    jobs: ['IT helpdesk', 'Technical support'],
    learn: [['Support basics', 'Requests, incidents and response times'], ['Fixing problems', 'Windows, macOS, Linux and Outlook issues'], ['ServiceNow', 'Log, sort and close real tickets'], ['Servers and networks', 'Active Directory, Wi-Fi and firewalls'], ['Talking to people', 'Clear, kind help on calls and chat']],
    who: ['BCA or B.Sc (CS, IT, Data Science)', 'Graduated in 2024 or 2025', MARKS, GAP, '18 to 28 years old'] },
  { id: 'automation', icon: 'bolt', topic: 'tech', for: ['eng', 'bca'], name: 'Intelligent Automation', line: 'Let software do the boring work, with bots, data and AI.', hours: 460, fee: 2000,
    jobs: ['Data analyst', 'Automation engineer'],
    learn: [['Programming basics', 'Python, SQL and Java'], ['Data', 'Dashboards in Power BI'], ['Bots', 'UiPath bots for Excel, email and PDFs'], ['AI', 'Machine learning basics and writing good prompts'], ['Projects', 'Build your own dashboard, bot and AI tool']],
    who: ['B.Tech (EEE, ECE, IT, CS, EXTC), BCA or B.Sc (IT, CS)', MARKS, GAP, U28], docs: DOCS_IT },
  { id: 'customer', icon: 'chat', topic: 'biz', for: ['any'], name: 'Customer Operations', line: 'Help customers by phone and chat, with smart tools beside you.', hours: 353, fee: 2000,
    jobs: ['Customer support', 'Chat support'],
    learn: [['Contact centre basics', 'Roles, targets and how a team runs'], ['Smart tools', 'How automation and data speed up the work'], ['The customer journey', 'Calls, tickets and when to pass it on'], ['Speaking well', 'Clear, calm words, even when it gets hard'], ['Job practice', 'Real situations before your first day']],
    who: ['Graduate in any stream', MARKS, GAP, '18 to 28 years old', 'From a low-income family'], docs: DOCS_IT },
  { id: 'supply', icon: 'box', topic: 'biz', for: ['com', 'eng'], name: 'Supply Chain Operations', line: 'Keep stock, orders and deliveries moving on time.', hours: 354, fee: 2000,
    jobs: ['Supply chain associate', 'Operations associate'],
    learn: [['Supply chain basics', 'Buying, stock and delivery'], ['Digital tools', 'How automation and data help'], ['Buying to paying', 'Follow one order from start to finish'], ['Working with vendors', 'Documents, rules and coordination'], ['Job practice', 'Track stock, process orders and report']],
    who: ['Degree in supply chain, business or engineering', 'Graduated in 2024 or 2025', MARKS, GAP, U28], docs: DOCS },
  { id: 'research', icon: 'pie', topic: 'biz', for: ['com'], name: 'Market Research', line: 'Find out what people want, and help companies decide.', hours: 228, fee: 2000,
    jobs: ['Market research'],
    learn: [['Why research', 'How it helps a company decide'], ['Asking people', 'Interviews, phone surveys and questionnaires'], ['Using data', 'Clean it, compare it and read it'], ['Finding the story', 'Turn numbers into advice'], ['Presenting', 'Case studies and a clear report']],
    who: ['Degree in marketing, business or a related field', 'Working English', 'Comfortable with Excel and PowerPoint'], docs: ['Aadhaar and PAN card', 'Income proof or declaration', 'Degree certificate', 'Photo'] },
  { id: 'cis', icon: 'heart', topic: 'biz', for: ['any'], name: 'Capgemini CIS Program', line: 'For women starting a career in IT. Speak and present with confidence.', hours: 96, fee: 0,
    jobs: ['First jobs in IT'],
    learn: [['Everyday speaking', 'Talk naturally about everyday topics'], ['Body language', 'What you say without words'], ['First impressions', 'Introduce yourself well'], ['Confidence', 'Speak up in a group']],
    who: ['Women graduates from any stream', 'Finished studying and looking for a job', '18 to 28 years old', 'Good English and basic computer skills'], docs: ['Degree certificate', 'Aadhaar, and PAN card or driving licence', 'Proof that family income is under ₹8 lakh', 'Passport-size photo'] },
  { id: 'genai', icon: 'bolt', topic: 'tech', for: ['eng', 'bca', 'non'], name: 'Generative AI', line: 'Use AI tools well, at college and at work.', hours: 10, fee: 0,
    learn: [['How it works', 'Explained simply, no experience needed'], ['Real problems', 'Where AI helps and where it does not'], ['Using it fairly', 'Creative and honest use']],
    who: ['College students and recent graduates'], docs: [] },
  { id: 'cyber', icon: 'shield', topic: 'tech', for: ['all'], name: 'Cybersecurity Basics', line: 'Keep yourself and your company safe online.', hours: 3, fee: 0, online: 1,
    learn: [['Introduction', 'What cybersecurity is and why it matters'], ['Fundamentals', 'Its history and the kinds of threats'], ['Check yourself', 'A short test at the end']] },
  { id: 'marketing', icon: 'trend', topic: 'biz', for: ['all'], name: 'Digital Marketing', line: 'See how brands find customers on Google and social media.', hours: 7, fee: 0, online: 1,
    learn: [['Introduction', 'How digital marketing works'], ['Three pillars', 'Where visitors come from'], ['Search', 'SEO and Google Ads'], ['Social media', 'Why it matters and how to use it'], ['Content and analytics', 'Write, measure and improve']] },
  { id: 'excel', icon: 'trend', topic: 'office', for: ['all'], name: 'Excel Essentials', line: 'The one tool almost every office asks for.', hours: 5, fee: 0, online: 1,
    learn: [['Introduction to Excel', 'Find your way around'], ['Changing worksheets', 'Create and edit your own'], ['Functions and formulas', 'Let Excel do the maths'], ['Pivot tables', 'Filter and sort a long list'], ['Check yourself', 'A short test at the end']] },
  { id: 'interview', icon: 'mic', topic: 'office', for: ['all'], name: 'Interview Skills', line: 'Know what to expect and how to prepare for each round.', hours: 10, fee: 0, online: 1,
    learn: [['Why interviews happen', 'What the company wants to find out'], ['Preparing', 'What to do before each round']] },
  { id: 'powerpoint', icon: 'file', topic: 'office', for: ['all'], name: 'PowerPoint', line: 'Make slides people can follow.', hours: 5, fee: 0, online: 1,
    learn: [['Getting started', 'Open it and look around'], ['Your first slides', 'Build a simple presentation'], ['Text and design', 'Make it easy to read'], ['Tables and charts', 'Show numbers clearly']] },
];
// can someone with this degree take this course?
const fits = (c, d) => c.for.includes('all') || c.for.includes(d) || (d !== 'non' && c.for.includes('any'));
const feeText = c => c.fee ? '₹' + c.fee.toLocaleString('en-IN') : 'Free';

console.assert(new Set(COURSES.map(c => c.id)).size === COURSES.length, 'course ids are unique');
console.assert(Object.keys(DEGREES).every(d => COURSES.filter(c => fits(c, d)).length >= 3), 'every degree finds 3 courses');
console.assert(!fits(COURSES.find(c => c.id === 'customer'), 'non'), 'graduate courses stay hidden for non-graduates');

// A small picture of the work itself, for course cards and student stories
const SCENES = {
  ledger: '<p class="g pp"><i></i><u style="--w:46%"></u><b>+ ₹2,500</b></p><p class="g pp"><i></i><u style="--w:34%"></u><b>− ₹800</b></p><p class="g pp"><i></i><u style="--w:52%"></u><b>+ ₹1,200</b></p>',
  sheet: '<div class="sg">' + [18, 24, 31, 73, 12, 9, 16, 37, 30, 33, 47, 110].map((n, i) => `<span class="g${i % 4 === 3 ? ' on' : ''}">${n}</span>`).join('') + '</div>',
  check: [64, 48, 56].map(w => `<p class="g pp"><svg class="im" aria-hidden="true"><use href="#i-check"/></svg><u style="--w:${w}%"></u></p>`).join(''),
  code: '<div class="dots"><i></i><i></i><i></i></div><p class="g pp cd"><u style="--w:22%;--k:var(--v6)"></u><u style="--w:34%"></u></p><p class="g pp cd in"><u style="--w:30%;--k:var(--g4)"></u><u style="--w:24%;--k:#9DB32E"></u></p><p class="g pp cd in"><u style="--w:46%"></u></p><p class="g pp cd"><u style="--w:16%;--k:var(--v6)"></u></p>',
  talk: '<p class="g pp bb">Hi, how can I help?</p><p class="g pp bb me">I’d like to know more</p>',
  chart: '<div class="ch">' + [34, 52, 44, 70, 62, 92].map(h => `<i class="g" style="--h:${h}%"></i>`).join('') + '</div>',
};
const SCENE_FOR = { card: 'ledger', calc: 'sheet', file: 'sheet', shield: 'check', check: 'check', box: 'check', cloud: 'code', code: 'code', bolt: 'code', head: 'talk', chat: 'talk', heart: 'talk', mic: 'talk', pie: 'chart', trend: 'chart' };
const scene = k => { const n = SCENE_FOR[k] || k; return `<span class="scn s-${n}" aria-hidden="true">${SCENES[n].replace(/<(\/?)(p|div)\b/g, '<$1span')}</span>` };

// The course banner every version shares (styles in banner.css): name, a few words, Riya in a pose, then three faded icons
const ART = {
  banking: ['Banking', 'at the branch', 'point', 'case', 'check', 'trend'],
  tally: ['Tally', 'with GST', 'read', 'card', 'check', 'trend'],
  customer: ['Customer Operations', 'by phone and chat', 'wave', 'chat', 'heart', 'mic'],
  supply: ['Supply Chain', 'order to door', 'point', 'pin', 'check', 'file'],
  research: ['Market Research', 'ask and find out', 'think', 'chat', 'file', 'pin'],
  crime: ['Financial Crime', 'spot the fraud', 'read', 'card', 'file', 'check'],
  java: ['Java Full Stack', 'build a web app', 'point', 'cloud', 'bolt', 'check'],
  testing: ['Software Testing', 'with Playwright', 'read', 'file', 'bolt', 'shield'],
  desk: ['Service Desk', 'fix it for them', 'wave', 'chat', 'check', 'bolt'],
  automation: ['Intelligent Automation', 'with bots and AI', 'happy', 'file', 'chat', 'trend'],
  aws: ['AWS Cloud', 'exam included', 'point', 'shield', 'bolt', 'file'],
  genai: ['Generative AI', 'for college and work', 'think', 'chat', 'file', 'cloud'],
  excel: ['Excel', 'with formulas', 'read', 'file', 'check', 'card'],
  interview: ['Interview Skills', 'round by round', 'wave', 'chat', 'case', 'check'],
  marketing: ['Digital Marketing', 'on Google and social', 'happy', 'heart', 'chat', 'pin'],
  cis: ['Capgemini CIS', 'speak with confidence', 'happy', 'heart', 'chat', 'case'],
  cyber: ['Cyber Security', 'stay safe online', 'think', 'cloud', 'check', 'card'],
  powerpoint: ['PowerPoint', 'slides people follow', 'read', 'trend', 'check', 'bolt'],
};
const banner = (c, i = 0) => { const [name, note, pose, ...faded] = ART[c.id]; // i = place in the list, so neighbours differ in colour
  return `<span class="cb ${['', 'gold', 'lime', 'lime', '', 'gold'][i % 6]}" aria-hidden="true">${faded.map(n => `<svg class="im"><use href="#i-${n}"/></svg>`).join('')}<span class="cb-t"><b>${name}</b><i>${note}</i></span><img src="../shared/assets/riya/${pose}.webp" alt="" width="512" height="380" loading="lazy"></span>` };
console.assert(COURSES.every(c => ART[c.id]), 'every course has a banner');
