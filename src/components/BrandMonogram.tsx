import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/motion";

interface BrandMonogramProps {
  variant?: "mark" | "lockup" | "seal";
  animate?: boolean;
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Custom geometric SM® personal brand monogram for Sai Mohith Kappala.
 * Combines a stepped architectural 'S' and precision 'M' inside a calibrated frame.
 */
export const BrandMonogram = ({
  variant = "mark",
  animate = false,
  showDescriptor = false,
  className = "",
}: BrandMonogramProps) => {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animate && !reduceMotion;

  const glyph = (
    <svg
      viewBox="0 0 44 36"
      fill="none"
      className="sm-svg-mark"
      aria-hidden="true"
    >
      {/* Calibrated architectural frame corners */}
      <path
        d="M1 8V1H8M36 1H43V8M1 28V35H8M36 35H43V28"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      {/* Stepped geometric S */}
      <motion.path
        d="M16.5 11H9.5V17.5H16.5V25H8.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
      />
      {/* Interlocking precision M */}
      <motion.path
        d="M21 25V11L27.5 19.5L34 11V25"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={shouldAnimate ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.82, delay: 0.14, ease: EDITORIAL_EASE }}
      />
      {/* Signature signal registration node */}
      <motion.circle
        cx="38"
        cy="9"
        r="2.4"
        fill="var(--accent)"
        initial={shouldAnimate ? { scale: 0, opacity: 0 } : false}
        animate={shouldAnimate ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.35, delay: 0.65, ease: EDITORIAL_EASE }}
      />
    </svg>
  );

  if (variant === "mark") {
    return <span className={`sm-brand-mark ${className}`}>{glyph}</span>;
  }

  if (variant === "seal") {
    return (
      <span className={`sm-brand-seal ${className}`} aria-hidden="true">
        {glyph}
        <span className="sm-seal-text">SM® / SAI MOHITH KAPPALA</span>
      </span>
    );
  }

  return (
    <span className={`sm-brand-lockup ${className}`}>
      {glyph}
      <span className="brand-monogram">
        SM<sup>®</sup>
      </span>
      {showDescriptor && (
        <span className="brand-descriptor">SAI MOHITH KAPPALA</span>
      )}
    </span>
  );
};

export default BrandMonogram;
