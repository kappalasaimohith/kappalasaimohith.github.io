import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pickSpring, useReducedMotion } from "@/motion";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";

/**
 * Custom Ubuntu-inspired geometric circle-of-friends 3-node SVG mark.
 */
const UbuntuCircleMark = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="ubuntu-svg-mark"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="7.4"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeDasharray="11 4.5"
    />
    <circle cx="12" cy="4.2" r="2.1" fill="#E95420" />
    <circle cx="5.2" cy="15.8" r="2.1" fill="#E95420" />
    <circle cx="18.8" cy="15.8" r="2.1" fill="#E95420" />
  </svg>
);

/**
 * Active UI Environment Switcher anchored at the right-bottom of the Footer.
 * Launches the Ubuntu Desktop UI (`src/ubuntu/`) with a smooth transition.
 */
const UbuntuSwitchButton = () => {
  const [hovered, setHovered] = useState(false);
  const tooltipId = useId();
  const reduceMotion = useReducedMotion();
  const { switchEnvironment } = usePortfolioEnvironment();
  const snappy = pickSpring("snappy", reduceMotion);

  return (
    <div
      className="ubuntu-switch-wrap is-footer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <motion.button
        type="button"
        className="ubuntu-switch-btn is-footer"
        aria-describedby={tooltipId}
        whileHover={reduceMotion ? undefined : { y: -1.5, scale: 1.015 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={snappy}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          switchEnvironment("ubuntu", {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        }}
        data-cursor="UBUNTU"
      >
        <span className="ubuntu-switch-icon">
          <UbuntuCircleMark />
        </span>
        <span className="ubuntu-switch-label">Ubuntu UI</span>
        <span className="ubuntu-os-pill">
          <span>OS</span>
          <ArrowUpRight size={10} aria-hidden="true" />
        </span>
      </motion.button>

      <AnimatePresence>
        {hovered && (
          <motion.div
            id={tooltipId}
            role="tooltip"
            className="ubuntu-tooltip is-footer"
            style={{ transformOrigin: "bottom right" }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.95 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
            transition={snappy}
          >
            <span className="ubuntu-tooltip-dot" aria-hidden="true" />
            <div>
              <strong>Switch to Ubuntu Desktop UI</strong>
              <small>Open the interactive draggable Ubuntu window experience.</small>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UbuntuSwitchButton;
