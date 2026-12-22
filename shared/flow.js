// Flow review only: a short message on links whose page is not built yet.
{
  let toast, timer;
  const say = t => { toast ??= document.body.appendChild(Object.assign(document.createElement('div'), {className: 'x-toast', role: 'status'})); toast.hidden = false; toast.textContent = t; clearTimeout(timer); timer = setTimeout(() => toast.hidden = true, 3200) };
  document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) { e.preventDefault(); say('This page comes next. We’re checking the flow first.') } });
}
