import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education, experiences } from "@/components/data/data";
import { RuleDraw, SplitText, TextScramble } from "@/components/MotionPrimitives";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const [selected, setSelected] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const gentleSpring = pickSpring("gentle", reduceMotion);
  const snappySpring = pickSpring("snappy", reduceMotion);
  const current = experiences[selected];

  // Sequential vertical timeline choreography (distinct spine draw + stepped entrance)
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const ledger = sectionRef.current?.querySelector<HTMLElement>(".experience-ledger");
      if (!ledger) return;

      gsap.fromTo(
        ".timeline-track",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ledger,
            start: "top 86%",
            end: "top 34%",
            scrub: 0.9,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="03 / EXPERIENCE & EDUCATION" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">2021 — PRESENT</span>
        </div>

        <div className="experience-header">
          <h2 className="section-display-title">
            <SplitText
              text="Production work that"
              mode="words"
              onViewport
              stagger={0.045}
            />
            <br />
            <SplitText
              text="shaped how I ship."
              mode="words"
              onViewport
              delay={0.16}
              italicWords={["how", "I", "ship"]}
              stagger={0.045}
            />
          </h2>
          <motion.p
            className="experience-aside"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={gentleSpring}
          >
            ASE (Windows Administrator) at Tata Consultancy Services, preceded by engineering
            internships in local LLM inference &amp; AI pipelines and full-stack recruitment systems—grounded
            in a Computer Science degree from JNTUGV.
          </motion.p>
        </div>

        <div className="experience-ledger">
          <div className="experience-timeline" role="tablist" aria-label="Experience roles">
            <div className="timeline-track" aria-hidden="true">
              <motion.div
                className="timeline-fill"
                animate={{ scaleY: (selected + 1) / experiences.length }}
                transition={smoothSpring}
              />
            </div>

            {experiences.map((exp, index) => {
              const isSelected = selected === index;
              return (
                <motion.button
                  key={exp.jobTitle}
                  type="button"
                  id={`exp-tab-${index}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="exp-detail-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`timeline-item ${isSelected ? "is-active" : ""}`}
                  initial={reduceMotion ? false : { x: -12, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    ...smoothSpring,
                    delay: reduceMotion ? 0 : index * FLUID_STAGGER.fast,
                  }}
                  onClick={() => setSelected(index)}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                    e.preventDefault();
                    const next =
                      (index + (e.key === "ArrowDown" ? 1 : experiences.length - 1)) %
                      experiences.length;
                    setSelected(next);
                    document.getElementById(`exp-tab-${next}`)?.focus();
                  }}
                  data-cursor="SELECT"
                >
                  <span className="timeline-index">0{index + 1}</span>
                  <div className="timeline-meta">
                    <span className="timeline-duration">
                      {exp.duration} · {exp.location}
                    </span>
                    <strong className="timeline-company">{exp.company}</strong>
                    <span className="timeline-role">{exp.jobTitle}</span>
                  </div>
                  <ArrowUpRight className="timeline-arrow" size={16} aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>

          <div className="experience-stage">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.jobTitle}
                id="exp-detail-panel"
                role="tabpanel"
                aria-labelledby={`exp-tab-${selected}`}
                className="experience-panel"
                initial={reduceMotion ? false : { opacity: 0, x: 10, scale: 0.988 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.14 } }}
                transition={smoothSpring}
              >
                <div className="panel-header-row">
                  <span className="panel-badge">ROLE 0{selected + 1}</span>
                  <span className="panel-period">
                    <MapPin size={11} aria-hidden="true" /> {current.location} · {current.duration}
                  </span>
                </div>

                <h3 className="panel-role-title">{current.jobTitle}</h3>
                <p className="panel-company">{current.company}</p>

                <ul className="panel-contributions">
                  {current.description.map((bullet, bIdx) => (
                    <motion.li
                      key={bullet}
                      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        ...snappySpring,
                        delay: reduceMotion ? 0 : bIdx * FLUID_STAGGER.fast,
                      }}
                    >
                      <span className="contribution-dot" aria-hidden="true" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="panel-tech-row">
                  <span className="panel-tech-label">STACK APPLIED</span>
                  <div className="panel-tech-tags">
                    {current.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Academic Background Ledger (Verified from Resume) */}
        <div id="education" className="education-ledger">
          <div className="education-ledger-head">
            <span className="archive-kicker">
              <GraduationCap size={14} aria-hidden="true" />
              <span>EDUCATION &amp; ACADEMIC TIMELINE</span>
            </span>
            <span className="section-meta-tag">VERIFIED CREDENTIALS</span>
          </div>

          <div className="education-grid">
            {education.map((edu, idx) => (
              <motion.article
                key={edu.institution}
                className="education-card"
                initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  ...smoothSpring,
                  delay: reduceMotion ? 0 : idx * FLUID_STAGGER.items,
                }}
              >
                <div className="edu-top-row">
                  <span className="edu-period">{edu.duration}</span>
                  <span className="edu-score-pill">
                    {edu.scoreLabel}: <strong>{edu.scoreValue}</strong>
                  </span>
                </div>
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
