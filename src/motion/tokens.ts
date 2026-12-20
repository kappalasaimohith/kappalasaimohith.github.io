import type { Transition, Variants } from "framer-motion";

/**
 * Unified Motion Design System Tokens
 * Cohesive duration scale (0.2s / 0.4s / 0.8s / 1.4s), single editorial easing family,
 * spring presets, and theme accent bindings shared across Editorial & interactive layers.
 */
export const MOTION_DURATION = {
  micro: 0.2,
  ui: 0.4,
  narrative: 0.8,
  cinematic: 1.4,
} as const;

export const MOTION_EASING = {
  editorial: [0.16, 1, 0.3, 1] as [number, number, number, number],
  snappy: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  exit: [0.7, 0, 0.84, 0] as [number, number, number, number],
  gsapEditorial: "power3.out",
  gsapCinematic: "power4.inOut",
} as const;

export const EDITORIAL_EASE = MOTION_EASING.editorial;
export const SNAPPY_EASE = MOTION_EASING.snappy;
export const CINEMATIC_EXIT = MOTION_EASING.exit;

export const MOTION_SPRING = {
  snappy: { type: "spring", stiffness: 380, damping: 30 } satisfies Transition,
  fluid: { type: "spring", stiffness: 180, damping: 24, mass: 0.9 } satisfies Transition,
  tactile: { type: "spring", stiffness: 420, damping: 28 } satisfies Transition,
} as const;

export const MOTION_ACCENT = {
  dark: "var(--accent)",
  light: "var(--accent)",
  signal: "var(--signal)",
} as const;

export const MOTION_STAGGER = {
  chars: 0.025,
  words: 0.045,
  items: 0.075,
} as const;

export const maskRevealVariants: Variants = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    y: 28,
  },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    transition: {
      duration: MOTION_DURATION.narrative,
      delay,
      ease: MOTION_EASING.editorial,
    },
  }),
};

export const zoomRevealVariants: Variants = {
  hidden: {
    scale: 1.14,
    clipPath: "inset(12% 10% 12% 10% round 14px)",
    opacity: 0.4,
  },
  visible: (delay = 0) => ({
    scale: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.narrative + 0.2,
      delay,
      ease: MOTION_EASING.editorial,
    },
  }),
};
