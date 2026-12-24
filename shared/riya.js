// Riya runtime (from riya-web/src, types stripped). No Rive, no splash.
/*
 * riyaRuntime.ts: Riya's rig, states and state machine for the web (no Rive needed).
 *
 * Same parts, pivots and motion as the Rive file. Units are the 512px artboard; rotations in
 * degrees, + = clockwise on screen. Framework-agnostic: React wrapper lives in RiyaMascot.web.tsx.
 */

// ---------------------------------------------------------------- atlas
                                                                                                                       
                                                                                                    

// ---------------------------------------------------------------- 2D affine (canvas order a,b,c,d,e,f)
                                                            
const I      = [1, 0, 0, 1, 0, 0];
const mul = (A     , B     )      => [
  A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1],
  A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3],
  A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5],
];
/** Transform about pivot (px,py): translate by (tx,ty), rotate `rot` deg clockwise, scale sx/sy. */
function M(t                , px        , py        )      {
  const tx = t?.tx ?? 0, ty = t?.ty ?? 0, sx = t?.sx ?? 1, sy = t?.sy ?? 1;
  const a = ((t?.rot ?? 0) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const A = c * sx, B = s * sx, C = -s * sy, D = c * sy;
  return [A, B, C, D, px + tx - (A * px + C * py), py + ty - (B * px + D * py)];
}

// ---------------------------------------------------------------- rig constants
const PV = {
  arm_L: [135.0, 282.4], feathers_L: [111.7, 299.4], arm_R: [342.1, 295.6], feathers_R: [377.0, 307.2],
  head: [256.8, 260.7], jaw: [245.1, 211.0], ground: [256.8, 448.4], clip: [277.5, 359.0],
}         ;
const POCKET_Y = 404;          // device's bottom edge = top of the pocket clip
const TUCK_DIST = 100;         // px the device slides down to tuck away

// ---------------------------------------------------------------- pose
                                                                                      
                    
                                                
                         
                                                                                
                                   
                                                            
                                                                                  
                                                                                                     
                                                   
                                     
  
const T2KEYS = ['root', 'body', 'head', 'arm_L', 'arm_R', 'farm_L', 'farm_R', 'feathers_L', 'feathers_R']         ;

function normalize(p      )       {
  const q       = { ...p };
  if (!q.farm_L) q.farm_L = { rot: q.arm_L?.rot ?? 0, tx: q.arm_L?.tx ?? 0, ty: q.arm_L?.ty ?? 0 };
  if (!q.farm_R) q.farm_R = { rot: q.arm_R?.rot ?? 0, tx: q.arm_R?.tx ?? 0, ty: q.arm_R?.ty ?? 0 };
  return q;
}
const lerp = (a        , b        , u        ) => a + (b - a) * u;
function blendT(a     = {}, b     = {}, u        )     {
  return {
    tx: lerp(a.tx ?? 0, b.tx ?? 0, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), rot: lerp(a.rot ?? 0, b.rot ?? 0, u),
    sx: lerp(a.sx ?? 1, b.sx ?? 1, u), sy: lerp(a.sy ?? 1, b.sy ?? 1, u),
  };
}
function blend(a0      , b0      , u        )       {
  const a = normalize(a0), b = normalize(b0), out       = {};
  for (const k of T2KEYS) (out       )[k] = blendT(a[k], b[k], u);
  out.jaw = lerp(a.jaw ?? 1, b.jaw ?? 1, u);
  out.tuck = lerp(a.tuck ?? 0, b.tuck ?? 0, u);
  out.hood = lerp(a.hood ?? 1, b.hood ?? 1, u);
  const ca = a.clip ?? {}, cb = b.clip ?? {};
  out.clip = {
    follow: lerp(ca.follow ?? 0, cb.follow ?? 0, u), tilt: lerp(ca.tilt ?? 0, cb.tilt ?? 0, u),
    tx: lerp(ca.tx ?? 0, cb.tx ?? 0, u), ty: lerp(ca.ty ?? 0, cb.ty ?? 0, u),
  };
  const late = u >= 0.5 ? b : a;   // discrete things switch half way (Rive "Hold")
  out.eyes = late.eyes ?? null; out.flyL = !!late.flyL; out.flyR = !!late.flyR; out.hoodFront = !!late.hoodFront;
  return out;
}

// ---------------------------------------------------------------- renderer
function drawRiya(
  ctx                          , atlas                   , meta           , pose0      ,
  size        , overlay                = null,
) {
  const p = normalize(pose0);
  const k = size / 512, V      = [k, 0, 0, k, 0, 0];
  const g = PV.ground;
  const Mbody = mul(M(p.root, g[0], g[1]), M(p.body, g[0], g[1]));
  const Mhead = mul(Mbody, M(p.head, PV.head[0], PV.head[1]));
  const MaL = mul(Mbody, M(p.arm_L, PV.arm_L[0], PV.arm_L[1]));
  const MaR = mul(Mbody, M(p.arm_R, PV.arm_R[0], PV.arm_R[1]));
  const MfL = mul(mul(Mbody, M(p.farm_L, PV.arm_L[0], PV.arm_L[1])), M(p.feathers_L, PV.feathers_L[0], PV.feathers_L[1]));
  const MfR = mul(mul(Mbody, M(p.farm_R, PV.arm_R[0], PV.arm_R[1])), M(p.feathers_R, PV.feathers_R[0], PV.feathers_R[1]));
  const Mjaw = mul(Mhead, M({ sy: p.jaw ?? 1 }, PV.jaw[0], PV.jaw[1]));
  const clip = p.clip ?? {}, follow = clip.follow ?? 0, tuck = p.tuck ?? 0;
  const MaRf = mul(Mbody, M({ rot: follow }, PV.arm_R[0], PV.arm_R[1]));
  const Mclip = mul(mul(MaRf, M({ rot: clip.tilt, tx: clip.tx, ty: clip.ty }, PV.clip[0], PV.clip[1])), [1, 0, 0, 1, 0, tuck * TUCK_DIST]);

  const part = (name        , m     , alpha = 1) => {
    const a = meta.parts[name]; if (!a || alpha <= 0.001) return;
    const t = mul(V, m);
    ctx.setTransform(t[0], t[1], t[2], t[3], t[4], t[5]);
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, a.x, a.y, a.w, a.h, a.ox, a.oy, a.ow, a.oh);
  };
  const device = () => {
    if (tuck >= 0.999) return;
    if (tuck > 0.001 && Math.abs(follow) < 0.5) {      // pocket clip, in body space
      ctx.save();
      const t = mul(V, Mbody); ctx.setTransform(t[0], t[1], t[2], t[3], t[4], t[5]);
      ctx.beginPath(); ctx.rect(-1024, -1024, 3072, POCKET_Y + 1024); ctx.clip();
      part('clipboard', Mclip); ctx.restore();
    } else part('clipboard', Mclip);
  };

  ctx.save();
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const liftL = Math.abs(p.arm_L?.rot ?? 0) > 40, liftR = Math.abs(p.arm_R?.rot ?? 0) > 40;
  const lateDevice = Math.abs(follow) >= 0.5;
  part(p.flyL ? 'feathers_L_fly' : 'feathers_L', MfL);
  part(p.flyR ? 'feathers_R_fly' : 'feathers_R', MfR);
  part('body', Mbody);
  if (!lateDevice) device();
  if (!liftL) part('arm_L', MaL);
  if (!liftR) part('arm_R', MaR);
  if (!p.hoodFront) part('hood_R', Mbody, p.hood ?? 1);
  part('head', Mhead);
  part('jaw', Mjaw);
  part('beak_upper', Mhead);
  if (liftL) part('arm_L', MaL);
  if (liftR) part('arm_R', MaR);
  if (lateDevice) { device(); part('arm_R', MaRf); }   // device under the hand that holds it
  if (p.eyes) part(p.eyes, Mhead);
  if (overlay) part(overlay, Mhead);
  if (p.hoodFront) part('hood_R', Mbody, p.hood ?? 1);
  ctx.restore();
}

