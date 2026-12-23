import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portraitBus, type PortraitTarget } from '../lib/portraitBus';

const MIN_MS = 1300; // keep the intro on screen at least this long
const MAX_MS = 3500; // never block the page longer than this
const MORPH_MS = 1100; // how long the dots take to fly into the hero photo

const MESSAGES = ['Booting the portfolio', 'Compiling pixels', 'Loading projects', 'Waking up the robot'];

type Dot = {
  x: number; y: number; z: number; // place in the robot, relative to its centre
  r: number;
  cr: number; cg: number; cb: number;
  rand: number;
  sx: number; sy: number; sr: number; // where it was last drawn on screen
};

type Flight = {
  src: Dot;
  tx: number; ty: number; tr: number;
  tc: [number, number, number]; ta: number;
  d: number; // start delay, 0..1
  dx: number; dy: number; // sideways swing direction
};

/** Draws the robot on a hidden canvas; its pixels decide where the dots go. */
function drawRobot(ctx: CanvasRenderingContext2D, size: number) {
  const s = size / 100;
  const rr = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x * s, y * s, w * s, h * s, r * s);
    else ctx.rect(x * s, y * s, w * s, h * s);
    ctx.fill();
  };
  const circle = (x: number, y: number, r: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x * s, y * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  };

  // shoulders and body
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(10 * s, 100 * s);
  ctx.lineTo(15 * s, 66 * s);
  ctx.quadraticCurveTo(17 * s, 56 * s, 30 * s, 55 * s);
  ctx.lineTo(70 * s, 55 * s);
  ctx.quadraticCurveTo(83 * s, 56 * s, 85 * s, 66 * s);
  ctx.lineTo(90 * s, 100 * s);
  ctx.closePath();
  ctx.fill();
  // chest screen
  rr(38, 65, 24, 15, 3, '#14b8a6');
  rr(41.5, 69, 15, 2.2, 1, '#ccfbf1');
  rr(41.5, 74, 10, 2.2, 1, '#ccfbf1');
  circle(44, 88, 2.3, '#f472b6');
  circle(56, 88, 2.3, '#fbbf24');
  // neck
  rr(45, 46, 10, 10, 1, '#64748b');
  // antenna
  rr(49, 7, 2, 8, 1, '#94a3b8');
  circle(50, 6.5, 3.2, '#fbbf24');
  // ears
  rr(25.5, 23, 5, 14, 2, '#2dd4bf');
  rr(69.5, 23, 5, 14, 2, '#2dd4bf');
  // head
  rr(29, 13, 42, 35, 9, '#e2e8f0');
  // visor
  rr(34, 21, 32, 15, 6, '#0f3b3a');
  // eyes with a little shine
  circle(43, 28.5, 4, '#5eead4');
  circle(57, 28.5, 4, '#5eead4');
  circle(43.5, 27.8, 1.5, '#f0fdfa');
  circle(57.5, 27.8, 1.5, '#f0fdfa');
  // grille
  for (let k = 0; k < 4; k++) rr(42 + k * 4.5, 40, 2.5, 3.5, 0.8, '#94a3b8');
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Loading screen: dots gather into a robot while the page loads, then the
 * background fades and the dots fly into the hero photo, which takes over.
 * Shown once per browser session.
 */
