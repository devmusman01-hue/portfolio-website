import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Sparkles } from 'lucide-react';
import { portraitBus, portraitMaskAlpha } from '../lib/portraitBus';

type Dot = {
  bx: number; by: number; z: number; // home position relative to the centre, and depth
  ox: number; oy: number; oz: number; // current push from the cursor
  r: number;
  cr: number; cg: number; cb: number;
  color: string;
  rand: number;
  sx: number; sy: number; sr: number; // where it is drawn
};

const GAP = 6; // distance between dots, in CSS pixels
const MAX_YAW = 0.5; // how far the portrait turns toward the cursor (radians)
const MAX_PITCH = 0.28;

/**
 * Draws the profile photo as a 3D field of coloured dots. The portrait turns
 * to follow the cursor anywhere in the hero, and the dots under the cursor
 * part and light up.
 * The button underneath pulls the dots aside like a curtain to show the
 * real photo. Falls back to the plain photo if the image can't be read.
 */
function DotPortrait({ src, alt, revealed }: { src: string; alt: string; revealed: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // While the loading screen is up, its dots will fly in and land here,
    // so start hidden instead of doing our own entrance.
    const handOff = portraitBus.introActive;
    if (handOff) canvas.style.opacity = '0';
    let dots: Dot[] = [];
    let raf = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    // pointer in canvas pixels, and whether it is over the canvas / in the hero
    const mouse = { x: 0, y: 0, over: false, near: false };
    const view = { yaw: 0, pitch: 0, tyaw: 0, tpitch: 0 };
    let entrance = handOff || reduced ? 1 : 0;

    const frame = (now: number) => {
      const time = now / 1000;
      // ease the turn toward the target so it feels weighty
      view.yaw += (view.tyaw - view.yaw) * 0.07;
      view.pitch += (view.tpitch - view.pitch) * 0.07;
      entrance = Math.min(1, entrance + 0.02);
      const ent = 1 - Math.pow(1 - entrance, 3);

      const cx = width / 2;
      const cy = height / 2;
      const focal = width * 2.2;
      const cyw = Math.cos(view.yaw);
      const syw = Math.sin(view.yaw);
      const cp = Math.cos(view.pitch);
      const sp = Math.sin(view.pitch);
      const R = width * 0.17; // radius around the cursor where dots part

      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        // push away from the cursor, and toward the viewer, near it
        let tx = 0;
        let ty = 0;
        let tz = 0;
        if (mouse.over) {
          const dx = d.sx - mouse.x;
          const dy = d.sy - mouse.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < R) {
            const k = (1 - dist / R) ** 2;
            tx = (dx / dist) * k * width * 0.06;
            ty = (dy / dist) * k * width * 0.06;
            tz = k * width * 0.12;
          }
        }
        d.ox += (tx - d.ox) * 0.18;
        d.oy += (ty - d.oy) * 0.18;
        d.oz += (tz - d.oz) * 0.18;

        const x0 = d.bx + d.ox;
        const y0 = d.by + d.oy;
        const z0 = (d.z + d.oz) * ent + Math.sin(time * 1.6 + d.rand * 6.283) * width * 0.004;
        // turn: yaw around the vertical axis, then pitch around the horizontal
        const x1 = cyw * x0 + syw * z0;
        const z1 = -syw * x0 + cyw * z0;
        const y2 = cp * y0 - sp * z1;
        const z2 = sp * y0 + cp * z1;
        const k = focal / (focal - z2);
        // on first paint (no loading screen) the dots fly in from depth
        const spread = 1 + (1 - ent) * (d.rand - 0.5) * 1.4;
        d.sx = cx + x1 * k * spread;
        d.sy = cy + y2 * k * spread;
        d.sr = d.r * k;

        const glow = d.oz / (width * 0.12); // 0..1, how close to the cursor
        if (glow > 0.03) {
          const g = glow * 0.55;
          ctx.fillStyle = `rgb(${(d.cr + (255 - d.cr) * g) | 0},${(d.cg + (255 - d.cg) * g) | 0},${(d.cb + (255 - d.cb) * g) | 0})`;
        } else {
          ctx.fillStyle = d.color;
        }
        ctx.globalAlpha = ent;
        ctx.beginPath();
        ctx.arc(d.sx, d.sy, d.sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced && visible) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    const start = () => {
      if (!raf && dots.length) raf = requestAnimationFrame(frame);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample the photo at one pixel per dot, cropped like object-cover.
      const cols = Math.floor(width / GAP);
      const rows = Math.floor(height / GAP);
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d', { willReadFrequently: true });
      if (!octx) return;
      const scale = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      octx.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);

      let data: Uint8ClampedArray;
      try {
        data = octx.getImageData(0, 0, cols, rows).data;
      } catch {
        setFailed(true); // image host doesn't allow reading pixels
        return;
      }

      // Guess the photo's backdrop from its top corners and leave it out,
      // so only the person is drawn in dots.
      const corner = (cx: number, cy: number) => {
        const i = (cy * cols + cx) * 4;
        return [data[i], data[i + 1], data[i + 2]];
      };
      const samples = [corner(0, 0), corner(cols - 1, 0), corner(1, 1), corner(cols - 2, 1)];
      const bg = [0, 1, 2].map((k) => samples.reduce((sum, c) => sum + c[k], 0) / samples.length);

      const ox = (width - (cols - 1) * GAP) / 2;
      const oy = (height - (rows - 1) * GAP) / 2;
      const fresh: Dot[] = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const diff = Math.abs(r - bg[0]) + Math.abs(g - bg[1]) + Math.abs(b - bg[2]);
          if (diff < 60) continue;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const bx = ox + x * GAP - width / 2;
          const by = oy + y * GAP - height / 2;
          // depth: a rounded head shape, nudged forward where the photo is brighter
          const ex = bx / (width * 0.34);
          const ey = (by + height * 0.1) / (height * 0.45);
          const z = Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)) * width * 0.2 + (lum - 0.5) * width * 0.05;
          const rand = Math.random();
          fresh.push({
            bx, by, z, ox: 0, oy: 0, oz: 0,
            r: (1 + lum * GAP * 0.3) * (0.85 + rand * 0.3),
            cr: r, cg: g, cb: b,
            color: `rgb(${r},${g},${b})`,
            rand,
            sx: bx + width / 2, sy: by + height / 2, sr: 0,
          });
        }
      }
      dots = fresh;
      portraitBus.getTargets = () => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return null;
        // where each dot sits when the portrait faces straight ahead
        const focal = width * 2.2;
        return dots.map((d) => {
          const k = focal / (focal - d.z);
          const x = width / 2 + d.bx * k;
          const y = height / 2 + d.by * k;
          return {
            x: rect.left + x,
            y: rect.top + y,
            r: d.r * k,
            color: d.color,
            alpha: portraitMaskAlpha(x, y, width, height),
          };
        });
      };
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (reduced) frame(performance.now());
      else start();
    };

    img.onload = build;
    img.onerror = () => setFailed(true);
    img.src = src;

    // Follow the cursor anywhere in the hero, not just over the photo.
    const zone = (wrap.closest('section') as HTMLElement | null) ?? wrap;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const z = zone.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.over = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= rect.width && mouse.y <= rect.height;
      mouse.near = e.clientY >= z.top && e.clientY <= z.bottom;
      if (mouse.near && e.pointerType === 'mouse') {
        const nx = Math.max(-1.4, Math.min(1.4, (mouse.x - rect.width / 2) / (rect.width / 2)));
        const ny = Math.max(-1.4, Math.min(1.4, (mouse.y - rect.height / 2) / (rect.height / 2)));
        view.tyaw = (nx / 1.4) * MAX_YAW;
        view.tpitch = (-ny / 1.4) * MAX_PITCH;
      } else {
        view.tyaw = 0;
        view.tpitch = 0;
      }
      start();
    };
    const onLeaveWindow = () => {
      mouse.over = false;
      view.tyaw = 0;
      view.tpitch = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);

    // Pause the animation when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);

    portraitBus.reveal = () => {
      canvas.style.transition = 'opacity 0.25s';
      canvas.style.opacity = '1';
    };
    if (!portraitBus.introActive) canvas.style.opacity = '1';

    const ro = new ResizeObserver(() => build());
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      portraitBus.getTargets = null;
      portraitBus.reveal = null;
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
        {/* The real photo sits underneath; the dot canvas slides away to show it. */}
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            revealed || failed ? 'opacity-100' : 'opacity-0'
          }`}
        />
      {!failed && (
        <motion.canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full cursor-crosshair"
            initial={false}
            animate={{ clipPath: revealed ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
        )}
    </div>
  );
}

export function RevealButton({ revealed, onToggle }: { revealed: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="group inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur px-4 py-2.5 text-sm font-medium text-white transition-colors"
    >
      <span className="relative flex w-2 h-2">
        <span className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-60" />
        <span className="relative w-2 h-2 rounded-full bg-primary-400" />
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={revealed ? 'dots' : 'photo'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="inline-flex items-center gap-1.5"
        >
          {revealed ? <Sparkles size={15} /> : <Eye size={15} />}
          {revealed ? 'Back to the dots' : 'Reveal the real me'}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default DotPortrait;
