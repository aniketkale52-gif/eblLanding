/* Riya peeks over the deck: comes up, waves, then looks around and follows the mouse. Below the hero her head hops onto each section heading; beside the questions and on the footer's edge all of her sits and looks around.
   The rig (down to pose) is copied from riya-v3-fluffy/riya.js; sizes are pixels of its source/front.webp (1312 x 1199). */
(() => {
  const NAMES = ['body', 'wingL', 'cheekL', 'wingR', 'cheekR', 'eyes'];
  const peek = document.querySelector('.riya-up'), cv = peek.firstElementChild;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;

  const VS = `
  attribute vec2 p; varying vec2 r; uniform vec2 look; uniform vec4 rect;
  uniform float breathe, tilt, ears, flap, raise, sway, bounce, wing, mirror, onlyHead;
  vec2 rot(vec2 q, vec2 c, float a){ q -= c; return c + vec2(q.x*cos(a) - q.y*sin(a), q.x*sin(a) + q.y*cos(a)); }
  float dot2(vec2 a){ return dot(a, a); }
  void main(){
    r = rect.xy + p * rect.zw; vec2 q = r;
    if (wing > .5) {
      vec2 s = vec2(1084., 806.); float d = distance(r, s);
      q = s + (q - s) * (1. + .1 * abs(raise));                      // opens up as it lifts
      q = rot(q, s, raise + sway * d / 230. + flap * (.5 + d / 260.));
    }
    if (mirror > .5) q.x = 1311. - q.x;                              // the left wing is stored mirrored
    if (onlyHead > .5) {                                                  // head only: the face travels round the ball, ears lag behind it
      vec2 o = q, n = (o - vec2(656., 556.)) / vec2(492., 418.), b = (o - vec2(658., 610.)) / vec2(75., 90.);
      float le = smoothstep(0., 230., 330. - o.y) * smoothstep(470., 380., o.x), re = smoothstep(0., 230., 330. - o.y) * smoothstep(850., 930., o.x);
      q = rot(q, vec2(370., 300.), -ears * le); q = rot(q, vec2(950., 300.), ears * re);
      q += look * (vec2(138., 104.) * max(0., 1. - pow(dot2(n), 1.5)) + vec2(34., 26.) * exp(-dot2(b)) - vec2(26., 22.) * (le + re));
      q = rot(q, vec2(656., 640.), tilt * 1.6);
      q.x += (q.x - 656.) * (breathe * .012 - bounce * .6);
      q.y -= (965. - q.y) * (breathe * .012 + bounce);
      gl_Position = vec4((q.x - 656.) / 620., -(q.y - 500.) / 620., 0., 1.);
      return;
    }
    if (wing < .5) {
      vec2 o = q;
      float le = smoothstep(0., 230., 330. - o.y) * smoothstep(470., 380., o.x);
      float re = smoothstep(0., 230., 330. - o.y) * smoothstep(850., 930., o.x);
      q = rot(q, vec2(370., 300.), -ears * le); q = rot(q, vec2(950., 300.), ears * re);
      vec2 f = (o - vec2(657., 540.)) / vec2(400., 300.);
      q += look * vec2(20., 13.) * exp(-dot(f, f));                  // the face slides a little, so the head seems to turn
      vec2 b = (o - vec2(658., 610.)) / vec2(75., 90.);
      q += look * vec2(9., 6.) * exp(-dot(b, b));
    }
    float up = smoothstep(1130., 1000., q.y);                        // feet stay on the ground
    q = rot(q, vec2(657., 1090.), tilt * up * smoothstep(1100., 500., q.y));
    q.x += (q.x - 657.) * breathe * .012 * up;
    q.y -= (1130. - q.y) * (breathe * .010 + bounce) * up;
    q.x -= (q.x - 657.) * bounce * .5 * up;
    gl_Position = vec4((q.x - 656.) / 760., -(q.y - 560.) / 760., 0., 1.);
  }`;
  const FS = `
  precision highp float; varying vec2 r; uniform sampler2D tex, eyes; uniform vec4 rect;
  uniform float wing, plain, pupil, mouth, round, blush; uniform vec2 gaze, lid, happy;
  vec4 pic(vec2 q){ return texture2D(tex, (q - rect.xy) / rect.zw); }
  float ell(vec2 c, vec2 s){ return length((r - c) / s); }
  float seg(vec2 q, vec2 a, vec2 b){ vec2 d = b - a; float h = clamp(dot(q - a, d) / dot(d, d), 0., 1.); return length(q - a - d * h) + h * 2.5; }
  vec3 eye(vec3 c, vec2 e, vec2 i, vec2 l, float n, float lid, float happy, float side){
    float d = ell(e, vec2(122., 113.));
    if (d > 1.15) return c;
    float hole = max(smoothstep(1.012, .988, d), smoothstep(1.02, .99, ell(i, vec2(86., 95.)))) * smoothstep(1.0, .985, ell(l, vec2(157., 160.)));
    vec2 g = (r - gaze - i) / pupil + vec2(95. + fract(i.x), i.y - 435.);
    if (g.x > 1. && g.x < 189. && g.y > 1. && g.y < 199.) { vec4 t = texture2D(eyes, (g + vec2(n * 200., 0.)) / vec2(600., 200.)); c = mix(c, t.rgb, t.a); }
    float x = (r.x - e.x) / 122., k = sqrt(max(0., 1.0 - x * x));
    float shut = e.y + mix(24. + 40. * k, 34. - 62. * k, happy);     // a blink curves down, a smile curves up
    float top = mix(e.y - 116. * k - 10., shut, lid), low = mix(e.y + 116. * k + 10., shut, lid * mix(smoothstep(.55, 1., lid), 1., happy));
    float grain = texture2D(eyes, vec2(400. + mod(r.x, 198.) + 1., mod(r.y - top + 500., 126.) + 2.) / vec2(600., 200.)).r - .5;
    float v = clamp((r.y - e.y + 112.) / 224., 0., 1.);
    vec3 skin = mix(vec3(.925, .785, .70), vec3(.985, .872, .79), smoothstep(0., .75, v)) + grain * .18;
    skin *= 1. - .10 * smoothstep(34., 0., abs(r.y - top)) * step(r.y, top);
    c *= 1. - .22 * lid * smoothstep(30., 0., r.y - top);            // lid shadow on the eyeball
    c = mix(c, skin, max(smoothstep(1.2, -1.2, r.y - top), smoothstep(-1.2, 1.2, r.y - low)));
    vec3 ink = vec3(.20, .06, .27); float on = smoothstep(.02, .25, lid);
    float w = (2.5 + 5.5 * k) * on;
    c = mix(c, ink, smoothstep(w + 1.3, w - 1.3, abs(r.y - top)) * smoothstep(1., .93, abs(x)));
    c = mix(pic(r).rgb, c, hole);
    vec2 q = vec2((r.x - e.x) * side, r.y - e.y);                    // happy lashes, on the outer corner
    float la = min(seg(q, vec2(103., -2.), vec2(130., -10.)), seg(q, vec2(110., 10.), vec2(138., 8.)));
    return mix(c, ink, smoothstep(4.8, 3., la) * happy * smoothstep(.7, 1., lid));
  }
  vec3 beak(vec3 c){
    float dx = r.x - 659.;
    if (mouth < .01 || abs(dx) > 58. || r.y < 606. || r.y > 800.) return c;
    float u = 620. + 29. * exp(-pow((r.x - 662.) / 23., 2.));        // lower edge of the top beak
    float grow = 1. + mouth * .95, edge = 684. - 66. * pow(abs(dx) / 52., 2.2), b = 620. + (edge - 620.) * grow;
    float lip = mix(max(edge - u, 0.), 15., smoothstep(0., .4, mouth));
    c *= 1. - .16 * mouth * smoothstep(26., 0., r.y - b) * step(b, r.y) * smoothstep(50., 20., abs(dx));
    if (r.y <= u) return c;
    vec3 s = pic(vec2(r.x, 620. + (r.y - 620.) / grow)).rgb;               // the real lower beak, opened downwards
    c = mix(c, s, smoothstep(.52, .40, s.b) * step(.45, s.r));
    float hw = mix(43., 27., round), inn = min(r.y - u, b - lip - r.y);
    float m = smoothstep(-.8, 1.4, inn) * smoothstep(hw, hw - 3., abs(r.x - 660.) + mix(0., 7., round) * pow(abs(r.y - (u + b) * .5) / max(8., (b - u) * .5), 3.));
    vec3 red = mix(vec3(.27, .03, .05), vec3(.45, .06, .08), smoothstep(u, b, r.y));
    float tongue = length(vec2(r.x - 660., r.y - b + 6.) / vec2(27., 14. + 32. * mouth));
    red = mix(red, vec3(.82, .25, .30), smoothstep(1.05, .85, tongue));
    return mix(c, red, m);
  }
  void main(){
    vec4 t = pic(r); vec3 c = t.rgb;
    if (plain < .5) {
      float cream = smoothstep(.52, .66, c.g) * smoothstep(.35, .5, c.b);
      float bl = max(smoothstep(1., 0., ell(vec2(346., 684.), vec2(92., 66.))), smoothstep(1., 0., ell(vec2(966., 684.), vec2(92., 66.))));
      c = mix(c, c * vec3(1., .62, .68), bl * blush * cream);
      c = eye(c, vec2(478., 531.), vec2(515., 534.5), vec2(441., 534.), 0., lid.x, happy.x, -1.);
      c = eye(c, vec2(832., 531.), vec2(800.5, 535.5), vec2(871., 534.), 1., lid.y, happy.y, 1.);
      c = beak(c);
    }
    gl_FragColor = vec4(c * t.a, t.a);
  }`;
  const prog = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  const loc = {}, F1 = ['breathe', 'tilt', 'ears', 'flap', 'bounce', 'pupil', 'mouth', 'round', 'blush'], F2 = ['look', 'gaze', 'lid', 'happy'];
  for (const n of [...F1, ...F2, 'raise', 'sway', 'rect', 'wing', 'mirror', 'onlyHead', 'plain', 'tex', 'eyes']) loc[n] = gl.getUniformLocation(prog, n);
  const N = 48, v = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = x / N, b = y / N, d = 1 / N; v.push(a, b, a + d, b, a, b + d, a + d, b, a + d, b + d, a, b + d); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const load = src => new Promise((ok, no) => {
    let tries = 0; const i = new Image(); i.onerror = () => ++tries < 5 ? setTimeout(() => { i.src = src; }, tries * 1500) : no(); i.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i);
      for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
      ok(t);
    }; i.src = src;
  });

  // ---- moves: each one is a function of its own time and only adds to the breathing, so any two can blend
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = x => Math.min(1, Math.max(0, x)), ease = x => (x = clamp(x), x * x * (3 - 2 * x));
  const back = x => (x = clamp(x), 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2);
  const hold = (t, a, b, d) => ease((t - a) / d) * (1 - ease((t - b) / d));
  const blink = t => t < 0 || t > .3 ? 0 : t < .1 ? ease(t / .1) : 1 - ease((t - .13) / .17);
  const arc = x => x <= 0 || x >= 1 ? 0 : 4 * x * (1 - x);

  const wingUp = (t, a, b) => back((t - a) / .5) * (1 - ease((t - b) / .55));
  const MOVES = {
    wave: { d: () => 3.2, f: t => {
      const up = wingUp(t, .22, 2.35), s = Math.sin((t - .72) * 11) * .3 * hold(t, .72, 2.2, .18), j = hold(t, .35, 2.4, .16);
      return { raiseR: .13 * hold(t, 0, .2, .18) - 2.05 * up + s * .6, swayR: s * .9, smile: j, tilt: -.035 * j, ears: .12 * j, bounce: .035 * arc((t - .2) / .5) - .03 * hold(t, .02, .18, .14) };
    } },
    land: { d: () => 1.6, f: t => { const j = hold(t, 0, 1.25, .12); return { smile: j, blush: .5 * j, ears: .08 * j, bounce: .03 * arc((t - .12) / .4) }; } },
    go: { d: () => .98, f: (t, p) => {                                // one hop, ending in a squash
      const a = arc((t - .14) / .66), j = hold(t, 0, .7, .1);
      return { x: p.dx * j, y: p.dy * j, lean: p.dx * .24 * a, ears: -.22 * a, bounce: .06 * a - .07 * hold(t, 0, .08, .06) - .09 * hold(t, .78, .82, .08) };
    } }
  };
  const ADD = ['x', 'y', 'mouth', 'round', 'blush', 'pupil', 'ears', 'bounce', 'tilt', 'raiseL', 'raiseR', 'swayL', 'swayR', 'smile', 'lids', 'lidR', 'happyR', 'blink', 'breath', 'side', 'up', 'lean'];
  function pose(t, plays, look) {
    const m = Object.fromEntries(ADD.map(k => [k, 0]));
    for (const p of plays) { const o = MOVES[p.name].f(p.t, p); for (const k in o) m[k] += o[k] * p.w; }
    const l = t % 7.3, b = calm ? 0 : Math.sin(t * 2 * Math.PI / 3.4) * (1 + m.breath), x = Math.max(-1.3, Math.min(1.3, look[0] + m.x)), y = Math.max(-1.1, Math.min(1.1, look[1] + m.y));
    const shut = Math.max(m.blink, m.lids, m.smile, calm ? 0 : Math.max(blink(l - 2.1), blink(l - 5.2), blink(l - 5.55))), smile = m.smile > .02 ? 1 : 0;
    return { look: [x, y], gaze: [x * 22 + Math.min(0, x) * 14, y * 24], breathe: b, tilt: m.tilt + x * .012, ears: m.ears + (calm ? 0 : .04 * Math.sin(t * 1.7)), flap: calm ? 0 : Math.sin(t * 2 * Math.PI / 3.4 - .9) * .022,
      raise: [m.raiseL, m.raiseR], sway: [m.swayL, m.swayR], bounce: m.bounce, pupil: 1 + m.pupil, mouth: clamp(m.mouth), round: clamp(m.round), blush: clamp(m.blush),
      lid: [clamp(shut), clamp(Math.max(shut, m.lidR))], happy: [smile, smile || (m.happyR > .02 ? 1 : 0)], side: m.side, up: m.up, lean: m.lean };
  }

  const T = [], all = [0, 0, 1312, 1199];
  function draw(s, head) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    for (const k of F1) gl.uniform1f(loc[k], s[k]);
    for (const k of F2) gl.uniform2f(loc[k], ...s[k]);
    gl.uniform1f(loc.onlyHead, head ? 1 : 0); gl.uniform1i(loc.eyes, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T[5]); gl.activeTexture(gl.TEXTURE0);
    const layer = (tex, rect, plain = 1, wing = 0, left = 0) => {
      gl.bindTexture(gl.TEXTURE_2D, T[tex]); gl.uniform4f(loc.rect, ...rect); gl.uniform1f(loc.plain, plain); gl.uniform1f(loc.wing, wing); gl.uniform1f(loc.mirror, left);
      gl.uniform1f(loc.raise, s.raise[left ? 0 : 1]); gl.uniform1f(loc.sway, s.sway[left ? 0 : 1]); gl.drawArrays(gl.TRIANGLES, 0, N * N * 6);
    };
    if (head) return layer(6, all, 0);
    layer(0, all, 0); layer(1, [980, 680, 250, 360], 1, 1, 1); layer(2, [900, 560, 260, 290], 1, 0, 1); layer(3, [980, 680, 250, 360], 1, 1); layer(4, [900, 560, 260, 290]);
  }

  // ---- seen = seconds since she came into view: up at .9, wave at 1.5 (3.2s long), then she sinks to a peek
  let clock = 0, last = 0, seen = 0, soft = [0, 0], mouse, raf = 0;
  const idle = (t = clock) => { const l = t % 9; return [-.8 * hold(l, 1.1, 2.4, .3) + .8 * hold(l, 5, 6.4, .3), -.3 * hold(l, 5, 6.4, .3)]; };
  function tick(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; return dt; }
  function aim(el, want, busy, now, dt, soft) {                       // she looks at the mouse, unless she is busy
    if (!busy && mouse && now - mouse.t < 2500) {
      const b = el.getBoundingClientRect(), c = x => Math.max(-1, Math.min(1, x)), reach = Math.max(210, b.width * .6);
      want = [c((mouse.x - b.left - b.width / 2) / reach), c((mouse.y - b.top - b.height * .47) / reach)];
    }
    const far = Math.max(1, Math.hypot(...want));                      // corners would fold the picture
    return soft.map((v, i) => v + (want[i] / far - v) * (1 - Math.exp(-dt * 10)));
  }
  function frame(now) {
    const dt = tick(now); seen += dt;
    const t = seen - 1.5, waving = t < MOVES.wave.d();
    peek.classList.toggle('r-in', seen > .9); peek.classList.toggle('r-low', !waving);
    soft = aim(cv, waving ? [0, 0] : idle(), waving, now, dt, soft);
    draw(pose(clock, t > 0 && waving ? [{ name: 'wave', t, w: 1 }] : [], soft)); raf = requestAnimationFrame(frame);
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mouse = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
  Promise.all(NAMES.map(n => load(`img/riya/${n}.webp`))).then(t => {
    T.push(...t);
    if (calm) { draw(pose(0, [], [0, 0])); peek.classList.add('r-in', 'r-low'); }
    // off screen she rests; back in view she says hello again
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); hero = e.isIntersecting;
      if (hero && !calm) { seen = 0; peek.classList.remove('r-in', 'r-low'); last = performance.now(); raf = requestAnimationFrame(frame); }
      headings();
    }).observe(peek);
    document.querySelectorAll('.faq5 canvas, .sub5 canvas, .end5 canvas').forEach(beside);
    load('img/riya/head.webp').then(t => { T[6] = t; headings(); });
  });

  // ---- all of her, beside the questions and again on the footer's edge: waves when she comes into view, then looks around and follows the mouse. Same canvas trick as the head below, with her own clock.
  function beside(el) {
    const c = el.getContext('2d');
    let on = 0, start, then, look = [0, 0];
    const paint = p => { draw(p); c.clearRect(0, 0, 500, 500); c.drawImage(cv, 0, 0); };
    if (calm) return paint(pose(0, [], look));
    const step = now => {
      const dt = Math.min(.05, (now - then) / 1000), t = (now - start) / 1000 - .5, waving = t < MOVES.wave.d(); then = now;
      look = aim(el, waving ? [0, 0] : idle(now / 1000), waving, now, dt, look);
      paint(pose(now / 1000, t > 0 && waving ? [{ name: 'wave', t, w: 1 }] : [], look)); on = requestAnimationFrame(step);
    };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(on); if (e.isIntersecting) { start = then = performance.now(); on = requestAnimationFrame(step); } }, { threshold: .4 }).observe(el);
  }

  // ---- past the hero only her head goes on: one hop onto each heading, then she stays. Left heading: at its left edge. Centred heading: in the middle.
  // Drawn with the hero's canvas (never both on screen) and copied over, so there is one WebGL context.
  const heads = [...document.querySelectorAll('main > section:not(.hero, .faq5, .let5, .aim5, .end5) h2')], hop = document.createElement('div'), pic = document.createElement('canvas').getContext('2d'), shade = document.createElement('i');
  pic.canvas.width = pic.canvas.height = 240; pic.imageSmoothingQuality = 'high';
  hop.className = 'riya-hop'; hop.ariaHidden = 'true'; hop.append(shade, pic.canvas); document.body.append(hop);
  let hero = true, near, home, pos, go, landed = 9, run = 0, wait;
  function seat(h) {                                                  // the ground under her: 10px above the letters of the heading's first line
    const css = getComputedStyle(h), r = document.createRange(), w = document.createTreeWalker(h, 4), all = [];
    pic.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    while (w.nextNode()) for (const m of w.currentNode.data.matchAll(/\S+/g)) {
      r.setStart(w.currentNode, m.index); r.setEnd(w.currentNode, m.index + m[0].length);
      const b = r.getBoundingClientRect(), t = pic.measureText(m[0]);
      all.push({ line: b.top, l: b.left, r: b.right, y: b.top + t.fontBoundingBoxAscent - t.actualBoundingBoxAscent, base: b.top + t.fontBoundingBoxAscent });
    }
    const line = all.filter(o => o.line < all[0].line + 8), end = line.at(-1);
    if (h.dataset.riya) return { x: scrollX + end.r + hop.offsetWidth * .55, y: scrollY + end.base + parseFloat(css.fontSize) * .34 };   // beside the first line, where a logo sits above it
    return { x: scrollX + (css.textAlign === 'center' ? (line[0].l + end.r) / 2 : line[0].l + hop.offsetWidth * .4), y: scrollY + Math.min(...line.map(o => o.y)) - 10 };
  }
  const sit = () => { if (home && !go) { pos = seat(home); put(0, 0); if (calm) { show([]); draw(pose(0, [], [0, 0])); } } };
  function put(lift, lean) {
    const s = hop.offsetWidth, high = lift / s;
    hop.style.transform = `translate(${pos.x - s / 2}px,${pos.y - s}px)`;
    pic.canvas.style.transform = `translateY(${s * .125 - 6 - lift}px) rotate(${lean}rad)`;
    shade.style.transform = `scale(${1 - .5 * high})`; shade.style.opacity = 1 - .8 * high;
  }
  function show(plays) { const p = pose(clock, plays, soft); draw(p, true); pic.clearRect(0, 0, 240, 240); pic.drawImage(cv, 0, 0, 240, 240); return p; }
  function headings() {
    hop.classList.toggle('on', !hero && !!home);
    if (hero) { home = near = go = null; return; }
    if (!T[6]) return;
    if (home && !run && !calm) { last = performance.now(); run = requestAnimationFrame(hopping); }
    const h = heads.filter(x => { const y = x.getBoundingClientRect().top; return y > 90 && y < innerHeight * .72; }).pop();
    if (!h || h === near) return;
    near = h; clearTimeout(wait);
    wait = setTimeout(() => {                                          // wait until they stop flicking past
      if (hero || near !== h || home === h) return;
      const to = seat(h), y = pos && pos.y - scrollY;
      const from = home && y > 0 && y < innerHeight ? pos : { x: -hop.offsetWidth, y: to.y }, dx = to.x - from.x, dy = to.y - from.y, far = Math.hypot(dx, dy) || 1;
      home = h; pos = from; go = calm ? null : { t: 0, from, to, far, dx: dx / far, dy: dy / far * .8 };
      if (calm) sit();
      headings();
    }, 120);
  }
  function hopping(now) {
    const dt = tick(now), y = pos.y - scrollY;
    if (hero || !go && (y < -20 || y > innerHeight + 200)) { run = 0; return; }   // rests while off screen
    let lift = 0; landed += dt;
    if (go) {
      go.t += dt * 1.6; const k = clamp((go.t - .14) / .66), e = k * (.6 + .4 * ease(k));
      pos = { x: go.from.x + (go.to.x - go.from.x) * e, y: go.from.y + (go.to.y - go.from.y) * e }; lift = arc(k) * Math.min(64, 24 + go.far * .12);
    }
    soft = aim(hop, go ? [0, 0] : idle(), go, now, dt, soft);
    put(lift, show(go ? [{ name: 'go', w: 1, ...go }] : landed < 1.6 ? [{ name: 'land', t: landed, w: 1 }] : []).lean);
    if (go && go.t > .98) { go = null; landed = 0; }
    run = requestAnimationFrame(hopping);
  }
  addEventListener('scroll', headings, { passive: true });
  new ResizeObserver(sit).observe(document.body);
})();
