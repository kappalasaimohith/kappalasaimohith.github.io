import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { pickSpring, useMagnetic, useReducedMotion } from "@/motion";

interface FluidButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children: ReactNode;
  magnetic?: number;
  hoverLift?: number;
}

/**
 * Tactile spring button with optional pointer-magnetic pull and crisp haptic press (`scale: 0.97`).
 */
export const FluidButton = ({
  children,
  magnetic = 0.16,
  hoverLift = -1.5,
  className = "",
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: FluidButtonProps) => {
  const reduceMotion = useReducedMotion();
  const mag = useMagnetic(magnetic);

  return (
    <motion.button
      className={className}
      style={
        reduceMotion || !magnetic
          ? style
          : { ...mag.style, ...style }
      }
      whileHover={reduceMotion ? undefined : { y: hoverLift, scale: 1.015 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={pickSpring("snappy", reduceMotion)}
      onPointerMove={(e) => {
        if (magnetic) mag.handlers.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        if (magnetic) mag.handlers.onPointerLeave();
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </motion.button>
  );
};

interface FluidAnchorProps extends Omit<HTMLMotionProps<"a">, "ref"> {
  children: ReactNode;
  magnetic?: number;
  hoverLift?: number;
}

/**
 * Tactile spring anchor button (`motion.a`) with interruptible magnetic pull and haptic press.
 */
export const FluidAnchor = ({
  children,
  magnetic = 0.18,
  hoverLift = -1.5,
  className = "",
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: FluidAnchorProps) => {
  const reduceMotion = useReducedMotion();
  const mag = useMagnetic(magnetic);

  return (
    <motion.a
      className={className}
      style={
        reduceMotion || !magnetic
          ? style
          : { ...mag.style, ...style }
      }
      whileHover={reduceMotion ? undefined : { y: hoverLift, scale: 1.015 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={pickSpring("snappy", reduceMotion)}
      onPointerMove={(e) => {
        if (magnetic) mag.handlers.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        if (magnetic) mag.handlers.onPointerLeave();
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </motion.a>
  );
};

interface ThemeMorphIconProps {
  theme: "dark" | "light";
  size?: number;
}

/**
 * Interruptible morphing SVG sun <-> crescent moon icon powered by SPRINGS.snappy.
 */
export const ThemeMorphIcon = ({ theme, size = 15 }: ThemeMorphIconProps) => {
  const reduceMotion = useReducedMotion();
  const isLight = theme === "light";
  const transition = pickSpring("snappy", reduceMotion);
  const maskId = "theme-moon-mask";

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={{ rotate: isLight ? 36 : 90 }}
      transition={transition}
      style={{ overflow: "visible" }}
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            cx="12"
            cy="12"
            r="6"
            fill="black"
            initial={false}
            animate={{
              cx: isLight ? 16.5 : 27,
              cy: isLight ? 7.5 : 2,
              r: isLight ? 5.5 : 0.1,
            }}
            transition={transition}
          />
        </mask>
      </defs>

      <motion.circle
        cx="12"
        cy="12"
        fill="currentColor"
        stroke="none"
        mask={`url(#${maskId})`}
        initial={false}
        animate={{ r: isLight ? 8.2 : 5 }}
        transition={transition}
      />

      <motion.g
        stroke="currentColor"
        initial={false}
        animate={{
          opacity: isLight ? 0 : 1,
          scale: isLight ? 0.35 : 1,
        }}
        transition={transition}
        style={{ transformOrigin: "12px 12px" }}
      >
        <line x1="12" y1="2" x2="12" y2="4.2" />
        <line x1="12" y1="19.8" x2="12" y2="22" />
        <line x1="4.93" y1="4.93" x2="6.49" y2="6.49" />
        <line x1="17.51" y1="17.51" x2="19.07" y2="19.07" />
        <line x1="2" y1="12" x2="4.2" y2="12" />
        <line x1="19.8" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="19.07" x2="6.49" y2="17.51" />
        <line x1="17.51" y1="6.49" x2="19.07" y2="4.93" />
      </motion.g>
    </motion.svg>
  );
};
