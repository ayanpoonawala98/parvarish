'use client';

// Hand-written scenes. Every drawn element is a pure function of the clock, so
// the picture is animated frame by frame, and the same code gives the stepped
// version for readers who ask for reduced motion.
//
// Characters are rigged: two-bone arms with an elbow and two-bone legs with a
// knee and a foot, driven by hand targets and foot targets rather than by a
// single rotating stick. Poses are named states blended over time, so a figure
// can reach, throw, plant a foot and settle.
//
// No library, no video, no third party. viewBox is 320 x 200.

type KF = [number, number];
type Pt = { x: number; y: number };

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x: number) => {
  const c = 1.70158;
  const p = x - 1;
  return 1 + (c + 1) * p * p * p + c * p * p;
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const seg = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(0.0001, b - a));

/** Piecewise keyframe interpolation, eased inside each segment. */
function kf(t: number, frames: KF[], ease: (x: number) => number = easeInOut): number {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    if (t <= frames[i][0]) {
      const [t0, v0] = frames[i - 1];
      const [t1, v1] = frames[i];
      const k = ease(clamp01((t - t0) / Math.max(0.0001, t1 - t0)));
      return v0 + (v1 - v0) * k;
    }
  }
  return frames[frames.length - 1][1];
}

/** Damped follow-through: a limb overshoots and settles after a hit at t0. */
const follow = (base: number, t: number, t0: number, amp = 9, freq = 24, decay = 7) =>
  t > t0 ? base + amp * Math.exp(-decay * (t - t0)) * Math.sin(freq * (t - t0)) : base;

/** Squash after a landing, decaying in about a fifth of a second. */
const squash = (t: number, tLand: number) =>
  t > tLand ? 1 - 0.3 * Math.exp(-16 * (t - tLand)) * Math.cos(20 * (t - tLand)) : 1;

/** A blink every few seconds, so the faces are alive. */
const blink = (t: number, period = 3.6) => ((t % period) > period - 0.14 ? 0.12 : 1);

const SKIN_A = '#e3ab80';
const SKIN_B = '#c9885f';
const HAIR = '#3a2b22';
const INK = '#2a2119';

/* ------------------------------------------------------------------- the rig */

/**
 * Two-bone IK: given a root and a target, find the middle joint. `bend` picks
 * which side the elbow or knee falls on.
 */
function ik(root: Pt, target: Pt, upper: number, lower: number, bend: 1 | -1) {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const raw = Math.hypot(dx, dy);
  const d = Math.min(Math.max(raw, 0.001), upper + lower - 0.01);
  const base = Math.atan2(dy, dx);
  const cosA = (upper * upper + d * d - lower * lower) / (2 * upper * d);
  const ang = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const joint = { x: root.x + Math.cos(base + bend * ang) * upper, y: root.y + Math.sin(base + bend * ang) * upper };
  const end = { x: root.x + Math.cos(base) * d, y: root.y + Math.sin(base) * d };
  return { joint, end };
}

type Pose = {
  hipDy: number;
  lean: number;
  headTurn: number;
  handL: Pt;
  handR: Pt;
  footL: Pt;
  footR: Pt;
  mouth: number;
  eyes: number;
};

const IDLE: Pose = {
  hipDy: 0,
  lean: 0,
  headTurn: 0,
  handL: { x: -13, y: 24 },
  handR: { x: 13, y: 24 },
  footL: { x: -9, y: 46 },
  footR: { x: 9, y: 46 },
  mouth: 0.8,
  eyes: 1,
};

const pose = (patch: Partial<Pose>): Pose => ({ ...IDLE, ...patch });

function blend(a: Pose, b: Pose, k: number): Pose {
  const p = (a1: Pt, b1: Pt): Pt => ({ x: lerp(a1.x, b1.x, k), y: lerp(a1.y, b1.y, k) });
  return {
    hipDy: lerp(a.hipDy, b.hipDy, k),
    lean: lerp(a.lean, b.lean, k),
    headTurn: lerp(a.headTurn, b.headTurn, k),
    handL: p(a.handL, b.handL),
    handR: p(a.handR, b.handR),
    footL: p(a.footL, b.footL),
    footR: p(a.footR, b.footR),
    mouth: lerp(a.mouth, b.mouth, k),
    eyes: lerp(a.eyes, b.eyes, k),
  };
}

