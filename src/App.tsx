import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Index from "./pages/Index";
import { ThemeProvider } from "@/components/ThemeProvider";
import CinematicSystem from "@/components/CinematicSystem";
import CommandPalette from "@/components/CommandPalette";
import ErrorBoundary from "@/components/ErrorBoundary";
import { smoothScrollTo } from "@/lib/motion";
import { EnvironmentProvider } from "@/integrations/ubuntu/EnvironmentContext";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";
import { PortfolioPreferencesProvider, usePortfolioPreferences } from "@/motion";
import {
  ACHIEVEMENT_EVENT_NAME,
  hasUnlockedAnyAchievement,
  unlockAchievement,
} from "@/lib/achievementEvents";

gsap.registerPlugin(ScrollTrigger);

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));
const UbuntuShell = lazy(() => import("@/integrations/ubuntu/UbuntuShell"));
const GlobalTerminal = lazy(() => import("@/components/GlobalTerminal"));
const AchievementHUD = lazy(() => import("@/components/AchievementHUD"));

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

const RouteScrollHandler = () => {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    const scrollToId = (state as { scrollTo?: string } | null)?.scrollTo;

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (scrollToId) {
        smoothScrollTo(`#${scrollToId}`);
      } else if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "auto" });
        }
      } else {
        window.scrollTo(0, 0);
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
    };
  }, [pathname, hash, state]);

  return null;
};

const RouteLoadingFallback = () => (
  <div className="route-loading" role="status" aria-live="polite">
    <span>LOADING VIEW…</span>
  </div>
);

const EditorialShell = () => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalMounted, setTerminalMounted] = useState(false);
  const [hudReady, setHudReady] = useState(false);
  const { simpleView } = usePortfolioPreferences();
  const location = useLocation();
  const isCompactInitial =
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  useEffect(() => {
    if (terminalOpen) setTerminalMounted(true);
  }, [terminalOpen]);

  useEffect(() => {
    document.documentElement.dataset.modalOpen = String(commandOpen || terminalOpen);
    return () => {
      document.documentElement.dataset.modalOpen = "false";
    };
  }, [commandOpen, terminalOpen]);

  useEffect(() => {
    if (simpleView) {
      setTerminalOpen(false);
      return;
    }

    const konamiBuffer: string[] = [];

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable),
      );

      if (e.key === "`" && !e.ctrlKey && !e.metaKey && !e.altKey && !inEditable) {
        e.preventDefault();
        setCommandOpen(false);
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (!inEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        konamiBuffer.push(e.key.toLowerCase());
        if (konamiBuffer.length > KONAMI_SEQUENCE.length) {
          konamiBuffer.shift();
        }
        if (
          konamiBuffer.length === KONAMI_SEQUENCE.length &&
          konamiBuffer.every((k, i) => k === KONAMI_SEQUENCE[i])
        ) {
          unlockAchievement("konami_decoder");
          konamiBuffer.length = 0;
        }
      }
    };

    const onOpenTerminal = () => {
      setCommandOpen(false);
      setTerminalOpen(true);
    };

    const onUnlock = () => setHudReady(true);

    const idleTimer = window.setTimeout(
      () => setHudReady(true),
      hasUnlockedAnyAchievement() ? 400 : 1800,
    );

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("sm-open-terminal", onOpenTerminal);
    window.addEventListener(ACHIEVEMENT_EVENT_NAME, onUnlock);
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("sm-open-terminal", onOpenTerminal);
      window.removeEventListener(ACHIEVEMENT_EVENT_NAME, onUnlock);
    };
  }, [simpleView]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <RouteScrollHandler />
      <CinematicSystem />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      {!simpleView && (terminalMounted || terminalOpen) && (
        <Suspense fallback={null}>
          <GlobalTerminal open={terminalOpen} onOpenChange={setTerminalOpen} />
        </Suspense>
      )}
      {!simpleView && hudReady && (
        <Suspense fallback={null}>
          <AchievementHUD />
        </Suspense>
      )}
      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingFallback />}>
          <AnimatePresence mode="wait" initial={!isCompactInitial}>
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <Index
                    onOpenCommand={() => setCommandOpen(true)}
                    onOpenTerminal={() => setTerminalOpen(true)}
                  />
                }
              />
              <Route
                path="/projects/:slug"
                element={<ProjectDetail onOpenCommand={() => setCommandOpen(true)} />}
              />
              <Route
                path="/blog"
                element={<Blog onOpenCommand={() => setCommandOpen(true)} />}
              />
              <Route
                path="/blog/:slug"
                element={<BlogPost onOpenCommand={() => setCommandOpen(true)} />}
              />
              <Route
                path="*"
                element={<NotFound onOpenCommand={() => setCommandOpen(true)} />}
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </ErrorBoundary>
    </>
  );
};

const EnvironmentRouter = () => {
  const { environment } = usePortfolioEnvironment();

  if (environment === "ubuntu") {
    return (
      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingFallback />}>
          <UbuntuShell />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return <EditorialShell />;
};

const AppShell = () => {
  const { reduceMotion } = usePortfolioPreferences();

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
      <BrowserRouter
        future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
      >
        <EnvironmentRouter />
      </BrowserRouter>
    </MotionConfig>
  );
};

const App = () => (
  <PortfolioPreferencesProvider>
    <ThemeProvider>
      <EnvironmentProvider>
        <AppShell />
      </EnvironmentProvider>
    </ThemeProvider>
  </PortfolioPreferencesProvider>
);

export default App;
