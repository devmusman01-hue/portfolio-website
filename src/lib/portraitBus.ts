// Lets the loading screen hand its dots over to the hero portrait:
// the robot's dots fly to where the portrait's dots sit, then the portrait
// takes over. Both sides are optional; if one is missing, nothing happens.

export type PortraitTarget = { x: number; y: number; r: number; color: string; alpha: number };

type Bus = {
  /** true while the loading screen is showing */
  introActive: boolean;
  /** screen positions of the portrait's dots, set by the portrait once ready */
  getTargets: (() => PortraitTarget[] | null) | null;
  /** called by the loading screen when its dots have landed */
  reveal: (() => void) | null;
};

export const portraitBus: Bus = { introActive: false, getTargets: null, reveal: null };

// The same soft oval fade the hero applies to the portrait (see Hero.tsx).
export const PORTRAIT_MASK = 'radial-gradient(ellipse 60% 62% at 50% 42%, #000 55%, transparent 100%)';
export function portraitMaskAlpha(x: number, y: number, w: number, h: number) {
  const dx = (x - w * 0.5) / (w * 0.6);
  const dy = (y - h * 0.42) / (h * 0.62);
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d <= 0.55) return 1;
  return Math.max(0, 1 - (d - 0.55) / 0.45);
}
