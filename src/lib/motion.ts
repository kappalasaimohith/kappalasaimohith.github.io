import type { Transition, Variants } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const SNAPPY_EASE: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
export const CINEMATIC_EXIT: [number, number, number, number] = [0.7, 0, 0.84, 0];

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
};

export const SPRING_FLUID: Transition = {
  type: "spring",
  stiffness: 180,
  damping: 24,
  mass: 0.9,
};

export const MOTION_DUR = {
  fast: 0.22,
  base: 0.48,
  slow: 0.82,
  cinematic: 1.05,
} as const;

export const MOTION_STAGGER = {
  chars: 0.026,
  words: 0.045,
  items: 0.075,
} as const;

export const editorialTransition: Transition = {
  duration: 0.82,
  ease: EDITORIAL_EASE,
};

export const maskRevealVariants: Variants = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    y: 28,
  },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    transition: {
      duration: 0.86,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const zoomRevealVariants: Variants = {
  hidden: {
    scale: 1.16,
    clipPath: "inset(14% 12% 14% 12% round 16px)",
    opacity: 0.4,
  },
  visible: (delay = 0) => ({
    scale: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    opacity: 1,
    transition: {
      duration: 1.05,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const horizontalWipeVariants: Variants = {
  hidden: {
    clipPath: "inset(0 100% 0 0)",
  },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 0.9,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const skewSettleVariants: Variants = {
  hidden: {
    y: 36,
    skewY: 3.5,
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: 0,
    skewY: 0,
    opacity: 1,
    transition: {
      duration: 0.88,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

/**
 * Smoothly scrolls via active Lenis instance (with automatic fallback for reduced-motion).
 */
export function smoothScrollTo(target: string | number, offset = -78) {
  if (typeof window === "undefined") return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    if (typeof target === "number") {
      window.scrollTo(0, target);
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "auto" });
    }
    return;
  }

  window.dispatchEvent(
    new CustomEvent("lenis-scroll-to", {
      detail: { target, offset },
    }),
  );
}
