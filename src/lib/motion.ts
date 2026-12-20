import {
  EDITORIAL_EASE,
  SNAPPY_EASE,
  CINEMATIC_EXIT,
  MOTION_SPRING,
  MOTION_DURATION,
  MOTION_STAGGER,
  maskRevealVariants,
  zoomRevealVariants,
} from "@/motion/tokens";
import type { Transition, Variants } from "framer-motion";

export {
  EDITORIAL_EASE,
  SNAPPY_EASE,
  CINEMATIC_EXIT,
  MOTION_STAGGER,
  maskRevealVariants,
  zoomRevealVariants,
};

export const SPRING_SNAPPY = MOTION_SPRING.snappy;
export const SPRING_FLUID = MOTION_SPRING.fluid;

export const MOTION_DUR = {
  fast: MOTION_DURATION.micro,
  base: MOTION_DURATION.ui,
  slow: MOTION_DURATION.narrative,
  cinematic: MOTION_DURATION.cinematic,
} as const;

export const editorialTransition: Transition = {
  duration: MOTION_DURATION.narrative,
  ease: EDITORIAL_EASE,
};

export const horizontalWipeVariants: Variants = {
  hidden: {
    clipPath: "inset(0 100% 0 0)",
  },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: MOTION_DURATION.narrative,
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
      duration: MOTION_DURATION.narrative,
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
  const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reduceMotion === "true";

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

/**
 * Navigates between routes with View Transitions API shared-element morphing
 * when supported and motion is allowed. Automatically strips temporary names on settle.
 */
export function navigateWithSharedElement(
  navigate: (to: string) => void,
  to: string,
  sourceEl?: HTMLElement | null,
  transitionName?: string,
) {
  if (typeof window === "undefined") {
    navigate(to);
    return;
  }

  const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reduceMotion === "true";

  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => { finished: Promise<void> };
  };

  if (reducedMotion || !doc.startViewTransition) {
    navigate(to);
    return;
  }

  if (sourceEl && transitionName) {
    sourceEl.style.viewTransitionName = transitionName;
  }

  const vt = doc.startViewTransition(() => {
    navigate(to);
  });

  vt.finished
    .finally(() => {
      if (sourceEl) {
        sourceEl.style.viewTransitionName = "";
      }
    })
    .catch(() => {
      if (sourceEl) {
        sourceEl.style.viewTransitionName = "";
      }
    });
}
