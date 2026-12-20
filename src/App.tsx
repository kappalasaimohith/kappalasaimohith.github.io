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

gsap.registerPlugin(ScrollTrigger);

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));
const UbuntuShell = lazy(() => import("@/integrations/ubuntu/UbuntuShell"));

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
  const location = useLocation();
  const isCompactInitial =
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <RouteScrollHandler />
      <CinematicSystem />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingFallback />}>
          <AnimatePresence mode="wait" initial={!isCompactInitial}>
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={<Index onOpenCommand={() => setCommandOpen(true)} />}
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

const App = () => (
  <ThemeProvider>
    <EnvironmentProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter
          future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
        >
          <EnvironmentRouter />
        </BrowserRouter>
      </MotionConfig>
    </EnvironmentProvider>
  </ThemeProvider>
);

export default App;
