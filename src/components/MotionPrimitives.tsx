import { ReactNode, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { EDITORIAL_EASE, MOTION_DUR } from "@/lib/motion";

/* ==========================================================================
   SPLIT TEXT — CHARACTER / WORD / LINE KINETIC REVEALS WITH PERSPECTIVE
   ========================================================================== */

interface SplitTextProps {
  text: string;
  mode?: "chars" | "words";
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  italicWords?: string[];
  onViewport?: boolean;
  zoom?: boolean;
}

export const SplitText = ({
  text,
  mode = "words",
  className = "",
  delay = 0,
  stagger = 0.05,
  as = "span",
  italicWords = [],
  onViewport = false,
  zoom = false,
}: SplitTextProps) => {
  const reduceMotion = useReducedMotion();
  const Tag = as;
  const tokens = mode === "chars" ? text.split("") : text.split(" ");

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={`split-text-root ${className}`} aria-label={text}>
      {tokens.map((token, idx) => {
        const isSpace = token === " ";
        const isItalic =
          mode === "words" &&
          italicWords.some(
            (w) => token.toLowerCase().replace(/[.,!?—–]/g, "") === w.toLowerCase(),
          );

        return (
          <span key={`${token}-${idx}`} className="split-mask" aria-hidden="true">
            <motion.span
              className={`split-token ${isItalic ? "editorial-italic" : ""}`}
              initial={{
                y: "112%",
                rotateX: mode === "chars" ? -32 : -12,
                skewY: mode === "chars" ? 4 : 2,
                scale: zoom ? 1.18 : 1,
                opacity: 0.25,
              }}
              {...(onViewport
                ? {
                    whileInView: {
                      y: "0%",
                      rotateX: 0,
                      skewY: 0,
                      scale: 1,
                      opacity: 1,
                    },
                    viewport: { once: true, amount: 0.2 },
                  }
                : {
                    animate: {
                      y: "0%",
                      rotateX: 0,
                      skewY: 0,
                      scale: 1,
                      opacity: 1,
                    },
                  })}
              transition={{
                duration: mode === "chars" ? 0.88 : 0.96,
                delay: delay + idx * stagger,
                ease: EDITORIAL_EASE,
              }}
            >
              {isSpace ? "\u00A0" : token}
            </motion.span>
            {mode === "words" && idx < tokens.length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </Tag>
  );
};

/* ==========================================================================
   TEXT SCRAMBLE — TECHNICAL COORDINATE & KICKER DECODE EFFECT
   ========================================================================== */

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·+";

interface TextScrambleProps {
  text: string;
  className?: string;
  trigger?: "mount" | "view" | "hover";
  durationMs?: number;
}

export const TextScramble = ({
  text,
  className = "",
  trigger = "view",
  durationMs = 520,
}: TextScrambleProps) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runScramble = () => {
    if (reduceMotion) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    const start = performance.now();

    const frame = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const revealedCount = Math.floor(progress * text.length);

      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || ch === "/" || ch === "·") {
          out += ch;
        } else if (i < revealedCount) {
          out += ch;
        } else {
          out += SCRAMBLE_GLYPHS[(i + Math.floor(elapsed / 42)) % SCRAMBLE_GLYPHS.length];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(frame);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = window.requestAnimationFrame(frame);
  };

  useEffect(() => {
    if (trigger === "mount") runScramble();
    if (trigger === "view" && inView) runScramble();
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text, trigger]);

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={trigger === "hover" ? runScramble : undefined}
      aria-label={text}
    >
      {display}
    </span>
  );
};

/* ==========================================================================
   KINETIC ROLE ROTATOR — 3D VERTICAL PERSPECTIVE FLIP
   ========================================================================== */

interface KineticRoleRotatorProps {
  roles: string[];
  intervalMs?: number;
  className?: string;
}

export const KineticRoleRotator = ({
  roles,
  intervalMs = 3100,
  className = "",
}: KineticRoleRotatorProps) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [roles.length, intervalMs, reduceMotion]);

  if (reduceMotion) {
    return <span className={className}>{roles[0]}</span>;
  }

  return (
    <span className={`kinetic-role-viewport ${className}`} style={{ perspective: 800 }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          className="kinetic-role-item"
          initial={{ y: "85%", rotateX: -65, opacity: 0 }}
          animate={{ y: "0%", rotateX: 0, opacity: 1 }}
          exit={{ y: "-85%", rotateX: 65, opacity: 0 }}
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* ==========================================================================
   ZOOM REVEAL & PARALLAX MEDIA — CAMERA PUSH-IN, IRIS CROP & COLOR AWAKENING
   ========================================================================== */

interface ZoomRevealProps {
  children: ReactNode;
  className?: string;
  mode?: "zoom-out" | "zoom-in" | "iris";
  delay?: number;
  grayscaleTransition?: boolean;
}

export const ZoomReveal = ({
  children,
  className = "",
  mode = "zoom-out",
  delay = 0,
  grayscaleTransition = false,
}: ZoomRevealProps) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialScale = mode === "zoom-out" ? 1.16 : mode === "zoom-in" ? 0.86 : 1.08;
  const initialClip =
    mode === "iris"
      ? "circle(18% at 50% 50%)"
      : "inset(10% 8% 10% 8% round 14px)";
  const finalClip =
    mode === "iris"
      ? "circle(100% at 50% 50%)"
      : "inset(0% 0% 0% 0% round 12px)";

  return (
    <motion.div
      className={`zoom-reveal-wrap ${className}`}
      initial={{
        scale: initialScale,
        clipPath: initialClip,
        opacity: 0.55,
        filter: grayscaleTransition ? "grayscale(1) contrast(1.06)" : "none",
      }}
      whileInView={{
        scale: 1,
        clipPath: finalClip,
        opacity: 1,
        filter: grayscaleTransition ? "grayscale(0) contrast(1)" : "none",
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 1.08, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxMediaProps {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  zoomScale?: number;
  yRange?: number;
  priority?: boolean;
}

export const ParallaxMedia = ({
  src,
  alt,
  className = "",
  aspect = "16 / 9",
  zoomScale = 1.18,
  yRange = 28,
  priority = false,
}: ParallaxMediaProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-yRange, yRange]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [zoomScale, 1.03, zoomScale - 0.04]);

  return (
    <div
      ref={containerRef}
      className={`parallax-media-frame ${className}`}
      style={{ aspectRatio: aspect }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="parallax-media-img"
        style={reduceMotion ? undefined : { y, scale }}
      />
    </div>
  );
};

/* ==========================================================================
   SCROLL-ILLUMINATED EDITORIAL MANIFESTO TEXT
   ========================================================================== */

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isItalic?: boolean;
}

const ScrollWord = ({ word, progress, range, isItalic }: ScrollWordProps) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span
      className={`manifesto-word ${isItalic ? "editorial-italic" : ""}`}
      style={{ opacity, y }}
    >
      {word}{" "}
    </motion.span>
  );
};

interface ScrollIlluminatedTextProps {
  text: string;
  italicWords?: string[];
  className?: string;
}

export const ScrollIlluminatedText = ({
  text,
  italicWords = [],
  className = "",
}: ScrollIlluminatedTextProps) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "center 45%"],
  });

  if (reduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 2.4 / words.length);
        const isItalic = italicWords.some(
          (w) => word.toLowerCase().replace(/[.,!?—–]/g, "") === w.toLowerCase(),
        );
        return (
          <ScrollWord
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            isItalic={isItalic}
          />
        );
      })}
    </p>
  );
};