/** The held poses of a scene, blended with easing between them. */
function poseAt(t: number, frames: [number, Pose][]): Pose {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    if (t <= frames[i][0]) {
      const [t0, p0] = frames[i - 1];
      const [t1, p1] = frames[i];
      return blend(p0, p1, easeInOut(clamp01((t - t0) / Math.max(0.0001, t1 - t0))));
    }
  }
  return frames[frames.length - 1][1];
}

function Bone({ a, b, w, color }: { a: Pt; b: Pt; w: number; color: string }) {
  return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={w} strokeLinecap="round" style={{ stroke: color }} />;
}

function Arm({ side, hand, shirt, skin }: { side: -1 | 1; hand: Pt; shirt: string; skin: string }) {
  const shoulder: Pt = { x: side * 12, y: -5 };
  const { joint, end } = ik(shoulder, hand, 15, 14, -1);
  return (
    <g>
      <Bone a={shoulder} b={joint} w={6.6} color={shirt} />
      <Bone a={joint} b={end} w={5.4} color={skin} />
      <circle cx={end.x} cy={end.y} r={4.1} fill={skin} />
    </g>
  );
}

function Leg({ side, foot, trouser, shoe }: { side: -1 | 1; foot: Pt; trouser: string; shoe: string }) {
  const hip: Pt = { x: side * 7, y: 8 };
  const { joint, end } = ik(hip, foot, 19, 18, 1);
  return (
    <g>
      <Bone a={hip} b={joint} w={8} color={trouser} />
      <Bone a={joint} b={end} w={6.6} color={trouser} />
      <ellipse cx={end.x + side * 3.5} cy={end.y + 1} rx={7} ry={3.8} fill={shoe} />
    </g>
  );
}

function Kid({
  x,
  y,
  s = 1,
  flip = false,
  p,
  shirt = 'var(--green)',
  skin = SKIN_A,
  trouser = 'var(--ink-2)',
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  p: Pose;
  shirt?: string;
  skin?: string;
  trouser?: string;
}) {
  const breathe = Math.sin(p.hipDy * 12) * 0.4;
  return (
    <g transform={`translate(${x} ${y + p.hipDy + breathe}) scale(${flip ? -s : s} ${s})`}>
      {/* back limbs */}
      <g opacity={0.92}>
        <Leg side={-1} foot={p.footL} trouser={trouser} shoe={INK} />
        <Arm side={-1} hand={p.handL} shirt={shirt} skin={skin} />
      </g>
      {/* body and head, leaning from the hip */}
      <g transform={`rotate(${p.lean} 0 0)`}>
        <rect x={-14} y={-10} width={28} height={33} rx={13} style={{ fill: shirt }} />
        <rect x={-4} y={-15} width={8} height={8} rx={3} fill={skin} />
        <g transform={`rotate(${p.headTurn} 0 -18)`}>
          <circle cx={0} cy={-27} r={15} fill={skin} />
          <path d="M -15 -30 Q 0 -46 15 -30 Q 0 -38 -15 -30" fill={HAIR} />
          <g transform={`translate(0 -28) scale(1 ${p.eyes})`}>
            <circle cx={-4.6} cy={0} r={1.9} fill={INK} />
            <circle cx={4.6} cy={0} r={1.9} fill={INK} />
          </g>
          <path
            d={`M -4.6 -20 Q 0 ${-20 + 4.4 * p.mouth} 4.6 -20`}
            stroke={INK}
            strokeWidth={1.7}
            fill="none"
            strokeLinecap="round"
          />
        </g>
        {/* front arm sits over the body */}
        <Arm side={1} hand={p.handR} shirt={shirt} skin={skin} />
      </g>
      {/* front leg */}
      <Leg side={1} foot={p.footR} trouser={trouser} shoe={INK} />
    </g>
  );
}