// ---------------------------------------------------------------- motion helpers
const ease = (u        ) => { u = Math.min(Math.max(u, 0), 1); return u * u * (3 - 2 * u); };
const mod = (a        , n        ) => ((a % n) + n) % n;
const TAU = Math.PI * 2;
/** Piecewise smoothstep between (time, value) keys. */
function key(t        , ks                    ) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 0; i < ks.length - 1; i++) {
    const [t0, v0] = ks[i], [t1, v1] = ks[i + 1];
    if (t >= t0 && t <= t1) { const u = t1 > t0 ? (t - t0) / (t1 - t0) : 1; return v0 + (v1 - v0) * u * u * (3 - 2 * u); }
  }
  return ks[ks.length - 1][1];
}
/** Adds rotations/translations, multiplies scales (same as the preview tool's merge). */
function merge(a      , b      )       {
  const out      = { ...a };
  for (const [kk, v] of Object.entries(b)) {
    if (v && typeof v === 'object' && (T2KEYS                     ).includes(kk)) {
      const d      = { ...(out[kk] ?? {}) };
      for (const [k2, v2] of Object.entries(v      )) {
        d[k2] = k2 === 'sx' || k2 === 'sy' ? (d[k2] ?? 1) * (v2          ) : (d[k2] ?? 0) + (v2          );
      }
      out[kk] = d;
    } else out[kk] = v;
  }
  return out;
}

