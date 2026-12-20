import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import BrandMonogram from "@/components/BrandMonogram";
import { usePortfolioPreferences } from "@/motion";

gsap.registerPlugin(ScrollTrigger);

const INTRO_SESSION_KEY = "sm-portfolio-intro-seen";

const shouldSkipCurtainOnBoot = () => {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    if (window.localStorage.getItem("sm-reduce-motion") === "true") return true;
  } catch {
    // ignore storage errors
  }
  // Never block mobile / coarse-pointer / data-saver first paint with a fullscreen curtain
  if (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches) return true;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return true;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return true;
  }
};

const CinematicSystem = () => {
  const [showIntro, setShowIntro] = useState(() => !shouldSkipCurtainOnBoot());

  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const curtainNumRef = useRef<HTMLElement>(null);
  const curtainFillRef = useRef<HTMLDivElement>(null);
  const curtainStatusRef = useRef<HTMLDivElement>(null);

  const { reduceMotion } = usePortfolioPreferences();

  // Silky Lenis + GSAP ScrollTrigger synchronization (desktop fine-pointer only; native scroll on mobile)
  useEffect(() => {
    const useLenis =
      !reduceMotion &&
      window.innerWidth >= 900 &&
      !window.matchMedia("(pointer: coarse)").matches;

    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis: Lenis | null = null;
    let rafTicker: ((time: number) => void) | null = null;

    if (useLenis) {
      lenis = new Lenis({
        lerp: 0.14,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -78 },
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const onCustomScroll = (event: Event) => {
      const custom = event as CustomEvent<{ target: string | number; offset?: number }>;
      if (!custom.detail) return;
      const { target, offset = -78 } = custom.detail;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: typeof target === "number" ? 0 : offset,
          duration: 0.82,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: reduceMotion ? "auto" : "smooth" });
      } else {
        const el = document.querySelector<HTMLElement>(target);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        }
      }
    };

    window.addEventListener("lenis-scroll-to", onCustomScroll);

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.12,
          },
        });
      }
    });

    return () => {
      window.removeEventListener("lenis-scroll-to", onCustomScroll);
      ctx.revert();
      if (lenis) lenis.destroy();
      if (rafTicker) gsap.ticker.remove(rafTicker);
    };
  }, [reduceMotion]);

  // Snappy, non-font-blocking opening curtain sequence (desktop first visit only)
  useEffect(() => {
    if (!showIntro) return;
    let active = true;
    const counter = { val: 0 };

    const dismiss = () => {
      if (!active) return;
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Ignore storage restriction
      }
      setShowIntro(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    const tween = gsap.to(counter, {
      val: 100,
      duration: 0.34,
      ease: "power3.inOut",
      onUpdate: () => {
        if (!active) return;
        const rounded = Math.round(counter.val);
        if (curtainNumRef.current) {
          curtainNumRef.current.textContent = String(rounded).padStart(3, "0");
        }
        if (curtainFillRef.current) {
          curtainFillRef.current.style.transform = `scaleX(${rounded / 100})`;
        }
        if (curtainStatusRef.current) {
          curtainStatusRef.current.setAttribute("aria-label", `Loading portfolio ${rounded}%`);
        }
      },
      onComplete: () => {
        if (!active) return;
        try {
          window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        } catch {
          // Ignore storage restriction
        }
        const preloader = document.querySelector<HTMLElement>(".kinetic-curtain");
        if (!preloader) {
          setShowIntro(false);
          return;
        }
        gsap
          .timeline({
            onComplete: () => {
              if (active) setShowIntro(false);
            },
          })
          .to(".kinetic-curtain-inner", {
            y: -12,
            opacity: 0,
            duration: 0.16,
            ease: "power2.in",
          })
          .to(
            preloader,
            {
              clipPath: "inset(0 0 100% 0)",
              duration: 0.38,
              ease: "power4.inOut",
            },
            "-=0.04",
          );
      },
    });

    const safety = window.setTimeout(dismiss, 1400);

    return () => {
      active = false;
      tween.kill();
      window.clearTimeout(safety);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showIntro]);

  // Contextual custom cursor + delegated magnetic pull (fine pointers only)
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduceMotion) return;

    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    if (!cursor || !dot) return;

    const moveX = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3.out" });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.06, ease: "none" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.06, ease: "none" });

    let visible = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        cursor.classList.add("is-visible");
        dot.classList.add("is-visible");
      }
      moveX(e.clientX);
      moveY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target as HTMLElement | null;
      const magnetic = target?.closest<HTMLElement>("[data-magnetic]");
      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        const strength = Number(magnetic.dataset.magnetic) || 0.2;
        const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
        gsap.to(magnetic, {
          x: offsetX,
          y: offsetY,
          duration: 0.26,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>("[data-cursor], a, button, input");
      if (!interactive) return;

      const customLabel = interactive.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (customLabel) {
        cursor.dataset.label = customLabel;
        cursor.classList.add("is-active", "has-label");
      } else if (interactive.matches("input, textarea")) {
        cursor.dataset.label = "TYPE";
        cursor.classList.add("is-active", "has-label");
      } else {
        delete cursor.dataset.label;
        cursor.classList.add("is-active");
        cursor.classList.remove("has-label");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      if (!target) return;

      const leftMagnetic = target.closest<HTMLElement>("[data-magnetic]");
      if (leftMagnetic && (!related || !leftMagnetic.contains(related))) {
        gsap.to(leftMagnetic, {
          x: 0,
          y: 0,
          duration: 0.32,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      const leftInteractive = target.closest<HTMLElement>("[data-cursor], a, button, input");
      if (leftInteractive && (!related || !leftInteractive.contains(related))) {
        cursor.classList.remove("is-active", "has-label");
        delete cursor.dataset.label;
      }
    };

    const onMouseLeaveWindow = () => {
      visible = false;
      cursor.classList.remove("is-visible", "is-active", "has-label");
      dot.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.documentElement.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, [reduceMotion]);

  return (
    <>
      <div className="scroll-rail" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-rail-bar" />
      </div>

      {showIntro && (
        <div
          ref={curtainStatusRef}
          className="kinetic-curtain"
          role="status"
          aria-label="Loading portfolio"
          onClick={() => setShowIntro(false)}
          title="Click or press Escape to skip"
        >
          <div className="kinetic-curtain-grid" aria-hidden="true" />
          <div className="kinetic-curtain-inner">
            <div className="curtain-monogram" aria-hidden="true">
              <BrandMonogram variant="mark" animate className="curtain-svg-mark" />
            </div>
            <div className="curtain-meta">
              <span>SAI MOHITH KAPPALA</span>
              <b>
                <span ref={curtainNumRef}>000</span>
                <sup>%</sup>
              </b>
            </div>
            <div className="curtain-bar" aria-hidden="true">
              <div ref={curtainFillRef} style={{ transform: "scaleX(0)" }} />
            </div>
          </div>
        </div>
      )}

      <div ref={cursorRef} className="contextual-cursor" aria-hidden="true">
        <span className="contextual-cursor-ring" />
      </div>
      <div ref={cursorDotRef} className="contextual-cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CinematicSystem;