/* ==========================================================================
   RULE DRAW, CLIP REVEAL & TILT SPOTLIGHT
   ========================================================================== */

interface RuleDrawProps {
  className?: string;
  delay?: number;
}

export const RuleDraw = ({ className = "section-rule", delay = 0 }: RuleDrawProps) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      className={className}
      aria-hidden="true"
      initial={reduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.05, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left center" }}
    />
  );
};

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "center";
  delay?: number;
}

export const ClipReveal = ({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: ClipRevealProps) => {
  const reduceMotion = useReducedMotion();

  const initialClip =
    direction === "left"
      ? "inset(0 100% 0 0 round 12px)"
      : direction === "center"
        ? "inset(10% 6% 10% 6% round 12px)"
        : "inset(100% 0 0 0 round 12px)";

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        clipPath: initialClip,
        y: direction === "up" ? 18 : 0,
        scale: direction === "center" ? 0.96 : 1,
      }}
      whileInView={{
        clipPath: "inset(0% 0% 0% 0% round 12px)",
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 1.04, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
};

interface TiltSpotlightProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export const TiltSpotlight = ({
  children,
  className = "",
  intensity = 3.6,
}: TiltSpotlightProps) => {
  const reduceMotion = useReducedMotion();
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-1, 1], [intensity, -intensity]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(normX, [-1, 1], [-intensity, intensity]), {
    stiffness: 180,
    damping: 24,
  });
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 200, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, var(--accent-soft), transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    normX.set(px * 2 - 1);
    normY.set(py * 2 - 1);
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
  };

  const handleLeave = () => {
    normX.set(0);
    normY.set(0);
    spotOpacity.set(0);
  };

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`tilt-spotlight-wrap ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1150,
      }}
    >
      <motion.div
        className="tilt-spotlight-glow"
        aria-hidden="true"
        style={{
          background: spotlightBg,
          opacity: smoothSpotOpacity,
        }}
      />
      {children}
    </motion.div>
  );
};

/* ==========================================================================
   VELOCITY MARQUEE — SCROLL-SPEED & SKEW REACTIVE TICKER
   ========================================================================== */

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
  variant?: "primary" | "subtle";
}

export const VelocityMarquee = ({
  items,
  baseVelocity = -3.4,
  variant = "primary",
}: VelocityMarqueeProps) => {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 55, stiffness: 260 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1500], [0, 1.45], { clamp: true });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [3.5, 0, -3.5], { clamp: true });

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const rawVel = scrollVelocity.get();
    if (rawVel < -40) directionFactor.current = -1;
    else if (rawVel > 40) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get());
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    else if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  const row = (
    <div className="marquee-group">
      {items.map((item, idx) => (
        <span key={`${item}-${idx}`} className="marquee-item">
          <span>{item}</span>
          <i className="marquee-sep" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`velocity-marquee is-${variant}`} aria-hidden="true">
      <motion.div
        className="marquee-track"
        style={reduceMotion ? undefined : { x, skewX }}
      >
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
};

/* ==========================================================================
   ROUTE PAGE — TRANSFORM-FREE WRAPPER + ARCHITECTURAL VEIL WIPE
   ========================================================================== */

export const RoutePage = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: MOTION_DUR.fast + 0.08, ease: EDITORIAL_EASE }}
    >
      {!reduceMotion && (
        <motion.div
          className="route-transition-veil"
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
        />
      )}
      {children}
    </motion.div>
  );
};