// ---------------------------------------------------------------- states
function breath(t        , period = 2.4)       {
  const p = (TAU * t) / period;
  return {
    body: { sy: 1 + 0.014 * Math.sin(p), sx: 1 - 0.007 * Math.sin(p) },
    root: { ty: -3.0 * Math.sin(p + 0.4) },
    head: { rot: 1.2 * Math.sin(p + 1.1) },
    arm_L: { rot: 1.5 * Math.sin(p + 0.8) }, arm_R: { rot: -1.5 * Math.sin(p + 0.8) },
  };
}
const idle = (t        )       => breath(t);

function wave(t        )       {
  const up = ease(t / 0.3) * (1 - ease((t - 1.4) / 0.32));
  const osc = t > 0.3 && t < 1.4 ? Math.sin((TAU * (t - 0.3)) / 0.36) : 0;
  return merge(breath(t), {
    arm_L: { rot: (122 + 13 * osc) * up }, feathers_L: { rot: (-60 - 8 * osc) * up },
    head: { rot: 3 * up + 1.5 * osc * up }, root: { ty: -3 * up },
  });
}

function celebrate(t        )       {
  const tuck = ease(t / 0.22) * (1 - ease((t - 1.62) / 0.24));
  const up = ease((t - 0.2) / 0.2) * (1 - ease((t - 1.3) / 0.22));
  const happy = ease((t - 0.22) / 0.12) * (1 - ease((t - 1.38) / 0.14));
  const flap = Math.sin((TAU * (t - 0.4)) / 0.16) * up;
  const fly = ease((t - 0.36) / 0.22) * (1 - ease((t - 1.1) / 0.24));
  const ty = -52 * fly + 4 * Math.sin((TAU * t) / 0.32) * fly;
  const sq = 0.07 * Math.exp(-(((t - 0.3) / 0.05) ** 2)) + 0.08 * Math.exp(-(((t - 1.36) / 0.05) ** 2));
  const st = 0.04 * Math.exp(-(((t - 0.46) / 0.06) ** 2));
  return {
    root: { ty }, body: { sy: 1 - sq + st, sx: 1 + sq * 0.8 - st * 0.5 },
    arm_L: { rot: (126 + 12 * flap) * up }, feathers_L: { rot: (-60 - 10 * flap) * up },
    arm_R: { rot: -(126 + 12 * flap) * up }, feathers_R: { rot: (112 + 10 * flap) * up, tx: 40 * up, ty: 6 * up },
    head: { rot: 4 * Math.sin((TAU * t) / 0.6) * fly }, eyes: happy > 0.5 ? 'eyes_happy' : null, tuck, hood: 0,
  };
}