function Ball({ x, y, spin = 0, r = 9, sy = 1 }: { x: number; y: number; spin?: number; r?: number; sy?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={r + 2} rx={r * 0.85} ry={2.4} fill="#000" opacity={0.13} />
      <g transform={`rotate(${spin}) scale(${2 - sy} ${sy})`}>
        <circle r={r} style={{ fill: 'var(--accent)' }} />
        <path
          d={`M ${-r * 0.55} ${-r * 0.3} A ${r} ${r} 0 0 1 ${r * 0.55} ${-r * 0.3}`}
          stroke="#fff"
          strokeWidth={1.7}
          fill="none"
          opacity={0.5}
        />
      </g>
    </g>
  );
}

function Ground() {
  return (
    <g opacity={0.16} style={{ stroke: 'currentColor' }}>
      <line x1={8} y1={170} x2={312} y2={170} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={80} cy={170} rx={34} ry={3.4} fill="currentColor" stroke="none" />
      <ellipse cx={244} cy={170} rx={34} ry={3.4} fill="currentColor" stroke="none" />
    </g>
  );
}

function Backdrop({ variant }: { variant: 'room' | 'table' }) {
  if (variant === 'table') {
    return (
      <g>
        <ellipse cx={160} cy={118} rx={150} ry={62} style={{ fill: 'currentColor' }} opacity={0.04} />
        <line x1={0} y1={168} x2={320} y2={168} style={{ stroke: 'currentColor' }} strokeWidth={1.5} opacity={0.12} />
      </g>
    );
  }
  return (
    <g>
      <rect x={0} y={0} width={320} height={170} style={{ fill: 'currentColor' }} opacity={0.035} />
      <rect x={0} y={170} width={320} height={30} style={{ fill: 'currentColor' }} opacity={0.075} />
      <g style={{ stroke: 'currentColor' }} opacity={0.2} fill="none" strokeWidth={2}>
        <rect x={236} y={20} width={56} height={48} rx={5} />
        <line x1={264} y1={20} x2={264} y2={68} />
        <line x1={236} y1={44} x2={292} y2={44} />
      </g>
      <g transform="translate(34 152)">
        <rect x={-9} y={0} width={18} height={16} rx={3} style={{ fill: 'var(--amber)' }} opacity={0.5} />
        <path d="M 0 0 C -14 -8 -12 -26 0 -30 C 12 -26 14 -8 0 0 Z" style={{ fill: 'var(--green)' }} opacity={0.32} />
      </g>
      <ellipse cx={160} cy={179} rx={126} ry={10} style={{ fill: 'var(--accent)' }} opacity={0.06} />
    </g>
  );
}

/* ------------------------------------------------------------ 1. turn taking */

const MEERA_POSES: [number, Pose][] = [
  [0, pose({ handR: { x: 18, y: 20 } })],
  [0.75, pose({ hipDy: 1, lean: -5, handR: { x: -2, y: 2 }, handL: { x: -17, y: 14 }, footR: { x: 11, y: 46 } })],
  [1.35, pose({ hipDy: -1, lean: 7, handR: { x: 26, y: 8 }, handL: { x: -18, y: 22 }, footL: { x: -13, y: 46 } })],
  [1.75, pose({ lean: 5, handR: { x: 23, y: 24 }, handL: { x: -16, y: 22 } })],
  [2.7, pose({ handR: { x: 14, y: 24 } })],
  [5.9, pose({ handR: { x: 14, y: 24 } })],
  [6.35, pose({ hipDy: -1, lean: -4, handR: { x: 19, y: 13 }, handL: { x: -15, y: 18 } })],
  [6.8, pose({ handR: { x: 16, y: 20 } })],
  [7.05, pose({ hipDy: -7, handR: { x: 19, y: -18 }, handL: { x: -19, y: -18 }, footL: { x: -9, y: 41 }, footR: { x: 9, y: 41 }, mouth: 1.2 })],
  [7.55, pose({ hipDy: 0, handR: { x: 17, y: -4 }, handL: { x: -17, y: -4 }, mouth: 1.1 })],
  [7.95, pose({ hipDy: -5, handR: { x: 19, y: -18 }, handL: { x: -19, y: -18 }, footL: { x: -9, y: 41 }, footR: { x: 9, y: 41 }, mouth: 1.2 })],
  [8.5, pose({ handR: { x: 14, y: 24 } })],
  [12, pose({ handR: { x: 14, y: 24 } })],
];