function Preloader() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('intro-seen');
    } catch {
      return true;
    }
  });
  const [percent, setPercent] = useState(0);
  const [handingOff, setHandingOff] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const finishRef = useRef<(() => void) | null>(null);

  portraitBus.introActive = show;

  // Progress: time-based, but it waits for the page to finish loading.
  useEffect(() => {
    if (!show) return;
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    let loaded = document.readyState === 'complete';
    const onLoad = () => (loaded = true);
    window.addEventListener('load', onLoad);
    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      const timePart = Math.min(1, t / MIN_MS);
      const target = loaded || t > MAX_MS ? timePart : Math.min(timePart, 0.9);
      progressRef.current += (target - progressRef.current) * 0.1;
      setPercent(Math.round(progressRef.current * 100));
      if (progressRef.current > 0.995) {
        setPercent(100);
        finishRef.current?.();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = '';
    };
  }, [show]);

  // The dots: gather into the robot, then fly into the hero photo.
  useEffect(() => {
    if (!show) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const small = W < 640;
    const size = Math.round(Math.min(W * (small ? 0.78 : 0.5), H * 0.6, 460));
    const step = size > 320 ? 4 : 3;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d', { willReadFrequently: true });
    if (!octx) return;
    drawRobot(octx, size);
    const data = octx.getImageData(0, 0, size, size).data;
    const cx = W / 2;
    const cy = H / 2 - H * (small ? 0.08 : 0.04);
    const depth = size * 0.26;

    // Sample the robot drawing on a jittered grid, and give every dot some
    // depth (rounder in the middle) so the robot can turn like a 3D object.
    const dots: Dot[] = [];
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const jx = Math.min(size - 1, Math.max(0, Math.round(x + (Math.random() - 0.5) * step * 0.7)));
        const jy = Math.min(size - 1, Math.max(0, Math.round(y + (Math.random() - 0.5) * step * 0.7)));
        const i = (jy * size + jx) * 4;
        if (data[i + 3] < 140) continue;
        const px = jx - size / 2;
        const py = jy - size / 2;
        const ex = px / (size * 0.42);
        const ey = (py + size * 0.05) / (size * 0.55);
        const rand = Math.random();
        dots.push({
          x: px,
          y: py,
          z: Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)) * depth,
          r: step * 0.38 * (0.75 + rand * 0.5),
          cr: data[i], cg: data[i + 1], cb: data[i + 2],
          rand,
          sx: cx + px, sy: cy + py, sr: 0,
        });
      }
    }

    let raf = 0;
    let phase: 'robot' | 'morph' | 'out' = 'robot';
    let phaseStart = 0;
    let flights: Flight[] = [];
    let leftovers: Dot[] = [];
    let shown = 0.04; // smoothed loading progress
    const focal = size * 2.4;
    const t0 = performance.now();

    const project = (d: Dot, yaw: number, time: number) => {
      const z = d.z + Math.sin(time * 1.6 + d.rand * 6.283) * size * 0.006; // breathing
      const c = Math.cos(yaw);
      const sn = Math.sin(yaw);
      const x = c * d.x + sn * z;
      const zz = -sn * d.x + c * z;
      const k = focal / (focal - zz);
      d.sx = cx + x * k;
      d.sy = cy + d.y * k;
      d.sr = d.r * k;
    };

    const dot = (x: number, y: number, r: number, cr: number, cg: number, cb: number, a: number) => {
      if (a <= 0.01 || r <= 0.1) return;
      ctx.globalAlpha = Math.min(1, a);
      ctx.fillStyle = `rgb(${cr | 0},${cg | 0},${cb | 0})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRobotDots = (now: number) => {
      const time = (now - t0) / 1000;
      shown += (Math.max(progressRef.current, 0.04) - shown) * 0.12;
      const yaw = Math.sin(time * 0.8) * 0.35;
      // a soft scan line sweeps down the robot while it loads
      const scanY = -size * 0.55 + ((time * 0.32) % 1) * size * 1.1;
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        project(d, yaw, time);
        // each dot switches on at its own moment as loading goes up
        const appear = Math.min(1, Math.max(0, (shown * 1.06 - d.rand + 0.06) / 0.06));
        if (appear <= 0) continue;
        const band = Math.max(0, 1 - Math.abs(d.y - scanY) / (size * 0.05));
        // the body fades out toward the bottom instead of ending in a hard line
        const fade = Math.min(1, Math.max(0, (size * 0.5 - d.y) / (size * 0.18)));
        dot(
          d.sx, d.sy, d.sr * (0.6 + 0.4 * appear),
          d.cr + (45 - d.cr) * band * 0.6, d.cg + (212 - d.cg) * band * 0.6, d.cb + (191 - d.cb) * band * 0.6,
          appear * fade,
        );
      }
    };

    const drawMorph = (now: number) => {
      const t = Math.min(1, (now - phaseStart) / MORPH_MS);
      ctx.clearRect(0, 0, W, H);
      for (const f of flights) {
        const local = Math.min(1, Math.max(0, (t - f.d * 0.35) / 0.65));
        const e = ease(local);
        const swing = Math.sin(Math.PI * e) * Math.min(W, H) * 0.07;
        const x = f.src.sx + (f.tx - f.src.sx) * e + f.dx * swing;
        const y = f.src.sy + (f.ty - f.src.sy) * e + f.dy * swing;
        const m = Math.min(1, Math.max(0, (e - 0.15) / 0.7));
        dot(
          x, y, f.src.sr + (f.tr - f.src.sr) * e,
          f.src.cr + (f.tc[0] - f.src.cr) * m, f.src.cg + (f.tc[1] - f.src.cg) * m, f.src.cb + (f.tc[2] - f.src.cb) * m,
          1 + (f.ta - 1) * e,
        );
      }
      // robot dots that have no place in the photo just fade away
      for (const d of leftovers) dot(d.sx, d.sy, d.sr, d.cr, d.cg, d.cb, 1 - t * 2);
      return t >= 1;
    };

    const drawOut = (now: number) => {
      const t = Math.min(1, (now - phaseStart) / 600);
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        dot(cx + (d.sx - cx) * (1 + t * 0.6), cy + (d.sy - cy) * (1 + t * 0.6), d.sr, d.cr, d.cg, d.cb, 1 - t);
      }
      return t >= 1;
    };

    const done = () => {
      portraitBus.reveal?.();
      setShow(false);
      try {
        sessionStorage.setItem('intro-seen', '1');
      } catch {
        /* private mode */
      }
    };

    finishRef.current = () => {
      setHandingOff(true);
      const targets: PortraitTarget[] | null = portraitBus.getTargets?.() ?? null;
      phaseStart = performance.now();
      if (targets && targets.length && dots.length) {
        phase = 'morph';
        // Robot and photo dots are both in reading order, so pairing them by
        // position makes the robot pour into the photo top to bottom.
        const used = new Uint8Array(dots.length);
        flights = targets.map((tg, j) => {
          const k = Math.min(dots.length - 1, Math.floor((j / targets.length) * dots.length));
          used[k] = 1;
          const m = tg.color.match(/\d+/g)?.map(Number) ?? [255, 255, 255];
          const ang = Math.random() * Math.PI * 2;
          return {
            src: dots[k],
            tx: tg.x, ty: tg.y, tr: tg.r,
            tc: [m[0], m[1], m[2]] as [number, number, number], ta: tg.alpha,
            d: Math.random(),
            dx: Math.cos(ang), dy: Math.sin(ang),
          };
        });
        leftovers = dots.filter((_, k) => !used[k]);
      } else {
        phase = 'out';
      }
    };

    const loop = (now: number) => {
      if (phase === 'robot') drawRobotDots(now);
      else if (phase === 'morph') {
        if (drawMorph(now)) return done();
      } else if (drawOut(now)) return done();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      finishRef.current = null;
    };
  }, [show]);

  const message = MESSAGES[Math.min(MESSAGES.length - 1, Math.floor((percent / 100) * MESSAGES.length))];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] pointer-events-none"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-live="polite"
          aria-label="Loading"
        >
          {/* background and labels fade away while the dots fly to the photo */}
          <motion.div
            className="absolute inset-0 bg-ink-950 text-white pointer-events-auto"
            initial={false}
            animate={{ opacity: handingOff ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-96 h-96 rounded-full bg-primary-500/15 blur-3xl" />
            </div>

            <div className="absolute left-5 sm:left-10 bottom-28 sm:bottom-12">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center font-display font-bold text-sm">
                  MU
                </span>
                <span className="text-sm sm:text-base font-medium text-neutral-200">{message}</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 mt-2">Setting things up for you…</p>
            </div>

            <div className="absolute right-5 sm:right-10 bottom-4 sm:bottom-6 font-display font-bold leading-none tabular-nums text-6xl sm:text-[9rem]">
              {percent}
              <span className="text-3xl sm:text-6xl text-primary-400">%</span>
            </div>

            <div className="absolute left-0 bottom-0 h-1 bg-primary-500" style={{ width: `${percent}%` }} />
          </motion.div>

          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