const softBreath = (t        ) => 1 + 0.012 * Math.sin((TAU * t) / 2.4);
function read(t        )       {
  const head = key(t, [[0, 4], [0.8, 3], [1.6, 5], [2.3, 4], [2.6, 0], [3.1, 0], [3.4, 4], [3.6, 4]]);
  const lookUp = t >= 2.4 && t < 3.2;
  return {
    eyes: lookUp ? null : 'eyes_read', arm_R: { rot: 40 }, feathers_R: { rot: -25 },
    clip: { follow: 40, tilt: -25, ty: -5 }, head: { rot: head }, body: { sy: softBreath(t) }, hood: 0,
  };
}
function think(t        )       {
  const arm = key(t, [[0, 105], [0.35, 101], [0.6, 105], [1.85, 101], [2.1, 105], [3.0, 105]]);
  const head = key(t, [[0, -3], [0.75, 2], [1.5, -3], [2.25, 2], [3.0, -3]]);
  return {
    eyes: 'eyes_up', tuck: 1, arm_R: { rot: arm, tx: -12, ty: -3 }, farm_R: { rot: 15 }, feathers_R: {},
    head: { rot: head }, jaw: 0.6, body: { sy: softBreath(t) }, hoodFront: true,
  };
}
function sleep(t        )       {
  const b = (1 - Math.cos((TAU * t) / 4)) / 2;   // 0 → 1 → 0 over 4 s
  return {
    eyes: 'eyes_closed', jaw: 0.3, head: { ty: 4 * b, rot: -1.5 * b },
    body: { sy: 1 + 0.018 * b, sx: 1 - 0.008 * b }, root: { ty: -1.5 * b },
  };
}

// flight (wings hinge inside the hands, arms stay idle)
const D_TILT = 448.4 - 330.0, LIFT = 40;
const HINGE_L = [122.0 - 111.7, 304.0 - 299.4], HINGE_R = [353.0 - 377.0, 312.0 - 307.2];
                                                                                                                                            
