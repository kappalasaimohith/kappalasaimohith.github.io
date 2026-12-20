import type { Transition, Variants } from "framer-motion";
import { FLUID_CSS_EASE, FLUID_STAGGER, REDUCED_TRANSITION, SPRINGS } from "@/motion/springs";

export { FLUID_CSS_EASE, FLUID_STAGGER, REDUCED_TRANSITION, SPRINGS };

/**
 * Fluid Interface Motion Tokens
 * Shared CSS fade curve + spring physics presets across Editorial & Interactive surfaces.
 * React elements animate via SPRINGS; GSAP handles scroll-driven timelines.
 */
export const MOTION_DURATION = {
  micro: 0.16,
  ui: 0.28,
  narrative: 0.56,
  cinematic: 0.85,
} as const;

export const MOTION_EASING = {
  editorial: [0.22, 1, 0.36, 1] as [number, number, number, number],
  snappy: [0.22, 1, 0.36, 1] as [number, number, number, number],
  exit: [0.22, 1, 0.36, 1] as [number, number, number, number],
  gsapEditorial: "power3.out",
  gsapCinematic: "power4.inOut",
} as const;

export const EDITORIAL_EASE = MOTION_EASING.editorial;
export const SNAPPY_EASE = MOTION_EASING.snappy;
export const CINEMATIC_EXIT = MOTION_EASING.exit;

export const MOTION_SPRING = {
  snappy: SPRINGS.snappy satisfies Transition,
  fluid: SPRINGS.smooth satisfies Transition,
  gentle: SPRINGS.gentle satisfies Transition,
  bouncy: SPRINGS.bouncy satisfies Transition,
  tactile: SPRINGS.snappy satisfies Transition,
} as const;

export const MOTION_ACCENT = {
  dark: "var(--accent)",
  light: "var(--accent)",
  signal: "var(--signal)",
} as const;

export const MOTION_STAGGER = {
  chars: FLUID_STAGGER.fast,
  words: FLUID_STAGGER.items,
  items: FLUID_STAGGER.items,
} as const;

export const maskRevealVariants: Variants = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    y: 18,
    opacity: 0,
  },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    opacity: 1,
    transition: {
      ...SPRINGS.gentle,
      delay,
      opacity: { duration: 0.26, delay, ease: FLUID_CSS_EASE },
    },
  }),
};

export const zoomRevealVariants: Variants = {
  hidden: {
    scale: 1.04,
    clipPath: "inset(6% 4% 6% 4% round 12px)",
    opacity: 0.5,
  },
  visible: (delay = 0) => ({
    scale: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    opacity: 1,
    transition: {
      ...SPRINGS.smooth,
      delay,
      opacity: { duration: 0.3, delay, ease: FLUID_CSS_EASE },
    },
  }),
};
