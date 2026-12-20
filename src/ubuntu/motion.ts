import { useEffect, useState } from "react";
import type { Transition } from "framer-motion";

/**
 * Isolated Ubuntu UI Spring Physics matching Editorial OS feel
 * without importing the Editorial CSS/token graph into the lazy Ubuntu chunk.
 */
export const UBUNTU_SPRINGS = {
  snappy: { type: "spring", stiffness: 460, damping: 34, mass: 0.7 } satisfies Transition,
  smooth: { type: "spring", stiffness: 280, damping: 28, mass: 0.9 } satisfies Transition,
  gentle: { type: "spring", stiffness: 180, damping: 26, mass: 1.1 } satisfies Transition,
  bouncy: { type: "spring", stiffness: 360, damping: 20, mass: 0.85 } satisfies Transition,
} as const;

export const UBUNTU_REDUCED_TRANSITION: Transition = {
  duration: 0.14,
  ease: [0.22, 1, 0.36, 1],
};

export function useUbuntuReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reduceMotion === "true"
    );
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(mq.matches || document.documentElement.dataset.reduceMotion === "true");
    };
    mq.addEventListener("change", update);

    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-reduce-motion"],
    });

    return () => {
      mq.removeEventListener("change", update);
      mo.disconnect();
    };
  }, []);

  return reduced;
}