const AARAV_POSES: [number, Pose][] = [
  [0, pose({ handR: { x: 13, y: 24 } })],
  [2.65, pose({ handR: { x: 13, y: 24 } })],
  [3.05, pose({ hipDy: -1, lean: -4, handR: { x: 18, y: 13 } })],
  [3.45, pose({ handR: { x: 15, y: 20 } })],
  [4.1, pose({ hipDy: 1, lean: -5, handR: { x: -2, y: 2 }, handL: { x: -17, y: 14 }, footL: { x: -11, y: 46 } })],
  [4.55, pose({ hipDy: -1, lean: 7, handR: { x: 26, y: 8 }, handL: { x: -18, y: 22 }, footR: { x: 13, y: 46 } })],
  [4.95, pose({ lean: 5, handR: { x: 23, y: 24 }, handL: { x: -16, y: 22 } })],
  [5.9, pose({ handR: { x: 13, y: 24 } })],
  [7.05, pose({ hipDy: -7, handR: { x: 19, y: -18 }, handL: { x: -19, y: -18 }, footL: { x: -9, y: 41 }, footR: { x: 9, y: 41 }, mouth: 1.2 })],
  [7.55, pose({ hipDy: 0, handR: { x: 17, y: -4 }, handL: { x: -17, y: -4 }, mouth: 1.1 })],
  [7.95, pose({ hipDy: -5, handR: { x: 19, y: -18 }, handL: { x: -19, y: -18 }, footL: { x: -9, y: 41 }, footR: { x: 9, y: 41 }, mouth: 1.2 })],
  [8.5, pose({ handR: { x: 13, y: 24 } })],
  [12, pose({ handR: { x: 13, y: 24 } })],
];

function TurnScene({ t }: { t: number }) {
  const hip = 118;
  const kidScale = 1.12;

  const ballX = kf(t, [
    [0, 100],
    [1.45, 100],
    [3.0, 230],
    [4.5, 230],
    [6.05, 100],
    [12, 100],
  ]);
  const hop = kf(t, [
    [0, 0],
    [1.6, 0],
    [2.25, 15],
    [2.9, 0],
    [4.55, 0],
    [5.25, 15],
    [5.95, 0],
    [12, 0],
  ]);
  const hold = kf(t, [
    [0, 1],
    [1.35, 1],
    [1.6, 0],
    [2.9, 0],
    [3.15, 1],
    [4.35, 1],
    [4.6, 0],
    [5.9, 0],
    [6.15, 1],
    [12, 1],
  ]);

  const ballY = lerp(160, 141, hold) - hop;
  const spin = (ballX - 100) * 6;
  const squashY = squash(t, 2.92) * squash(t, 5.97);

  const meera = poseAt(t, MEERA_POSES);
  const aarav = poseAt(t, AARAV_POSES);
  meera.headTurn = Math.max(-14, Math.min(14, (ballX - 82) / 16));
  aarav.headTurn = Math.max(-14, Math.min(14, -(ballX - 244) / 16));
  meera.eyes = blink(t);
  aarav.eyes = blink(t, 4.1);

  return (
    <>
      <Backdrop variant="room" />
      <Ground />
      <Kid x={82} y={hip} s={kidScale} p={meera} shirt="var(--green)" skin={SKIN_A} />
      <Kid x={244} y={hip} s={kidScale} flip p={aarav} shirt="var(--accent)" skin={SKIN_B} />
      <Ball x={ballX} y={ballY} spin={spin} r={10} sy={squashY} />
    </>
  );
}

