import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ParallaxMedia,
  RuleDraw,
  ScrollIlluminatedText,
  TextScramble,
  ZoomReveal,
} from "@/components/MotionPrimitives";
import { EDITORIAL_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const Manifesto = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ".manifesto-visual-col",
        { scale: 0.9, rotateZ: -1.6 },
        {
          scale: 1,
          rotateZ: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "center 45%",
            scrub: 1.1,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className="manifesto-section" aria-label="Engineering Thesis">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="00 / ARCHITECTURAL THESIS" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">SYSTEMS · INTERFACES · AI</span>
        </div>

        <div className="manifesto-grid">
          <div className="manifesto-copy-col">
            <ScrollIlluminatedText
              text="I engineer software from the system boundary outward—isolating untrusted code runtimes, enforcing access control inside the database, and shaping interfaces that feel effortless at 120 frames per second."
              italicWords={["system", "boundary", "effortless"]}
              className="manifesto-statement"
            />

            <motion.div
              className="manifesto-pillars-strip"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            >
              <div>
                <span>ALGORITHMS</span>
                <strong>700+ DSA · LC 1828</strong>
              </div>
              <div>
                <span>EXPERIENCE</span>
                <strong>TCS · Suproc · GA Digital</strong>
              </div>
              <div>
                <span>SYSTEMS &amp; AI</span>
                <strong>Docker · RLS · Ollama</strong>
              </div>
            </motion.div>
          </div>

          <div className="manifesto-visual-col">
            <ZoomReveal mode="iris" grayscaleTransition>
              <div className="manifesto-plate">
                <ParallaxMedia
                  src="/images/studio-abstract.jpg"
                  alt="Architectural sculptural composition symbolizing modular systems engineering"
                  aspect="4 / 5"
                  width={1024}
                  height={1024}
                  zoomScale={1.16}
                  yRange={22}
                />
                <div className="manifesto-plate-meta">
                  <span>CRAFT PLATE / SM-00</span>
                  <span>SYSTEMS ARCHITECTURE</span>
                </div>
              </div>
            </ZoomReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
