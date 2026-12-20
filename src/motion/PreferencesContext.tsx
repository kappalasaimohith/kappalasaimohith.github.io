import { ReactNode, useCallback, useEffect, useState } from "react";
import { PortfolioPreferencesContext } from "@/motion/preferences-context";

const REDUCE_MOTION_KEY = "sm-reduce-motion";
const SIMPLE_VIEW_KEY = "sm-simple-view";

function readInitialReduceMotion(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const saved = window.localStorage.getItem(REDUCE_MOTION_KEY);
    if (saved === "true") return true;
    if (saved === "false") return false;
  } catch {
    // Ignore storage restriction
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readInitialSimpleView(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(SIMPLE_VIEW_KEY) === "true";
  } catch {
    return false;
  }
}

export const PortfolioPreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [reduceMotion, setReduceMotionState] = useState<boolean>(readInitialReduceMotion);
  const [simpleView, setSimpleViewState] = useState<boolean>(readInitialSimpleView);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.dataset.simpleView = String(simpleView);
  }, [simpleView]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(REDUCE_MOTION_KEY) === null) {
          setReduceMotionState(e.matches);
        }
      } catch {
        setReduceMotionState(e.matches);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const setReduceMotion = useCallback((value: boolean) => {
    setReduceMotionState(value);
    try {
      window.localStorage.setItem(REDUCE_MOTION_KEY, String(value));
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setReduceMotionState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(REDUCE_MOTION_KEY, String(next));
      } catch {
        // Ignore storage restriction
      }
      return next;
    });
  }, []);

  const setSimpleView = useCallback((value: boolean) => {
    setSimpleViewState(value);
    try {
      window.localStorage.setItem(SIMPLE_VIEW_KEY, String(value));
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const toggleSimpleView = useCallback(() => {
    setSimpleViewState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIMPLE_VIEW_KEY, String(next));
      } catch {
        // Ignore storage restriction
      }
      return next;
    });
  }, []);

  return (
    <PortfolioPreferencesContext.Provider
      value={{
        reduceMotion,
        setReduceMotion,
        toggleReduceMotion,
        simpleView,
        setSimpleView,
        toggleSimpleView,
      }}
    >
      {children}
    </PortfolioPreferencesContext.Provider>
  );
};
