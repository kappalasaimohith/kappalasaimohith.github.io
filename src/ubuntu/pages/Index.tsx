import { useState, useMemo, useEffect, useRef, useCallback, type FC, memo } from "react";
import { TopPanel } from "@/components/ubuntu/TopPanel";
import { Dock } from "@/components/ubuntu/Dock";
import { HomeSection } from "@/components/ubuntu/HomeSection";
import { AboutSection } from "@/components/ubuntu/AboutSection";
import { SkillsSection } from "@/components/ubuntu/SkillsSection";
import { ProjectsSection } from "@/components/ubuntu/ProjectsSection";
import { BlogSection } from "@/components/ubuntu/BlogSection";
import { ContactSection } from "@/components/ubuntu/ContactSection";
import { ResumeSection } from "@/components/ubuntu/ResumeSection";
import { dockItems } from "@/components/data/data";
import { AnimatePresence, motion, useDragControls, useAnimation, useMotionValue } from "framer-motion";
import { WindowContext, WindowDragContext, type WindowState } from "@/contexts/window";
import {
  UBUNTU_REDUCED_TRANSITION,
  UBUNTU_SPRINGS,
  useUbuntuReducedMotion,
} from "@/motion";

type WindowComponent = FC<{ onNavigate?: (s: string) => void }>;

type DraggableWindowProps = {
  id: string;
  state: WindowState;
  Component: WindowComponent;
  desktopRef: React.RefObject<HTMLDivElement>;
  handleDockNavigate: (id: string) => void;
  focusWindow: (id: string) => void;
};

const DraggableWindow = memo(
  ({
    id,
    state,
    Component,
    desktopRef,
    handleDockNavigate,
    focusWindow,
  }: DraggableWindowProps) => {
    const dragControls = useDragControls();
    const controls = useAnimation();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const prevPos = useRef({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const reduceMotion = useUbuntuReducedMotion();

    const dockIndex = Math.max(
      0,
      dockItems.findIndex((item) => item.id === id),
    );
    const genieY = (dockIndex - 2.5) * 48;
    const springTransition = reduceMotion ? UBUNTU_REDUCED_TRANSITION : UBUNTU_SPRINGS.smooth;

    useEffect(() => {
      if (state.isMinimized) {
        controls.start(
          reduceMotion
            ? { opacity: 0 }
            : {
                x: -240,
                y: genieY,
                opacity: 0,
                scale: 0.24,
              },
          springTransition,
        );
      } else if (state.isMaximized) {
        controls.start({ x: 0, y: 0, opacity: 1, scale: 1 }, springTransition);
      } else {
        controls.start(
          { x: prevPos.current.x, y: prevPos.current.y, opacity: 1, scale: 1 },
          springTransition,
        );
      }
    }, [state.isMinimized, state.isMaximized, controls, genieY, reduceMotion, springTransition]);

    const handleDragEnd = () => {
      setIsDragging(false);
      let nextX = x.get();
      let nextY = y.get();

      const desktopEl = desktopRef.current;
      if (desktopEl) {
        const w = desktopEl.clientWidth;
        const h = desktopEl.clientHeight;
        // Edge snap & workspace containment bounds
        const maxSide = Math.max(60, w * 0.22);
        const maxVert = Math.max(40, h * 0.18);
        if (Math.abs(nextX) < 18) nextX = 0;
        if (nextY < -14) nextY = 0;
        nextX = Math.max(-maxSide, Math.min(maxSide, nextX));
        nextY = Math.max(-24, Math.min(maxVert, nextY));
      }

      prevPos.current = { x: nextX, y: nextY };
      controls.start({ x: nextX, y: nextY }, springTransition);
    };

    return (
      <WindowDragContext.Provider value={dragControls}>
        <motion.div
          key={id}
          drag={!state.isMaximized && !state.isMinimized}
          dragListener={false}
          dragControls={dragControls}
          dragMomentum={!reduceMotion}
          dragElastic={0.14}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.3, x: -220, y: genieY }
          }
          animate={controls}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.9, transition: UBUNTU_SPRINGS.snappy }
          }
          className={`absolute pointer-events-auto transition-shadow duration-200 ${
            isDragging ? "shadow-[0_34px_90px_-18px_rgba(0,0,0,0.75)]" : "shadow-2xl"
          }`}
          style={{
            x,
            y,
            zIndex: state.zIndex,
            transformOrigin: "left center",
            ...(state.isMaximized
              ? { top: 0, left: 0, right: 0, bottom: 0 }
              : { top: "5%", left: "5%", width: "80%", maxWidth: "1000px", height: "80%", maxHeight: "800px" }),
            pointerEvents: state.isMinimized ? "none" : "auto",
          }}
          onMouseDown={() => focusWindow(id)}
        >
          <Component onNavigate={handleDockNavigate} />
        </motion.div>
      </WindowDragContext.Provider>
    );
  },
);