const FLIGHT                            = {
  hover: { T: 0.4, flap: [-80, 20], amp: 1.0, tilt: 0, eyes: null, head: 0, sy: 1.0, x: 18 },
  fly_right: { T: 0.36, flap: [-80, 20], amp: 1.0, tilt: 12, eyes: 'eyes_right', head: 4, sy: 1.0, x: 11 },
  fly_left: { T: 0.36, flap: [-80, 20], amp: 1.0, tilt: -12, eyes: 'eyes_left', head: -4, sy: 1.0, x: 26 },
  fly_up: { T: 0.3, flap: [-80, 20], amp: 1.12, tilt: 0, eyes: 'eyes_up', head: 0, sy: 1.03, x: 19 },
  fly_down: { T: 0.5, flap: [-78, -62], amp: 1.0, tilt: 0, eyes: 'eyes_down', head: 0, sy: 0.98, x: 20 },
};
function rootFor(tilt        , lift        , xoff = 0)     {
  const a = (tilt * Math.PI) / 180;
  return { rot: tilt, tx: xoff - D_TILT * Math.sin(a), ty: -lift + D_TILT * (1 - Math.cos(a)) };
}
function wings(p        , f           , k        )       {
  let [top, bot] = f.flap;
  const mid = (top + bot) / 2; top = mid + (top - mid) * f.amp; bot = mid + (bot - mid) * f.amp;
  const u = (1 - Math.cos(TAU * p)) / 2, rR = (top + (bot - top) * u) * k;
  return {
    flyL: k > 0.5, flyR: k > 0.5, farm_L: {}, farm_R: {},
    feathers_L: { rot: -rR, tx: HINGE_L[0] * k, ty: HINGE_L[1] * k },
    feathers_R: { rot: rR, tx: HINGE_R[0] * k, ty: HINGE_R[1] * k },
  };
}
function flight(name        , t        , k = 1, lift = LIFT)       {
  const f = FLIGHT[name], p = mod(t / f.T, 1);
  const bob = -5 * Math.cos(TAU * (p - 0.5));
  const sq = 0.012 * Math.cos(TAU * (p - 0.25));
  return {
    ...wings(p, f, k),
    root: rootFor(f.tilt, lift - (bob * k * lift) / LIFT, f.x * k),
    body: { sy: f.sy * (1 + sq), sx: 1 - sq * 0.5 },
    head: { rot: f.head + 1.5 * Math.sin(TAU * p) }, eyes: f.eyes, tuck: 1,
  };
}
function takeoff(t        )       {
  const tuck = ease(t / 0.22), k = ease((t - 0.18) / 0.2);
  const crouch = 0.06 * Math.exp(-(((t - 0.3) / 0.06) ** 2));
  const lift = LIFT * ease((t - 0.34) / 0.46);
  return { ...flight('hover', t - 0.8, k, lift), body: { sy: 1 - crouch, sx: 1 + crouch * 0.7 }, tuck };
}
function land(t        )       {
  const lift = LIFT * (1 - ease(t / 0.42)), k = 1 - ease((t - 0.36) / 0.3);
  const squash = 0.07 * Math.exp(-(((t - 0.46) / 0.06) ** 2));
  return { ...flight('hover', t, k, lift), body: { sy: 1 - squash, sx: 1 + squash * 0.7 } };
}
function point(side                  , t        )       {
  const u = mod(t, 1.2) / 1.2, jab = 6 * Math.exp(-(((u - 0.25) / 0.08) ** 2)), arm = 82 + jab;
  const sgn = side === 'left' ? 1 : -1;
  const base       = {
    tuck: 1, eyes: side === 'left' ? 'eyes_left' : 'eyes_right', head: { rot: -5 * sgn },
    body: { sy: 1 + 0.008 * Math.sin((TAU * t) / 2.4) }, root: rootFor(-3 * sgn, 0),
  };
  return side === 'left'
    ? { ...base, flyL: true, arm_L: { rot: arm }, farm_L: { rot: arm }, farm_R: {}, feathers_L: { rot: -40, tx: -25.6, ty: -1.4 }, feathers_R: {} }
    : { ...base, arm_R: { rot: -arm }, farm_R: { rot: -arm }, farm_L: {}, feathers_R: { rot: 40, tx: 30, ty: 4 }, hood: 0 };
}

                       
                                                              
                                                                                                                   

const STATES                                                               = {
  idle: { fn: idle }, wave: { fn: wave, dur: 1.8 }, celebrate: { fn: celebrate, dur: 1.9 },
  read: { fn: read }, think: { fn: think }, sleep: { fn: sleep },
  takeoff: { fn: takeoff, dur: 0.8 }, land: { fn: land, dur: 0.8 },
  hover: { fn: (t) => flight('hover', t) }, fly_right: { fn: (t) => flight('fly_right', t) },
  fly_left: { fn: (t) => flight('fly_left', t) }, fly_up: { fn: (t) => flight('fly_up', t) },
  fly_down: { fn: (t) => flight('fly_down', t) },
  point_left: { fn: (t) => point('left', t) }, point_right: { fn: (t) => point('right', t) },
};

