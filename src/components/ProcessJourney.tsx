import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, type MotionValue } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

export type JourneyStep = { icon: LucideIcon; title: string; text: string };

// Illustration is drawn in a 1000 x 400 box and scales with the screen.
const W = 1000;
const H = 400;

const STOPS = [
  { x: 140, y: 290, top: '#93c5fd', side: ['#3b82f6', '#1d4ed8'] },
  { x: 390, y: 220, top: '#fde68a', side: ['#facc15', '#ca8a04'] },
  { x: 630, y: 300, top: '#c4b5fd', side: ['#8b5cf6', '#6d28d9'] },
  { x: 865, y: 235, top: '#fbcfe8', side: ['#ec4899', '#be185d'] },
];

const PW = 150; // pedestal width
const PH = PW * 0.17; // half-height of the top face
const PD = 62; // pedestal depth

// The dotted trail passes just above each pedestal.
const trail = STOPS.map((s) => ({ x: s.x, y: s.y - 95 }));

// Smooth curve through the points (Catmull-Rom converted to Bezier).
function smoothPath(pts: { x: number; y: number }[]) {
  const ext = [
    { x: pts[0].x - 120, y: pts[0].y + 40 },
    ...pts,
    { x: pts[pts.length - 1].x + 120, y: pts[pts.length - 1].y - 30 },
  ];
  let d = `M ${ext[0].x} ${ext[0].y}`;
  for (let i = 0; i < ext.length - 1; i++) {
    const p0 = ext[Math.max(0, i - 1)];
    const p1 = ext[i];
    const p2 = ext[i + 1];
    const p3 = ext[Math.min(ext.length - 1, i + 2)];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}
const TRAIL_D = smoothPath(trail);

function Pedestal({ x, y, top, side, id, active }: (typeof STOPS)[number] & { id: number; active: boolean }) {
  const topFace = [
    [x - PW / 2, y], [x - PW / 4, y - PH], [x + PW / 4, y - PH],
    [x + PW / 2, y], [x + PW / 4, y + PH], [x - PW / 4, y + PH],
  ];
  const sideFace = [
    [x - PW / 2, y], [x - PW / 4, y + PH], [x + PW / 4, y + PH], [x + PW / 2, y],
    [x + PW * 0.36, y + PD], [x + PW * 0.18, y + PD + PH * 0.7],
    [x - PW * 0.18, y + PD + PH * 0.7], [x - PW * 0.36, y + PD],
  ];
  const pts = (p: number[][]) => p.map((q) => q.join(',')).join(' ');
  return (
    <motion.g animate={{ y: active ? -10 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 16 }}>
      <defs>
        <linearGradient id={`side-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={side[0]} />
          <stop offset="100%" stopColor={side[1]} />
        </linearGradient>
      </defs>
      <polygon points={pts(sideFace)} fill={`url(#side-${id})`} />
      <polygon points={pts(topFace)} fill={active ? '#ffffff' : '#eef2f7'} stroke={active ? top : '#e2e8f0'} strokeWidth="2" />
    </motion.g>
  );
}

// Phones get a big illustration that pans from stop to stop.
function useIsPhone() {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

function ProcessJourney({ title, steps }: { title: string; steps: JourneyStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const phone = useIsPhone();

  // The section is pinned while you scroll through it: each quarter of the
  // scroll moves to the next step, and after step 4 the page carries on.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });
  const trailLength = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  // On phones, keep the current stop in the middle of the screen as you scroll.
  const panX = useTransform(scrollYProgress, (v) => {
    const pos = Math.min(STOPS.length - 1, Math.max(0, v * STOPS.length - 0.5));
    const i = Math.floor(pos);
    const f = pos - i;
    const a = STOPS[i].x;
    const b = STOPS[Math.min(STOPS.length - 1, i + 1)].x;
    const x = a + (b - a) * f;
    return `calc(50vw - ${((x / W) * 100).toFixed(2)}%)`;
  });

  // Clicking a step scrolls to the point where that step is shown.
  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / steps.length), behavior: 'smooth' });
  };

  const step = steps[active];

  return (
    <div ref={ref} className="relative h-[320vh] sm:h-[360vh]">
     <div className="sticky top-0 h-screen flex flex-col justify-start sm:justify-center pt-20 pb-8 sm:pb-6 sm:pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16 items-start mb-2 sm:mb-6 lg:mb-2">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary-500" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-primary-600">The process</span>
          </div>
          <h3 className="text-[1.75rem] leading-tight sm:text-5xl font-bold text-neutral-900">{title}</h3>
        </div>
        <div className="min-h-[150px] sm:min-h-[120px] lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm font-semibold text-primary-600 mb-2">
                Step {active + 1} of {steps.length}
              </p>
              <h4 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">{step.title}</h4>
              <p className="text-neutral-600 sm:text-lg">{step.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Illustration */}
      <div className="relative flex-1 sm:flex-none flex items-center -mx-4 sm:mx-0 overflow-hidden sm:overflow-visible">
      <motion.div
        className="relative w-full mx-auto shrink-0"
        style={
          phone
            ? { aspectRatio: `${W} / ${H}`, width: '215%', x: panX }
            : { aspectRatio: `${W} / ${H}`, maxWidth: 'min(64rem, calc((100vh - 21rem) * 2.5))' }
        }
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <mask id="trail-mask">
              <motion.path
                d={TRAIL_D}
                fill="none"
                stroke="#fff"
                strokeWidth="30"
                style={{ pathLength: trailLength }}
              />
            </mask>
            <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {STOPS.map((s, i) => (
            <ellipse key={`sh-${i}`} cx={s.x} cy={s.y + PD + 34} rx={PW * 0.55} ry={16} fill="url(#shadow)" />
          ))}

          {/* faint full trail, then the coloured part up to the current step */}
          <path d={TRAIL_D} fill="none" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 15" />
          <path
            d={TRAIL_D}
            fill="none"
            stroke="#0d9488"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="0 15"
            mask="url(#trail-mask)"
          />

          {STOPS.map((s, i) => (
            <Pedestal key={i} {...s} id={i} active={i === active} />
          ))}
        </svg>

        {/* Floating icons above each pedestal */}
        {STOPS.map((s, i) => {
          const Icon = steps[i].icon;
          const isActive = i === active;
          return (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              aria-label={`Step ${i + 1}: ${steps[i].title}`}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(s.x / W) * 100}%`, top: `${((s.y - 70) / H) * 100}%` }}
            >
              <motion.span
                animate={{ y: [0, -8, 0], scale: isActive ? 1.15 : 0.9 }}
                transition={{
                  y: { duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' },
                  scale: { type: 'spring', stiffness: 200, damping: 15 },
                }}
                className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-soft-lg transition-colors ${
                  isActive ? 'text-white' : 'bg-white text-neutral-500'
                }`}
                style={isActive ? { background: `linear-gradient(135deg, ${s.side[0]}, ${s.side[1]})` } : undefined}
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.span>
            </button>
          );
        })}
      </motion.div>
      </div>

      {/* Step progress bars */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-8">
        {steps.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => pick(i)}
            className="group text-left"
            aria-label={`Go to step ${i + 1}`}
          >
            <span className="block h-1.5 rounded-full bg-neutral-200 overflow-hidden">
              <BarFill progress={scrollYProgress} index={i} count={steps.length} />
            </span>
            <span className={`hidden sm:block mt-2 text-sm font-medium transition-colors ${i === active ? 'text-neutral-900' : 'text-neutral-400 group-hover:text-neutral-600'}`}>
              {s.title}
            </span>
          </button>
        ))}
      </div>
     </div>
    </div>
  );
}

function BarFill({ progress, index, count }: { progress: MotionValue<number>; index: number; count: number }) {
  const scaleX = useTransform(progress, (v) => Math.min(1, Math.max(0, v * count - index)));
  return <motion.span className="block h-full bg-primary-600 origin-left" style={{ scaleX }} />;
}

export default ProcessJourney;