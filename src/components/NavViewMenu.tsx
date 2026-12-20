import { useEffect, useRef, useState } from "react";
import { ChevronDown, Eye, SlidersHorizontal, Sparkles, Terminal } from "lucide-react";
import { usePortfolioPreferences } from "@/motion";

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
  const { simpleView, toggleSimpleView, reduceMotion, toggleReduceMotion } =
    usePortfolioPreferences();
  const hasActiveMode = simpleView || reduceMotion;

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
      <button
        type="button"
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
        <ChevronDown
          size={12}
          aria-hidden="true"
          className={`header-view-chevron ${open ? "is-open" : ""}`}
        />
      </button>

      {open && (
        <div className="header-view-popover" role="menu" aria-label="View preferences">
          {!simpleView && (
            <button
              type="button"
              role="menuitem"
              className="header-view-item"
              onClick={handleOpenTerminal}
            >
              <span className="header-view-item-left">
                <Terminal size={13} aria-hidden="true" />
                <span>Interactive Terminal</span>
              </span>
              <kbd>`</kbd>
            </button>
          )}

          <button
            type="button"
            role="menuitemcheckbox"
            aria-checked={simpleView}
            className={`header-view-item ${simpleView ? "is-checked" : ""}`}
            onClick={toggleSimpleView}
          >
            <span className="header-view-item-left">
              <Eye size={13} aria-hidden="true" />
              <span>Simple view</span>
            </span>
            <span className="header-view-pill">{simpleView ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            role="menuitemcheckbox"
            aria-checked={reduceMotion}
            className={`header-view-item ${reduceMotion ? "is-checked" : ""}`}
            onClick={toggleReduceMotion}
          >
            <span className="header-view-item-left">
              <Sparkles size={13} aria-hidden="true" />
              <span>Reduce motion</span>
            </span>
            <span className="header-view-pill">{reduceMotion ? "ON" : "OFF"}</span>
          </button>
        </div>
      )}
    </div>
  );
};
