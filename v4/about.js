{
const $$ = s => [...document.querySelectorAll(s)], nav = document.getElementById('nav');
const pill = () => nav.classList.toggle('pill', scrollY > 24);
addEventListener('scroll', pill, { passive: true }); pill();

if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .9 });
  /* photos drop onto the line; opacity and y sit on the li so the CSS sway on the card keeps running */
  gsap.from('.hang li', { y: -190, opacity: 0, stagger: { each: .08, from: 'center' }, duration: 1.1, ease: 'back.out(1.3)', clearProps: 'all' });
  gsap.from('.line h1, .slip', { y: 28, opacity: 0, stagger: .12, delay: .5, clearProps: 'all' });
  gsap.from('.letter', { y: 150, duration: 1.4, clearProps: 'all', scrollTrigger: { trigger: '.env', start: 'top 72%', once: true } });
  gsap.from('.stamp', { scale: 2.2, opacity: 0, duration: .5, ease: 'back.out(2)', delay: .3, clearProps: 'all', scrollTrigger: { trigger: '.bill', start: 'top 62%', once: true } });
  gsap.from('.scrap .pol', { y: 70, opacity: 0, stagger: .14, clearProps: 'all', scrollTrigger: { trigger: '.scrap', start: 'top 75%', once: true } });
  gsap.from('.team li', { y: 50, opacity: 0, stagger: .08, clearProps: 'all', scrollTrigger: { trigger: '.team ul', start: 'top 80%', once: true } });
  $$('.nums dd[data-n]').forEach(d => { const end = +d.dataset.n, unit = d.textContent.replace(/[\d.]+/, ''), n = { v: 0 }, dec = end % 1 ? 1 : 0;
    gsap.to(n, { v: end, duration: 1.6, scrollTrigger: { trigger: '.nums', start: 'top 88%', once: true }, onUpdate: () => d.textContent = n.v.toFixed(dec) + unit }) });
}
}
