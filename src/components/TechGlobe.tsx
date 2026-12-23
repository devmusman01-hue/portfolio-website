import { useEffect, useRef, useState } from 'react';
import { TECH_ICONS } from '../lib/techIcons';

type Point = { x: number; y: number; z: number };

// Spread the logos evenly over a sphere (Fibonacci lattice).
function spherePoints(n: number): Point[] {
  const pts: Point[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
  }
  return pts;
}

// Very dark brand colours (Next.js, GitHub, Express...) are drawn in white
// on a dark badge so they stay visible.
function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 50;
}

/**
 * A slowly spinning globe of technology logos.
 * Drag to spin it, hover a logo to see its name, tap one to flip it.
 * It also turns a little as the page scrolls.
 */
function TechGlobe() {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const hoveredRef = useRef<number | null>(null);
  const dragDistance = useRef(0);
  hoveredRef.current = hovered;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const pts = spherePoints(TECH_ICONS.length);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rotX = -0.25;
    let rotY = 0;
    let velX = 0;
    let velY = reduced ? 0 : 0.004;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastScroll = window.scrollY;
    let raf = 0;
    let visible = true;

    const render = () => {
      const size = stage.clientWidth;
      const radius = size * 0.36;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      pts.forEach((p, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        // rotate around Y, then X
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const scale = 0.55 + depth * 0.6;
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${scale})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = String(0.35 + depth * 0.65);
        el.style.filter = depth < 0.35 ? 'blur(1px)' : 'none';
      });
    };

    const tick = () => {
      if (visible) {
        if (!dragging) {
          const paused = hoveredRef.current !== null;
          const target = reduced || paused ? 0 : 0.004;
          velY += (target - velY) * 0.03;
          velX *= 0.95;
        }
        rotY += velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        render();
      }
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dragDistance.current = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      dragDistance.current += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
      velY = (e.clientX - lastX) * 0.005;
      velX = -(e.clientY - lastY) * 0.003;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!reduced) rotY += dy * 0.0015;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(stage);

    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    render();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const toggleFlip = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <div
        ref={stageRef}
        className="relative aspect-square w-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
      >
        {/* soft glow behind the globe */}
        <div className="absolute inset-[18%] rounded-full bg-primary-500/15 blur-3xl pointer-events-none" />

        {TECH_ICONS.map((icon, i) => {
          const dark = isDark(icon.hex);
          const isFlipped = flipped.has(i);
          return (
            <div
              key={icon.name}
              ref={(el) => (itemRefs.current[i] = el)}
              className="absolute left-1/2 top-1/2 will-change-transform"
            >
              <button
                type="button"
                aria-label={icon.name}
                onPointerEnter={() => setHovered(i)}
                onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
                onClick={() => {
                  // a drag that ends on a logo shouldn't flip it
                  if (dragDistance.current < 6) toggleFlip(i);
                }}
                className="relative block w-14 h-14 sm:w-20 sm:h-20 [perspective:600px]"
              >
                <span
                  className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d]"
                  style={{ transform: isFlipped ? 'rotateY(180deg)' : 'none' }}
                >
                  <span
                    className={`absolute inset-0 rounded-full flex items-center justify-center shadow-soft-lg [backface-visibility:hidden] ${
                      dark ? 'bg-ink-800 ring-1 ring-white/20' : 'bg-white ring-1 ring-black/5'
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="w-1/2 h-1/2" fill={dark ? '#ffffff' : icon.hex} aria-hidden="true">
                      <path d={icon.path} />
                    </svg>
                  </span>
                  <span className="absolute inset-0 rounded-full flex items-center justify-center bg-primary-600 text-white text-[10px] sm:text-xs font-semibold text-center leading-tight px-1.5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    {icon.name}
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none">
        <span className="inline-block whitespace-nowrap rounded-full bg-white text-ink-950 text-xs sm:text-sm font-semibold px-4 py-2 shadow-soft-lg">
          {hovered !== null ? TECH_ICONS[hovered].name : 'Drag to spin · tap a logo'}
        </span>
      </div>
    </div>
  );
}

export default TechGlobe;