/* -------------------------------------------------------------- 2. pattern */

const PATTERN_POSES: [number, Pose][] = [
  [0, pose({ handR: { x: 13, y: 24 }, mouth: 0.7 })],
  [4.9, pose({ handR: { x: 13, y: 24 }, mouth: 0.7 })],
  [5.4, pose({ lean: -3, handR: { x: 27, y: -6 }, headTurn: -8, mouth: 0.9 })],
  [7.4, pose({ lean: -3, handR: { x: 27, y: -6 }, headTurn: -8, mouth: 0.9 })],
  [8.1, pose({ handR: { x: 15, y: 18 }, mouth: 1.2 })],
  [12, pose({ handR: { x: 13, y: 24 }, mouth: 0.8 })],
];

function PatternScene({ t }: { t: number }) {
  const y = 92;
  const xs = [44, 88, 132, 176];
  const slot = 220;
  const draw = kf(t, [
    [0.2, 0],
    [1.0, 1],
  ]);
  const answerDrop = seg(t, 7.5, 8.3);
  const pulse = t > 4.9 && t < 7.6 ? 1 + 0.07 * Math.sin((t - 4.9) * 5.4) : 1;
  const wave = (i: number) => {
    if (t < 9.2) return 0;
    const p = t - 9.2 - i * 0.16;
    if (p < 0) return 0;
    return -Math.abs(Math.sin(p * 4.2)) * 7;
  };

  const beads = [
    { x: xs[0], c: 'var(--accent)', t0: 0.45 },
    { x: xs[1], c: '#3f6f9c', t0: 1.25 },
    { x: xs[2], c: 'var(--accent)', t0: 2.05 },
    { x: xs[3], c: '#3f6f9c', t0: 2.85 },
  ];

  const kid = poseAt(t, PATTERN_POSES);
  kid.eyes = blink(t, 3.2);

  return (
    <>
      <Backdrop variant="table" />
      <g opacity={0.5} style={{ stroke: 'currentColor' }}>
        <line x1={26} y1={y} x2={26 + 216 * draw} y2={y} strokeWidth={2.5} strokeLinecap="round" />
      </g>
      {beads.map((b, i) => {
        const k = clamp01(seg(t, b.t0, b.t0 + 0.45));
        const s = easeOutBack(k);
        return (
          <g key={i} transform={`translate(${b.x} ${y + wave(i)}) scale(${Math.max(0.001, s)})`}>
            <circle r={15} style={{ fill: b.c }} />
            <circle cx={-5} cy={-5} r={3.4} fill="#fff" opacity={0.35} />
          </g>
        );
      })}
      <g transform={`translate(${slot} ${y}) scale(${pulse})`} opacity={t > 4.9 ? 1 : 0}>
        <circle r={15} fill="none" strokeDasharray="4 5" strokeWidth={2} style={{ stroke: 'currentColor' }} opacity={0.55} />
      </g>
      {answerDrop > 0 ? (
        <g transform={`translate(${slot} ${lerp(28, y, easeOutBack(clamp01(answerDrop)))}) scale(${0.6 + 0.4 * clamp01(answerDrop)})`}>
          <circle r={15} style={{ fill: 'var(--accent)' }} />
          <circle cx={-5} cy={-5} r={3.4} fill="#fff" opacity={0.35} />
        </g>
      ) : null}
      <Kid x={286} y={148} s={0.82} flip p={kid} shirt="var(--green)" skin={SKIN_B} />
    </>
  );
}

/* ------------------------------------------------------------- 3. sequence */

type CardId = 'wash' | 'eat' | 'wipe';
const CARD_X = [24, 117, 210];
const CARD_W = 86;
const CARD_Y = 40;