const sections: Record<string, WindowComponent> = {
  home: HomeSection,
  about: AboutSection,
  skills: SkillsSection,
  resume: ResumeSection,
  projects: ProjectsSection,
  blog: BlogSection,
  contact: ContactSection,
};

const Index = () => {
  const [windows, setWindows] = useState<Record<string, WindowState>>({
    home: { id: "home", isMinimized: false, isMaximized: false, zIndex: 10 },
  });
  const [focusedWindowId, setFocusedWindowId] = useState<string | null>("home");
  const zIndexCounterRef = useRef(11);
  const desktopRef = useRef<HTMLDivElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof document === "undefined") return true;
    return document.documentElement.dataset.theme !== "light";
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.dataset.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.dataset.theme = "light";
    }
    try {
      window.localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
    } catch {
      // Ignore storage access restriction
    }
  }, [isDarkMode]);

  const openWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (prev[id]) {
        return { ...prev, [id]: { ...prev[id], isMinimized: false, zIndex: zIndexCounterRef.current } };
      }
      return { ...prev, [id]: { id, isMinimized: false, isMaximized: false, zIndex: zIndexCounterRef.current } };
    });
    zIndexCounterRef.current += 1;
    setFocusedWindowId(id);
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setFocusedWindowId((fwid) => (fwid === id ? null : fwid));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], isMinimized: true } };
    });
    setFocusedWindowId((fwid) => (fwid === id ? null : fwid));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], zIndex: zIndexCounterRef.current } };
    });
    zIndexCounterRef.current += 1;
    setFocusedWindowId(id);
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], isMaximized: !prev[id].isMaximized } };
    });
    setFocusedWindowId(id);
  }, []);

  const restoreWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], isMinimized: false, zIndex: zIndexCounterRef.current } };
    });
    zIndexCounterRef.current += 1;
    setFocusedWindowId(id);
  }, []);

  const minimizeAll = useCallback(() => {
    setWindows((prev) => {
      const next: Record<string, WindowState> = {};
      for (const [key, win] of Object.entries(prev)) {
        next[key] = { ...win, isMinimized: true };
      }
      return next;
    });
    setFocusedWindowId(null);
  }, []);

  const handleDockNavigate = useCallback(
    (id: string) => {
      let newFocus: string | null = id;

      setWindows((prev) => {
        if (prev[id]) {
          const win = prev[id];
          if (win.isMinimized) {
            return { ...prev, [id]: { ...win, isMinimized: false, zIndex: zIndexCounterRef.current } };
          } else if (focusedWindowId === id) {
            newFocus = null;
            return { ...prev, [id]: { ...win, isMinimized: true } };
          } else {
            return { ...prev, [id]: { ...win, zIndex: zIndexCounterRef.current } };
          }
        } else {
          return { ...prev, [id]: { id, isMinimized: false, isMaximized: false, zIndex: zIndexCounterRef.current } };
        }
      });

      setFocusedWindowId(newFocus);
      zIndexCounterRef.current += 1;
    },
    [focusedWindowId],
  );

  const contextValue = useMemo(
    () => ({
      windows,
      focusedWindowId,
      openWindow,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      focusWindow,
    }),
    [
      windows,
      focusedWindowId,
      openWindow,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      restoreWindow,
      focusWindow,
    ],
  );

  const hasActiveWindow = Object.values(windows).some((w) => !w.isMinimized);

  return (
    <WindowContext.Provider value={contextValue}>
      <div
        className="h-screen w-screen overflow-hidden relative bg-cover bg-center transition-colors duration-500"
        style={{ backgroundImage: `url('${isDarkMode ? "/image_dark.png" : "/image.png"}')` }}
      >
        <TopPanel
          isDarkMode={isDarkMode}
          toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          onLaunchApp={openWindow}
          onMinimizeAll={minimizeAll}
        />
        <Dock
          activeSection={focusedWindowId || ""}
          onNavigate={handleDockNavigate}
          openWindows={Object.keys(windows)}
          onClearDesktop={minimizeAll}
        />

        {hasActiveWindow && (
          <div className="absolute top-10 left-16 right-0 bottom-0 z-10 pointer-events-none">
            <div className="w-full h-full bg-background/30 backdrop-blur-sm" />
          </div>
        )}

        <main
          ref={desktopRef}
          className="absolute top-10 left-16 right-0 bottom-0 overflow-hidden pointer-events-none z-20"
        >
          <AnimatePresence>
            {Object.entries(windows).map(([id, state]) => {
              const Component = sections[id];
              if (!Component) return null;

              return (
                <DraggableWindow
                  key={id}
                  id={id}
                  state={state}
                  Component={Component}
                  desktopRef={desktopRef}
                  handleDockNavigate={handleDockNavigate}
                  focusWindow={focusWindow}
                />
              );
            })}
          </AnimatePresence>
        </main>
      </div>
    </WindowContext.Provider>
  );
};

export default Index;
