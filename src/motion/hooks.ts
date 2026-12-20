import { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  MotionValue,
  useMotionValue,
  useReducedMotion as useFramerReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  PortfolioPreferencesContext,
  type PortfolioPreferencesContextValue,
} from "@/motion/preferences-context";

export function usePortfolioPreferences(): PortfolioPreferencesContextValue {
  const ctx = useContext(PortfolioPreferencesContext);
  if (!ctx) {
    throw new Error("usePortfolioPreferences must be used within PortfolioPreferencesProvider");
  }
  return ctx;
}

export interface HardwareCapabilities {
  isMobile: boolean;
  isTouch: boolean;
  lowPower: boolean;
  saveData: boolean;
  allowWebGL: boolean;
}

/**
 * Unified reduced-motion hook honoring both OS `prefers-reduced-motion`
 * and the persistent user "Reduce motion" toggle.
 */
export function useReducedMotion(): boolean {
  const osReduced = useFramerReducedMotion();
  const { reduceMotion } = usePortfolioPreferences();
  return Boolean(osReduced || reduceMotion);
}

/**
 * Detects constrained hardware, Save-Data, coarse touch pointers, and compact viewports
 * so WebGL and heavy effects automatically downgrade gracefully.
 */
export function useHardwareCapabilities(): HardwareCapabilities {
  const reduceMotion = useReducedMotion();

  const [caps, setCaps] = useState<Omit<HardwareCapabilities, "allowWebGL">>(() => {
    if (typeof window === "undefined") {
      return { isMobile: false, isTouch: false, lowPower: false, saveData: false };
    }
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const isMobile = window.innerWidth < 900;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const saveData = Boolean(nav.connection?.saveData);
    const cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 8;
    const mem = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
    const lowPower = cores <= 2 || mem <= 2;
    return { isMobile, isTouch, lowPower, saveData };
  });

  useEffect(() => {
    const onResize = () => {
      setCaps((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 900,
        isTouch: window.matchMedia("(pointer: coarse)").matches,
      }));
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return useMemo(
    () => ({
      ...caps,
      allowWebGL: !reduceMotion && !caps.isMobile && !caps.isTouch && !caps.lowPower && !caps.saveData,
    }),
    [caps, reduceMotion],
  );
}

/**
 * Splits text into character or word tokens cleanly for kinetic choreography.
 */
export function useSplitText(text: string, mode: "chars" | "words" = "words"): string[] {
  return useMemo(() => (mode === "chars" ? text.split("") : text.split(" ")), [text, mode]);
}

/**
 * Returns pointer handler props and MotionValues for tactile magnetic element pull.
 */
export function useMagnetic(strength = 0.2) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return {
    style: reduceMotion ? undefined : { x: springX, y: springY },
    handlers: { onPointerMove, onPointerLeave },
  };
}

/**
 * Pointer-driven 3D perspective tilt + glare coordinates backed by MotionValues (0 re-renders).
 */
export function useTilt(intensity = 4) {
  const reduceMotion = useReducedMotion();
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useTransform(normY, [-1, 1], [intensity, -intensity]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(normX, [-1, 1], [-intensity, intensity]), {
    stiffness: 180,
    damping: 24,
  });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    normX.set(px * 2 - 1);
    normY.set(py * 2 - 1);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const onPointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return {
    rotateX,
    rotateY,
    glareX,
    glareY,
    enabled: !reduceMotion,
    handlers: { onPointerMove, onPointerLeave },
  };
}

/**
 * Returns element-scoped normalized scroll progress (`MotionValue<number>`).
 */
export function useScrollProgress(offset: ["start end" | "start start", "end start" | "end end"] = ["start end", "end start"]): {
  ref: React.RefObject<HTMLDivElement>;
  scrollYProgress: MotionValue<number>;
} {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, scrollYProgress };
}