// ---------------------------------------------------------------- state machine (mirrors the Rive one)
                      
                                                                                   
                                                      
  
const FLY_STATES              = ['hover', 'fly_right', 'fly_left', 'fly_up', 'fly_down'];
const BLINK_SEQ = ['eyes_25', 'eyes_55', 'eyes_closed', 'eyes_closed', 'eyes_55', 'eyes_25'];
const TALK_SYL = [0.35, 1.0, 0.55, 0.95, 0.3, 0.8, 1.0, 0.4];

class RiyaMachine {
  inputs         = { isTalking: false, isReading: false, isThinking: false, isSleeping: false, isFlying: false, flyDir: 0, pointDir: 0 };
  state            = 'idle';
  t = 0;
          prev                                        = null;
          blendDur = 0;         blendT = 0;
          triggers = new Set                      ();
          blinkClock = 0;         talkClock = 0;         talkMix = 0;

  fire(name                      ) { this.triggers.add(name); }

          go(next           , ms        ) {
    this.prev = { name: this.state, t: this.t };
    this.state = next; this.t = 0; this.blendDur = ms / 1000; this.blendT = 0;
  }

          transitions() {
    const i = this.inputs, s = this.state, dur = STATES[s].dur, done = dur !== undefined && this.t >= dur;
    const wave = this.triggers.has('wave'), cel = this.triggers.has('celebrate');
    this.triggers.clear();   // like Rive: a trigger not used this frame is dropped
    switch (s) {
      case 'idle':
        if (i.isFlying) return this.go('takeoff', 150);
        if (i.pointDir === 1) return this.go('point_left', 300);
        if (i.pointDir === 2) return this.go('point_right', 300);
        if (i.isSleeping) return this.go('sleep', 500);
        if (i.isThinking) return this.go('think', 350);
        if (i.isReading) return this.go('read', 350);
        if (wave) return this.go('wave', 150);
        if (cel) return this.go('celebrate', 150);
        return;
      case 'wave': case 'celebrate': if (done) this.go('idle', 150); return;
      case 'read': if (!i.isReading) this.go('idle', 300); return;
      case 'think': if (!i.isThinking) this.go('idle', 300); return;
      case 'sleep': if (!i.isSleeping) this.go('idle', 400); return;
      case 'takeoff': if (done) this.go('hover', 0); return;
      case 'hover':
        if (i.flyDir >= 1 && i.flyDir <= 4) return this.go(FLY_STATES[i.flyDir], 150);
        if (!i.isFlying) return this.go('land', 150);
        return;
      case 'fly_right': case 'fly_left': case 'fly_up': case 'fly_down':
        if (i.flyDir !== FLY_STATES.indexOf(s)) this.go('hover', 150); return;
      case 'land':
        if (!done) return;
        if (i.pointDir === 1) return this.go('point_left', 200);
        if (i.pointDir === 2) return this.go('point_right', 200);
        return this.go('idle', 400);
      case 'point_left': case 'point_right': if (i.pointDir === 0) this.go('idle', 400); return;
    }
  }

  /** Advance by dt seconds; returns the pose to draw and the blink/eye overlay (if any). */
  advance(dt        )                                         {
    dt = Math.min(Math.max(dt, 0), 0.1);
    this.t += dt;
    if (this.prev) { this.prev.t += dt; this.blendT += dt; }
    this.transitions();

    let pose = STATES[this.state].fn(this.t);
    if (this.prev) {
      const u = this.blendDur > 0 ? Math.min(this.blendT / this.blendDur, 1) : 1;
      if (u >= 1) this.prev = null;
      else pose = blend(STATES[this.prev.name].fn(this.prev.t), pose, ease(u));
    }

    // talk layer: jaw only, eases in/out
    this.talkMix = Math.min(Math.max(this.talkMix + (this.inputs.isTalking ? dt : -dt) / 0.12, 0), 1);
    if (this.inputs.isTalking) this.talkClock += dt;
    if (this.talkMix > 0) {
      const seg = 0.1, i = Math.floor(this.talkClock / seg), x = (this.talkClock % seg) / seg;
      const a = TALK_SYL[i % TALK_SYL.length], b = TALK_SYL[(i + 1) % TALK_SYL.length];
      pose = { ...pose, jaw: lerp(pose.jaw ?? 1, a + (b - a) * ease(x), this.talkMix) };
    }

    // blink layer: every 3.5 s, not while eyes are already shut/happy
    this.blinkClock = (this.blinkClock + dt) % 3.5;
    const f = Math.floor(this.blinkClock * 30);
    const shut = pose.eyes === 'eyes_closed' || pose.eyes === 'eyes_happy';
    const overlay = !shut && f < BLINK_SEQ.length ? BLINK_SEQ[f] : null;
    return { pose, overlay };
  }
}

