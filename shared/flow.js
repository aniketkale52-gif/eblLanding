// Flow review only: the state picker, and a short message on links whose page is not built yet.
{
  let toast, timer;
  const say = t => { toast ??= document.body.appendChild(Object.assign(document.createElement('div'), {className: 'x-toast', role: 'status'})); toast.hidden = false; toast.textContent = t; clearTimeout(timer); timer = setTimeout(() => toast.hidden = true, 3200) };
  document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) { e.preventDefault(); say('This page comes next. We’re checking the flow first.') } });
  const form = document.getElementById('stForm');
  if (form) {
    form.state.insertAdjacentHTML('beforeend', 'Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Delhi,Goa,Gujarat,Haryana,Himachal Pradesh,Jammu and Kashmir,Jharkhand,Karnataka,Kerala,Ladakh,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Puducherry,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal,Another place'.split(',').map(s => `<option>${s}</option>`).join(''));
    form.addEventListener('submit', e => { e.preventDefault();
      document.getElementById('near').textContent = `Courses and academies near you in ${form.state.value} will show here.`.replace(' in Another place', '');
      document.getElementById('courses').scrollIntoView() });
  }
}
