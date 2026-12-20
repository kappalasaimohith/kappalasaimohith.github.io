import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Expand,
  Globe,
  Lock,
  Monitor,
  RotateCw,
  ShieldAlert,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/motion";

interface LiveWebsitePreviewProps {
  title: string;
  url: string;
  embeddable?: boolean;
  isSelf?: boolean;
  fallbackImage?: string;
  onFallbackInteractive?: () => void;
  height?: number;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 720;

const LiveWebsitePreview = ({
  title,
  url,
  embeddable = true,
  isSelf = false,
  fallbackImage,
  onFallbackInteractive,
}: LiveWebsitePreviewProps) => {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [reloadNonce, setReloadNonce] = useState(0);
  const [loading, setLoading] = useState(true);
  const [slowNotice, setSlowNotice] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);
  const reduceMotion = useReducedMotion();

  const displayHost = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  // Dynamically measure container width to scale 1280x720 desktop sites proportionally
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(device === "desktop" ? w / DESKTOP_WIDTH : Math.min(1, w / 420));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [device, fullscreen]);

  // Reset loading state whenever URL/reload changes
  useEffect(() => {
    if (!embeddable || isSelf) return;
    setLoading(true);
    setSlowNotice(false);
    const timer = window.setTimeout(() => setSlowNotice(true), 6500);
    return () => window.clearTimeout(timer);
  }, [url, reloadNonce, embeddable, isSelf]);

  // Lock body scroll and listen for Escape when fullscreen modal is open
  useEffect(() => {
    if (!fullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreen]);

  const renderBrowserBody = (inModal = false) => {
    if (isSelf) {
      return (
        <div className="live-fallback-card">
          <Globe size={22} className="live-fallback-icon" aria-hidden="true" />
          <strong>You are viewing this live application</strong>
          <p>
            Recursive iframe embedding is disabled to prevent infinite nested windows. Open in a
            fresh tab if you’d like to inspect it separately.
          </p>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            data-cursor="LIVE"
          >
            <span>Open in new tab</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      );
    }

    if (!embeddable) {
      return (
        <div className="live-restricted-card">
          {fallbackImage && (
            <img src={fallbackImage} alt="" aria-hidden="true" className="live-restricted-bg" />
          )}
          <div className="live-restricted-content">
            <span className="live-restricted-badge">
              <ShieldAlert size={13} aria-hidden="true" />
              <span>X-FRAME-OPTIONS: DENY</span>
            </span>
            <strong>Live deployment restricts iframe embedding</strong>
            <p>
              <code>{displayHost}</code> sets <code>X-Frame-Options: DENY</code> as a security
              policy. Launch the live deployment directly or switch to the interactive simulator.
            </p>
            <div className="live-restricted-actions">
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                data-cursor="LIVE"
              >
                <span>Open Live App</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              {onFallbackInteractive && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={onFallbackInteractive}
                >
                  <Terminal size={14} aria-hidden="true" />
                  <span>Interactive UI</span>
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    const iframeW = device === "desktop" ? DESKTOP_WIDTH : 390;
    const iframeH = device === "desktop" ? DESKTOP_HEIGHT : 700;

    return (
      <div
        ref={inModal ? undefined : stageRef}
        className={`live-stage ${device === "mobile" ? "is-mobile" : "is-desktop"} ${
          inModal ? "is-modal" : ""
        }`}
      >
        {loading && (
          <div className="live-loading-overlay" aria-live="polite">
            <div className="live-loading-bar" />
            <span>
              {slowNotice
                ? `Still waking up ${displayHost}…`
                : `Connecting to ${displayHost}…`}
            </span>
            {slowNotice && (
              <a href={url} target="_blank" rel="noreferrer" className="live-slow-link">
                Open directly <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        <div
          className={`live-iframe-scaler ${device === "mobile" ? "is-mobile" : ""}`}
          style={
            inModal
              ? {
                  width: device === "desktop" ? "100%" : "390px",
                  height: "100%",
                }
              : device === "desktop"
                ? {
                    width: `${iframeW}px`,
                    height: `${iframeH}px`,
                    transform: `scale(${scale})`,
                  }
                : {
                    width: `${iframeW}px`,
                    height: `${iframeH}px`,
                    transform: `scale(${Math.min(0.48, scale)})`,
                  }
          }
        >
          <iframe
            key={`${url}-${reloadNonce}`}
            src={url}
            title={`${title} live website preview`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
            referrerPolicy="no-referrer-when-downgrade"
            className={`live-iframe ${interactive || inModal ? "is-interactive" : ""}`}
            onLoad={() => setLoading(false)}
          />
        </div>

        {/* Click-to-interact shield inside cards so Lenis wheel scrolling is never hijacked */}
        {!inModal && !interactive && !loading && (
          <div className="live-interact-shield">
            <button
              type="button"
              className="live-interact-btn"
              onClick={() => setInteractive(true)}
              data-cursor="INTERACT"
            >
              <span>Click to interact with live site</span>
            </button>
            <button
              type="button"
              className="live-expand-pill"
              onClick={() => setFullscreen(true)}
              data-cursor="EXPAND"
            >
              <Expand size={12} aria-hidden="true" />
              <span>Fullscreen</span>
            </button>
          </div>
        )}

        {!inModal && interactive && (
          <button
            type="button"
            className="live-release-scroll"
            onClick={() => setInteractive(false)}
            title="Release mouse scroll back to page"
          >
            Release scroll
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="live-preview-shell">
        <div className="live-chrome-bar">
          <div className="live-url-pill" title={url}>
            <Lock size={11} aria-hidden="true" />
            <span>{displayHost}</span>
          </div>

          <div className="live-chrome-actions">
            {embeddable && !isSelf && (
              <>
                <button
                  type="button"
                  className={`live-icon-btn ${device === "desktop" ? "is-active" : ""}`}
                  onClick={() => setDevice("desktop")}
                  aria-label="Desktop preview viewport"
                  title="Desktop viewport"
                >
                  <Monitor size={12} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={`live-icon-btn ${device === "mobile" ? "is-active" : ""}`}
                  onClick={() => setDevice("mobile")}
                  aria-label="Mobile preview viewport"
                  title="Mobile viewport"
                >
                  <Smartphone size={12} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="live-icon-btn"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  aria-label="Reload live preview"
                  title="Reload"
                >
                  <RotateCw size={12} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="live-icon-btn"
                  onClick={() => setFullscreen(true)}
                  aria-label={`Open ${title} fullscreen preview`}
                  title="Fullscreen preview"
                >
                  <Expand size={12} aria-hidden="true" />
                </button>
              </>
            )}

            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="live-external-btn"
              aria-label={`Open ${title} in new tab`}
              data-cursor="OPEN"
            >
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {renderBrowserBody(false)}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {fullscreen && (
              <motion.div
                className="live-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={`${title} live application preview`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setFullscreen(false)}
              >
                <motion.div
                  className="live-modal-frame"
                  initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="live-chrome-bar is-modal">
                    <div className="live-url-pill">
                      <Lock size={12} aria-hidden="true" />
                      <span>{url}</span>
                    </div>

                    <div className="live-chrome-actions">
                      <button
                        type="button"
                        className={`live-icon-btn ${device === "desktop" ? "is-active" : ""}`}
                        onClick={() => setDevice("desktop")}
                        aria-label="Desktop viewport"
                      >
                        <Monitor size={13} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className={`live-icon-btn ${device === "mobile" ? "is-active" : ""}`}
                        onClick={() => setDevice("mobile")}
                        aria-label="Mobile viewport"
                      >
                        <Smartphone size={13} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="live-icon-btn"
                        onClick={() => setReloadNonce((n) => n + 1)}
                        aria-label="Reload preview"
                      >
                        <RotateCw size={13} aria-hidden="true" />
                      </button>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="live-external-btn"
                        aria-label="Open in new tab"
                      >
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        className="live-modal-close"
                        onClick={() => setFullscreen(false)}
                        aria-label="Close fullscreen live preview"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {renderBrowserBody(true)}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};

export default LiveWebsitePreview;