// Generated by pack_atlas.py: where each part sits in riya_atlas.webp (x,y,w,h) and on the 512 artboard (ox,oy,ow,oh).
                                               

const RIYA_ATLAS            = {"scale":1.0,"size":[2048,322],"parts":{"body":{"x":0,"y":0,"w":289,"h":249,"ox":98,"oy":204,"ow":289,"oh":249},"head":{"x":291,"y":0,"w":327,"h":213,"ox":94,"oy":60,"ow":327,"oh":213},"feathers_R":{"x":620,"y":0,"w":173,"h":156,"ox":326,"oy":246,"ow":173,"oh":156},"arm_L":{"x":795,"y":0,"w":76,"h":147,"ox":97,"oy":270,"ow":76,"oh":147},"feathers_L":{"x":873,"y":0,"w":163,"h":147,"ox":13,"oy":252,"ow":163,"oh":147},"arm_R":{"x":1038,"y":0,"w":81,"h":142,"ox":301,"oy":283,"ow":81,"oh":142},"feathers_L_fly":{"x":1121,"y":0,"w":122,"h":142,"ox":-8,"oy":238,"ow":122,"oh":142},"feathers_R_fly":{"x":1245,"y":0,"w":123,"h":142,"ox":376,"oy":246,"ow":123,"oh":142},"clipboard":{"x":1370,"y":0,"w":135,"h":96,"ox":207,"oy":315,"ow":135,"oh":96},"eyes_closed":{"x":1507,"y":0,"w":188,"h":73,"ox":155,"oy":139,"ow":188,"oh":73},"eyes_happy":{"x":1697,"y":0,"w":188,"h":73,"ox":155,"oy":139,"ow":188,"oh":73},"eyes_read":{"x":0,"y":251,"w":184,"h":71,"ox":157,"oy":139,"ow":184,"oh":71},"eyes_up":{"x":186,"y":251,"w":184,"h":70,"ox":157,"oy":140,"ow":184,"oh":70},"eyes_left":{"x":372,"y":251,"w":184,"h":70,"ox":157,"oy":140,"ow":184,"oh":70},"eyes_right":{"x":558,"y":251,"w":184,"h":70,"ox":157,"oy":140,"ow":184,"oh":70},"eyes_down":{"x":744,"y":251,"w":184,"h":70,"ox":157,"oy":140,"ow":184,"oh":70},"hood_R":{"x":930,"y":251,"w":86,"h":61,"ox":297,"oy":245,"ow":86,"oh":61},"jaw":{"x":1018,"y":251,"w":75,"h":55,"ox":210,"oy":202,"ow":75,"oh":55},"beak_upper":{"x":1095,"y":251,"w":37,"h":48,"ox":237,"oy":173,"ow":37,"oh":48},"eyes_55":{"x":1134,"y":251,"w":186,"h":46,"ox":156,"oy":139,"ow":186,"oh":46},"eyes_25":{"x":1322,"y":251,"w":184,"h":39,"ox":157,"oy":139,"ow":184,"oh":39}}};