function CardIcon({ id, t, live }: { id: CardId; t: number; live: number }) {
  const cx = CARD_W / 2;
  const cy = 52;
  if (id === 'wash') {
    const drop = ((t * 34) % 26) + 6;
    return (
      <g>
        <rect x={cx - 20} y={cy - 26} width={40} height={9} rx={4} style={{ fill: 'var(--ink-2)' }} opacity={0.8} />
        <rect x={cx - 4} y={cy - 20} width={8} height={10} rx={3} style={{ fill: 'var(--ink-2)' }} opacity={0.8} />
        <g opacity={live}>
          <line x1={cx} y1={cy - 10} x2={cx} y2={cy - 10 + drop} strokeWidth={3} strokeLinecap="round" style={{ stroke: '#4a90c2' }} />
        </g>
        <path
          d={`M ${cx - 18} ${cy + 12} q 6 -8 12 0 q 6 -8 12 0 q 6 -8 12 0`}
          fill="none"
          strokeWidth={3}
          strokeLinecap="round"
          style={{ stroke: SKIN_A }}
        />
      </g>
    );
  }
  if (id === 'eat') {
    const scoop = Math.sin(t * 6) * 10 * live;
    return (
      <g>
        <ellipse cx={cx} cy={cy + 10} rx={24} ry={9} style={{ fill: 'var(--paper-2)' }} stroke="currentColor" strokeWidth={1.6} opacity={0.9} />
        <ellipse cx={cx} cy={cy + 8} rx={15} ry={5} style={{ fill: 'var(--amber)' }} opacity={0.5} />
        <g transform={`translate(${cx + 20} ${cy - 16}) rotate(${scoop})`}>
          <line x1={0} y1={0} x2={0} y2={22} strokeWidth={3} strokeLinecap="round" style={{ stroke: 'var(--ink-2)' }} />
          <ellipse cx={0} cy={-3} rx={5} ry={6} style={{ fill: 'var(--ink-2)' }} />
        </g>
      </g>
    );
  }
  const wipe = Math.sin(t * 7) * 7 * live;
  return (
    <g>
      <rect x={cx - 22} y={cy - 2} width={44} height={26} rx={7} style={{ fill: '#4a90c2' }} opacity={0.85} />
      <g transform={`translate(${wipe} 0)`} opacity={live}>
        <line x1={cx - 16} y1={cy + 30} x2={cx + 16} y2={cy + 30} strokeWidth={3} strokeLinecap="round" style={{ stroke: 'currentColor' }} opacity={0.4} />
      </g>
    </g>
  );
}

function SequenceScene({ t }: { t: number }) {
  const swap = kf(t, [
    [2.6, 0],
    [4.2, 1],
  ]);
  const fade = (i: number) => clamp01(seg(t, i * 0.18, i * 0.18 + 0.5));
  const shake = t > 1.5 && t < 2.5 ? Math.sin((t - 1.5) * 34) * 3.2 : 0;
  const wrong = kf(t, [
    [1.5, 0],
    [1.75, 1],
    [2.3, 1],
    [2.55, 0],
  ]);
  const liveAt = (start: number) => (t > start && t < start + 1.0 ? 1 : 0);
  const glow = (start: number) => {
    const a = clamp01(seg(t, start - 0.15, start + 0.1)) * (1 - clamp01(seg(t, start + 0.75, start + 1.0)));
    return a;
  };
  const tick = kf(t, [
    [8.3, 0],
    [9.2, 1],
  ]);

  const cards: { id: CardId; from: number; to: number; start: number }[] = [
    { id: 'eat', from: 0, to: 1, start: 4.6 },
    { id: 'wash', from: 1, to: 0, start: 4.3 },
    { id: 'wipe', from: 2, to: 2, start: 5.6 },
  ];

  return (
    <>
      <Backdrop variant="table" />
      {cards.map((c, i) => {
        const x = lerp(CARD_X[c.from], CARD_X[c.to], swap) + (c.id === 'eat' ? shake : 0);
        const o = fade(i);
        const g = glow(c.start);
        return (
          <g key={c.id} transform={`translate(${x} ${CARD_Y})`} opacity={o}>
            <rect
              width={CARD_W}
              height={100}
              rx={12}
              style={{ fill: g > 0 ? 'var(--green-soft)' : 'var(--card)' }}
              stroke={g > 0 ? 'var(--green)' : 'var(--line)'}
              strokeWidth={g > 0 ? 2 : 1.4}
            />
            <CardIcon id={c.id} t={t} live={liveAt(c.start)} />
            <circle cx={14} cy={14} r={9.5} style={{ fill: g > 0 ? 'var(--green)' : 'var(--line)' }} opacity={t > c.start - 0.3 ? 1 : 0} />
            <text x={14} y={18} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff" opacity={t > c.start - 0.3 ? 1 : 0}>
              {c.to + 1}
            </text>
          </g>
        );
      })}
      <g transform={`translate(${CARD_X[0] + CARD_W / 2} ${CARD_Y + 50}) scale(${wrong})`} opacity={wrong}>
        <circle r={16} fill="none" strokeWidth={3} style={{ stroke: 'var(--accent)' }} />
        <line x1={-6} y1={-6} x2={6} y2={6} strokeWidth={3} strokeLinecap="round" style={{ stroke: 'var(--accent)' }} />
        <line x1={6} y1={-6} x2={-6} y2={6} strokeWidth={3} strokeLinecap="round" style={{ stroke: 'var(--accent)' }} />
      </g>
      <g transform="translate(160 162)" opacity={tick > 0 ? 1 : 0}>
        <circle r={12} fill="none" strokeWidth={2} style={{ stroke: 'var(--green)' }} opacity={tick} />
        <path
          d="M -5 0 L -1 4.5 L 6 -4"
          fill="none"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ stroke: 'var(--green)' }}
          strokeDasharray={20}
          strokeDashoffset={20 * (1 - tick)}
        />
      </g>
    </>
  );
}

