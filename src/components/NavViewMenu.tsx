import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Eye, SlidersHorizontal, Sparkles, Terminal } from "lucide-react";
import { pickSpring, usePortfolioPreferences, useReducedMotion } from "@/motion";
import { FluidButton } from "@/components/FluidControls";

interface NavViewMenuProps {
  onOpenTerminal?: () => void;
}

/**
 * Compact header popover consolidating viewport preferences (Simple view,
 * Reduce motion) and the global terminal shortcut so the primary navbar
 * stays uncrowded across all laptop and desktop widths.
 */
export const NavViewMenu = ({ onOpenTerminal }: NavViewMenuProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const {
    simpleView,
    toggleSimpleView,
    reduceMotion: manualReduceMotion,
    toggleReduceMotion,
  } = usePortfolioPreferences();
  const hasActiveMode = simpleView || manualReduceMotion;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleOpenTerminal = () => {
    setOpen(false);
    if (onOpenTerminal) {
      onOpenTerminal();
    } else {
      window.dispatchEvent(new CustomEvent("sm-open-terminal"));
    }
  };

  return (
    <div className="header-view-menu" ref={rootRef}>
      <FluidButton
        type="button"
        magnetic={0.1}
        hoverLift={-1}
        className={`header-view-btn ${open || hasActiveMode ? "is-active" : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="View preferences and terminal"
        title="View options, Simple view & Reduce motion"
        data-cursor="VIEW"
      >
        <SlidersHorizontal size={13} aria-hidden="true" />
        <span className="header-view-label">VIEW</span>
        {hasActiveMode && <span className="header-view-dot" aria-hidden="true" />}
        <motion.span
          className="header-view-chevron"
          animate={{ rotate: open ? 180 : 0 }}
          transition={pickSpring("snappy", reduceMotion)}
          aria-hidden="true"
        >
          <ChevronDown size={12} />
        </motion.span>
      </FluidButton>

      <AnimatePresence>
        {open && (
          <motion.div
            className="header-view-popover"
            role="menu"
            aria-label="View preferences"
            style={{ transformOrigin: "top right" }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -6 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -4 }}
            transition={pickSpring("snappy", reduceMotion)}
          >
            {!simpleView && (
              <motion.button
                type="button"
                role="menuitem"
                className="header-view-item"
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={handleOpenTerminal}
              >
                <span className="header-view-item-left">
                  <Terminal size={13} aria-hidden="true" />
                  <span>Interactive Terminal</span>
                </span>
                <kbd>`</kbd>
              </motion.button>
            )}

            <motion.button
              type="button"
              role="menuitemcheckbox"
              aria-checked={simpleView}
              className={`header-view-item ${simpleView ? "is-checked" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={toggleSimpleView}
            >
              <span className="header-view-item-left">
                <Eye size={13} aria-hidden="true" />
                <span>Simple view</span>
              </span>
              <span className="header-view-pill">{simpleView ? "ON" : "OFF"}</span>
            </motion.button>

            <motion.button
              type="button"
              role="menuitemcheckbox"
              aria-checked={manualReduceMotion}
              className={`header-view-item ${manualReduceMotion ? "is-checked" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={toggleReduceMotion}
            >
              <span className="header-view-item-left">
                <Sparkles size={13} aria-hidden="true" />
                <span>Reduce motion</span>
              </span>
              <span className="header-view-pill">{manualReduceMotion ? "ON" : "OFF"}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
