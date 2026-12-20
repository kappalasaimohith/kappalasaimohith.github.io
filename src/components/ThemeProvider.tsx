import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { flushSync } from "react-dom";
import { ThemeContext, type ThemeOrigin } from "./theme-context";
import type { Theme } from "./theme-types";
import { unlockAchievement } from "@/lib/achievementEvents";

const STORAGE_KEY = "portfolio-theme";

const getSystemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

const readStoredTheme = (): Theme | null => {
  try {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    return storedTheme === "light" || storedTheme === "dark" ? storedTheme : null;
  } catch {
    return null;
  }
};

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.documentElement.style.backgroundColor = theme === "dark" ? "#090a0c" : "#f4f1e8";
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#090a0c" : "#f4f1e8",
  );
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
    skipTransition?: () => void;
  };
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    return readStoredTheme() ?? getSystemTheme();
  });
  const activeTransitionRef = useRef<{ skipTransition?: () => void } | null>(null);
  const activeAnimRef = useRef<Animation | null>(null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const updateFromSystem = () => {
      if (readStoredTheme() === null) setTheme(getSystemTheme());
    };
    const syncStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      setTheme(readStoredTheme() ?? getSystemTheme());
    };

    mediaQuery.addEventListener("change", updateFromSystem);
    window.addEventListener("storage", syncStorage);
    return () => {
      mediaQuery.removeEventListener("change", updateFromSystem);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  const setThemeMode = useCallback(
    (nextTheme: Theme, origin?: ThemeOrigin) => {
      if (nextTheme === theme) return;
      unlockAchievement("theme_shifter");

      const persist = () => {
        try {
          window.localStorage.setItem(STORAGE_KEY, nextTheme);
        } catch {
          // Session theme still updates when storage is restricted.
        }
      };

      const doc = document as DocumentWithViewTransition;
      const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.reduceMotion === "true";

      if (!doc.startViewTransition || reducedMotion) {
        setTheme(nextTheme);
        applyTheme(nextTheme);
        persist();
        return;
      }

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 36;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.style.setProperty("--theme-vt-x", `${x}px`);
      document.documentElement.style.setProperty("--theme-vt-y", `${y}px`);
      document.documentElement.style.setProperty("--theme-vt-r", `${maxRadius}px`);

      // Cancel any in-flight radial theme transition so rapid toggling stays interruptible
      activeAnimRef.current?.cancel();
      activeTransitionRef.current?.skipTransition?.();

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        applyTheme(nextTheme);
      });
      activeTransitionRef.current = transition;

      transition.ready
        .then(() => {
          activeAnimRef.current = document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Fallback already applied cleanly
        });

      persist();
    },
    [theme],
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      setThemeMode(theme === "dark" ? "light" : "dark", origin);
    },
    [theme, setThemeMode],
  );

  const value = useMemo(
    () => ({ theme, toggleTheme, setThemeMode }),
    [theme, toggleTheme, setThemeMode],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
