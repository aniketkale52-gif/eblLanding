// About us in V1 and V2: photos drop in, the rest rises as you scroll
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: 'power3.out', duration: .9 });
  const on = (what, trigger, vars) => document.querySelector(trigger) && gsap.from(what, { opacity: 0, clearProps: 'all', scrollTrigger: { trigger, start: 'top 76%', once: true }, ...vars });
  gsap.from('.a-string li, .a-pics .a-pic', { y: -150, opacity: 0, stagger: { each: .08, from: 'center' }, duration: 1.1, ease: 'back.out(1.3)', clearProps: 'all' });
  gsap.from('main h1, main h1 ~ *', { y: 28, opacity: 0, stagger: .12, delay: .4, clearProps: 'all' });
  on('.a-letter', '.a-env', { y: 150, opacity: 1, duration: 1.4 });
  on('.a-msgs > *', '.a-phone', { y: 24, scale: .94, transformOrigin: '0 100%', stagger: .45, duration: .6, ease: 'back.out(1.6)' });
  on('.a-pay', '.a-slip', { x: 60, stagger: .14 });
  on('.a-zero > *', '.a-zero', { y: 30, stagger: .12 });
  on('.a-story li', '.a-story ol', { y: 30, stagger: .1 });
  on('.a-hero2 .a-pic, .a-tag', '.a-hero2', { y: 50, stagger: .14 });
  on('.a-team li', '.a-team ul', { y: 46, stagger: .07 });
}
