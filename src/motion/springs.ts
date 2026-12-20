import type { Transition } from "framer-motion";

/**
 * Fluid Interface Spring Physics Presets
 *
 * Shared across all Framer Motion components so every interaction feels
 * continuous, interruptible (velocity-preserving), and physically grounded.
 * Reduced-motion users receive a short, calm fade transition instead.
 */
export const SPRINGS = {
  /** Buttons, toggles, small controls, morphing icons, focus/nav pills */
  snappy: { type: "spring", stiffness: 460, damping: 34, mass: 0.7 } satisfies Transition,
  /** Cards, panels, floating navbar, menus, drawers, pointer tilt */
  smooth: { type: "spring", stiffness: 280, damping: 28, mass: 0.9 } satisfies Transition,
  /** Page elements, hero lines, large surfaces, pointer parallax depth */
  gentle: { type: "spring", stiffness: 180, damping: 26, mass: 1.1 } satisfies Transition,
  /** Rare playful accents only (very light overshoot) */
  bouncy: { type: "spring", stiffness: 360, damping: 20, mass: 0.85 } satisfies Transition,
} as const;

export type SpringPreset = keyof typeof SPRINGS;

/** Single custom CSS cubic-bezier curve reserved strictly for color/opacity fades */
export const FLUID_CSS_EASE = [0.22, 1, 0.36, 1] as const;

/** Short fade fallback used whenever prefers-reduced-motion or Reduce motion is active */
export const REDUCED_TRANSITION: Transition = {
  duration: 0.14,
  ease: FLUID_CSS_EASE,
};

/** Stagger ceilings (capped <= 60ms per item for restraint & responsiveness) */
export const FLUID_STAGGER = {
  fast: 0.03,
  items: 0.045,
  max: 0.055,
} as const;

export function pickSpring(
  preset: SpringPreset,
  reducedMotion: boolean,
): Transition {
  return reducedMotion ? REDUCED_TRANSITION : SPRINGS[preset];
}
