import { flushSync } from "react-dom";

export type PortfolioEnvironment = "editorial" | "ubuntu";

export const UBUNTU_INTEGRATION_ENABLED = true as const;
export const UBUNTU_DIRECTORY = "src/ubuntu/" as const;
export const ENVIRONMENT_STORAGE_KEY = "portfolio-environment" as const;

export function readStoredEnvironment(): PortfolioEnvironment {
  if (typeof window === "undefined") return "editorial";
  try {
    const raw = window.localStorage.getItem(ENVIRONMENT_STORAGE_KEY);
    return raw === "ubuntu" ? "ubuntu" : "editorial";
  } catch {
    return "editorial";
  }
}

export function saveStoredEnvironment(env: PortfolioEnvironment): void {
  try {
    window.localStorage.setItem(ENVIRONMENT_STORAGE_KEY, env);
  } catch {
    // Ignore storage access failures in private browsing
  }
}

export interface EnvironmentTransitionOptions {
  target: PortfolioEnvironment;
  origin?: { x: number; y: number };
  onSwap: (next: PortfolioEnvironment) => void;
}

/**
 * Seamlessly transitions between the Editorial Studio UI and the Ubuntu Desktop UI (`src/ubuntu/`).
 * Uses View Transitions API radial + scale crossfade when supported so there is zero white flash.
 */
export function transitionEnvironment({
  target,
  origin,
  onSwap,
}: EnvironmentTransitionOptions): void {
  saveStoredEnvironment(target);

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  const reducedMotion =
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reduceMotion === "true");

  if (!doc.startViewTransition || reducedMotion) {
    onSwap(target);
    return;
  }

  const x = origin?.x ?? window.innerWidth - 64;
  const y = origin?.y ?? window.innerHeight - 36;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document.documentElement.style.backgroundColor = target === "ubuntu" ? "#130716" : "#090a0c";

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      onSwap(target);
    });
  });

  transition.ready
    .then(() => {
      // Old environment scales back slightly with soft depth blur
      document.documentElement.animate(
        {
          transform: ["scale(1)", "scale(0.965)"],
          opacity: [1, 0.72],
          filter: ["blur(0px)", "blur(3px)"],
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-old(root)",
        },
      );

      // Incoming environment expands forward from trigger origin
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
          transform: ["scale(1.028)", "scale(1)"],
          opacity: [0.65, 1],
        },
        {
          duration: 580,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // Fallback already swapped cleanly
    });
}
