import type { Easing, Transition, Variants } from 'framer-motion';

// ── Easing tokens ──────────────────────────────────────────
export const EASE_OUT: Easing     = 'easeOut';
export const EASE_IN_OUT: Easing  = 'easeInOut';

// ── Spring presets ─────────────────────────────────────────
export const SPRING_SOFT: Transition  = { type: 'spring', stiffness: 200, damping: 24 };
export const SPRING_MED: Transition   = { type: 'spring', stiffness: 320, damping: 26 };
export const SPRING_SNAPPY: Transition = { type: 'spring', stiffness: 420, damping: 28 };

// ── Viewport defaults ──────────────────────────────────────
export const VP      = { margin: '-80px' };   // standard
export const VP_NEAR = { margin: '-40px' };   // for cards/items
export const VP_FAR  = { margin: '-120px' };  // for large sections

// ── Fade-up entrance (inline) ──────────────────────────────
export const fadeUp = (delay = 0, distance = 28) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VP,
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

// ── Section enter (used on `animate`, not `whileInView`) ───
export const sectionEnter = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: EASE_OUT },
});

// ── Stagger container ──────────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

// ── Hover card lift ────────────────────────────────────────
export const hoverLift = {
  whileHover: { y: -5 },
  transition: SPRING_MED,
};

// ── Hover button ───────────────────────────────────────────
export const hoverBtn = {
  whileHover: { scale: 1.04 },
  whileTap:   { scale: 0.96 },
  transition:  SPRING_SNAPPY,
};
