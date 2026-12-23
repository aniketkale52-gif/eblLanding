// shortcut: no server yet, so the message opens in the visitor's own email app. Post to a real endpoint when one exists.
const form = document.querySelector('#contact');
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = Object.fromEntries([...new FormData(form)].map(([k, t]) => [k, t.trim()]));
  const empty = [...form.elements].find(x => x.name && !v[x.name]); // spaces only
  if (empty) { empty.value = ''; return empty.reportValidity() }
  const body = `${v.message}\r\n\r\n${v.name}\r\n${v.phone}\r\n${v.email}`;
  Object.assign(document.createElement('a'), { href: `mailto:wecare@edubridgeindia.in?subject=${encodeURIComponent('Question from ' + v.name)}&body=${encodeURIComponent(body)}` }).click();
  form.querySelector('.kok').textContent = 'Almost there! Your message is ready in your email app. Just press send. If it didn’t open, call us on 1800 120 1193.';
});
