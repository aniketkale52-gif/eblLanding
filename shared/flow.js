// Flow review only: a short message on links whose page is not built yet.
{
  let toast, timer;
  const say = t => { toast ??= document.body.appendChild(Object.assign(document.createElement('div'), {className: 'x-toast', role: 'status'})); toast.hidden = false; toast.textContent = t; clearTimeout(timer); timer = setTimeout(() => toast.hidden = true, 3200) };
  document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) { e.preventDefault(); say('This page comes next. We’re checking the flow first.') } });
}

// Phone menu: the same links as the desktop bar
{
  const bar = document.querySelector('.nav .r'), menu = document.createElement('details');
  menu.className = 'mm';
  menu.innerHTML = `<summary aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary><div>${document.querySelector('.nav nav').innerHTML}<a href="${document.querySelector('.login, .nav .ghost')?.getAttribute('href') ?? '#'}">Log in</a></div>`;
  bar.append(menu);
  document.addEventListener('click', e => { if (!e.target.closest('.mm summary')) menu.open = false });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; menu.firstChild.focus() } });
}