/* ----------------------------------------------------------------- 4. loop */

const A = { x: 84, y: 58 };
const B = { x: 236, y: 58 };
const C = { x: 236, y: 146 };
const D = { x: 84, y: 146 };
const SIDES = [A, B, C, D, A];
const LENS = [Math.hypot(B.x - A.x, B.y - A.y), Math.hypot(C.x - B.x, C.y - B.y), Math.hypot(D.x - C.x, D.y - C.y), Math.hypot(A.x - D.x, A.y - D.y)];
const CUM = [0, LENS[0], LENS[0] + LENS[1], LENS[0] + LENS[1] + LENS[2], LENS[0] + LENS[1] + LENS[2] + LENS[3]];

function Robot({ x, y, heading, phase, hop = 0 }: { x: number; y: number; heading: number; phase: number; hop?: number }) {
  const swing = Math.sin(phase) * 26;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${heading})`}>
      <ellipse cy={22} rx={15} ry={3} fill="#000" opacity={0.12} />
      <line x1={-6} y1={10} x2={-6 + swing * 0.35} y2={22} strokeWidth={4.5} strokeLinecap="round" style={{ stroke: 'var(--ink-2)' }} />
      <line x1={6} y1={10} x2={6 - swing * 0.35} y2={22} strokeWidth={4.5} strokeLinecap="round" style={{ stroke: 'var(--ink-2)' }} />
      <rect x={-13} y={-8} width={26} height={20} rx={7} style={{ fill: 'var(--green)' }} />
      <line x1={0} y1={-8} x2={0} y2={-16} strokeWidth={2} style={{ stroke: 'var(--ink-2)' }} />
      <circle cy={-18} r={2.4} style={{ fill: 'var(--accent)' }} />
      <circle cy={-22} r={9} style={{ fill: 'var(--green)' }} />
      <circle cx={-3.4} cy={-23} r={1.7} fill="#fff" />
      <circle cx={3.4} cy={-23} r={1.7} fill="#fff" />
      <g transform={`rotate(${swing * 0.6} -11 -4)`}>
        <line x1={-11} y1={-4} x2={-11} y2={6} strokeWidth={4} strokeLinecap="round" style={{ stroke: 'var(--ink-2)' }} />
      </g>
      <g transform={`rotate(${-swing * 0.6} 11 -4)`}>
        <line x1={11} y1={-4} x2={11} y2={6} strokeWidth={4} strokeLinecap="round" style={{ stroke: 'var(--ink-2)' }} />
      </g>
    </g>
  );
}

function LoopScene({ t }: { t: number }) {
  const start = 0.5;
  const walk = 1.55;
  const turn = 0.35;
  const cycle = walk + turn;

  let s = 0;
  let heading = 0;
  if (t > start) {
    const idx = Math.floor((t - start) / cycle);
    const local = t - start - idx * cycle;
    if (idx > 3) {
      s = CUM[4];
      heading = 0;
    } else if (local < walk) {
      s = CUM[idx] + (local / walk) * LENS[idx];
      heading = idx * 90;
    } else {
      s = CUM[idx + 1];
      heading = idx * 90 + 90 * easeInOut((local - walk) / turn);
    }
  }

  let px = A.x;
  let py = A.y;
  for (let i = 0; i < 4; i++) {
    if (s <= CUM[i + 1]) {
      const k = (s - CUM[i]) / Math.max(0.001, LENS[i]);
      px = lerp(SIDES[i].x, SIDES[i + 1].x, k);
      py = lerp(SIDES[i].y, SIDES[i + 1].y, k);
      break;
    }
    px = SIDES[i + 1].x;
    py = SIDES[i + 1].y;
  }

  const phase = s * 0.09;
  const hop = t > 9.6 ? Math.max(0, Math.sin((t - 9.6) * 6.2)) * 7 : 0;
  const arrow = kf(t, [
    [8.5, 0],
    [9.6, 1],
  ]);
  const times = kf(t, [
    [9.7, 0],
    [10.3, 1],
  ]);
  const perimeter = CUM[4];

  return (
    <>
      <path
        d={`M ${A.x} ${A.y} H ${B.x} V ${C.y} H ${D.x} V ${A.y}`}
        fill="none"
        strokeWidth={2}
        strokeDasharray="5 6"
        style={{ stroke: 'currentColor' }}
        opacity={0.28}
      />
      <path
        d={`M ${A.x} ${A.y} H ${B.x} V ${C.y} H ${D.x} V ${A.y}`}
        fill="none"
        strokeWidth={4}
        strokeLinecap="round"
        style={{ stroke: 'var(--accent)' }}
        strokeDasharray={perimeter}
        strokeDashoffset={perimeter - s}
        opacity={0.85}
      />
      {arrow > 0 ? (
        <g opacity={arrow}>
          <path
            d={`M ${A.x - 22} ${A.y - 16} H ${B.x + 22} V ${C.y + 16} H ${D.x - 22} V ${A.y - 16}`}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            style={{ stroke: 'var(--green)' }}
            strokeDasharray={620}
            strokeDashoffset={620 * (1 - arrow)}
          />
          <path d={`M ${A.x - 32} ${A.y - 16} L ${A.x - 20} ${A.y - 22} L ${A.x - 20} ${A.y - 10} Z`} style={{ fill: 'var(--green)' }} opacity={arrow} />
        </g>
      ) : null}
      {times > 0 ? (
        <g transform={`translate(${B.x + 34} ${A.y - 20}) scale(${0.7 + 0.3 * times})`} opacity={times}>
          <rect x={-18} y={-13} width={36} height={26} rx={13} style={{ fill: 'var(--green)' }} />
          <text x={0} y={5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">
            x4
          </text>
        </g>
      ) : null}
      <Robot x={px} y={py} heading={heading} phase={phase} hop={hop} />
    </>
  );
}

/* ------------------------------------------------------------------- export */

export function LessonScene({ scene, t }: { scene: 'turn' | 'pattern' | 'sequence' | 'loop'; t: number }) {
  return (
    <svg viewBox="0 0 320 200" role="presentation" className="lesson-svg">
      {scene === 'turn' ? <TurnScene t={t} /> : null}
      {scene === 'pattern' ? <PatternScene t={t} /> : null}
      {scene === 'sequence' ? <SequenceScene t={t} /> : null}
      {scene === 'loop' ? <LoopScene t={t} /> : null}
    </svg>
  );
}
