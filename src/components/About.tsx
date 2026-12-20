import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements, chessProfile, codingProfiles } from "@/components/data/data";
import { fetchChessRatingsSafe, readCachedChessRatings } from "@/lib/chess";
import { ClipReveal, RuleDraw, SplitText, TextScramble, ZoomReveal } from "@/components/MotionPrimitives";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

const craftPillars = [
  {
    id: "01",
    title: "Think from the system boundary backward",
    subtitle: "Backend architecture, isolation, and failure modes first",
    detail:
      "Before polishing pixels, I ask where trust boundaries sit—whether that means spinning up isolated Docker containers for code execution or locking down queries with PostgreSQL Row Level Security.",
  },
  {
    id: "02",
    title: "Own the full stack end-to-end",
    subtitle: "Connecting React & TypeScript UX to reliable APIs",
    detail:
      "I enjoy seeing how every piece fits together: designing PostgreSQL or MongoDB schemas, writing clean Node.js or Django endpoints, and shaping responsive interfaces that stay fast under real data.",
  },
  {
    id: "03",
    title: "Practical AI & local model orchestration",
    subtitle: "From Gemini & DeepSeek APIs to local LLaMA 3.2B via Ollama",
    detail:
      "At Suproc I migrated lead scoring inference from OpenAI API to a local LLaMA 3.2B model (Ollama), and in Visitor Management System I paired the Gemini API with strict PostgreSQL RLS command validation.",
  },
  {
    id: "04",
    title: "Stay sharp through 700+ algorithmic problems & chess",
    subtitle: "LeetCode (Max 1828), Codeforces (Max 1173), and Linux tooling",
    detail:
      "Solving 700+ problems across LeetCode and Codeforces alongside exploring Linux, C++, CMake, and chess keeps my debugging instincts calm, methodical, and grounded in fundamentals.",
  },
];

const About = () => {
  const [activePillar, setActivePillar] = useState<string>("01");
  const [chessRatings, setChessRatings] = useState(() => readCachedChessRatings().ratings);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const gentleSpring = pickSpring("gentle", reduceMotion);
  const snappySpring = pickSpring("snappy", reduceMotion);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const controller = new AbortController();
    let triggered = false;

    const triggerFetch = () => {
      if (triggered) return;
      triggered = true;
      fetchChessRatingsSafe(controller.signal).then((next) => {
        if (next) setChessRatings(next);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          triggerFetch();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineProgress = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  // Split-panel scroll convergence (reversible in both scroll directions)
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const grid = sectionRef.current?.querySelector<HTMLElement>(".about-editorial-grid");
      if (!grid) return;

      gsap.fromTo(
        ".dossier-card",
        { y: 18 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 92%",
            end: "top 40%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".about-narrative-col",
        { y: 24, opacity: 0.65 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 92%",
            end: "top 40%",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="02 / ABOUT SAI MOHITH" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">MINDSET · CREDENTIALS · CRAFT</span>
        </div>

        <div className="about-hero-row">
          <h2 className="section-display-title">
            <SplitText
              text="Curious about systems."
              mode="words"
              onViewport
              italicWords={["systems"]}
              stagger={0.05}
            />
            <br />
            <SplitText
              text="Careful with craft."
              mode="words"
              onViewport
              delay={0.18}
              stagger={0.05}
            />
          </h2>
        </div>

        <div className="about-editorial-grid">
          <aside className="about-dossier">
            <div className="about-dossier-sticky">
              <ZoomReveal mode="zoom-out">
                <ClipReveal direction="center">
                  <div className="dossier-card">
                    <div className="dossier-progress-bar" aria-hidden="true">
                      <motion.div
                        className="dossier-progress-fill"
                        style={reduceMotion ? undefined : { scaleX: spineProgress }}
                      />
                    </div>
                    <div className="dossier-brand-row">
                      <span className="dossier-label">PROFILE / SM-01</span>
                      <BrandMonogram variant="mark" className="dossier-sm-mark" />
                    </div>
                    <p className="dossier-quote">
                      Sai Mohith Kappala.
                      <br />
                      B.Tech CSE · Builder.
                    </p>
                    <dl className="dossier-facts">
                      <div>
                        <dt>DEGREE</dt>
                        <dd>B.Tech in Computer Science · JNTUGV (2021–2025)</dd>
                      </div>
                      <div>
                        <dt>ENGINEERING FOCUS</dt>
                        <dd>Full-Stack, Backend Systems, Real-Time Web &amp; Local AI</dd>
                      </div>
                      <div>
                        <dt>COMPETITIVE DSA</dt>
                        <dd>700+ Problems · LeetCode 1828 · Codeforces 1173</dd>
                      </div>
                    </dl>

                    <div className="dossier-profiles">
                      {codingProfiles.map((prof) => (
                        <a
                          key={prof.label}
                          href={prof.href}
                          target="_blank"
                          rel="noreferrer"
                          className="dossier-profile-pill"
                          data-cursor="OPEN"
                        >
                          <span>{prof.label}</span>
                          <small>{prof.stat}</small>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      ))}
                      <a
                        href={chessProfile.href}
                        target="_blank"
                        rel="noreferrer"
                        className="dossier-profile-pill"
                        data-cursor="CHESS"
                      >
                        <span>Chess.com (@{chessProfile.username})</span>
                        <small>
                          Rapid {chessRatings.rapid} · Blitz {chessRatings.blitz}
                        </small>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </ClipReveal>
              </ZoomReveal>
            </div>
          </aside>

          <div className="about-narrative-col">
            <motion.p
              className="about-lead"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={gentleSpring}
            >
              I like understanding what happens underneath the interface—how containers isolate
              code, how database policies enforce trust, and how real-time state stays consistent
              when networks fail.
            </motion.p>

            <motion.div
              className="about-columns"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ ...gentleSpring, delay: reduceMotion ? 0 : FLUID_STAGGER.items }}
            >
              <p>
                As a Computer Science graduate from JNTUGV now administering enterprise Windows
                Server &amp; Active Directory environments at Tata Consultancy Services (TCS)—and
                building on software internships at Suproc (automated AI pipelines) and GA Digital
                Solutions (recruitment systems)—my work bridges infrastructure reliability, React
                &amp; TypeScript interfaces, Node.js &amp; Django APIs, PostgreSQL, WebSockets, and
                local LLaMA 3.2B inference via Ollama.
              </p>
              <p>
                Outside product engineering, I’ve solved 700+ algorithmic challenges across LeetCode
                and Codeforces, organized CRESENCE 2k24 for 80+ participants, explore Linux and shell
                tooling, and play chess. Learning by building—and debugging to root cause—drives how
                I grow.
              </p>
            </motion.div>

            {/* Verified Achievements Strip */}
            <div className="achievements-grid" aria-label="Verified achievements">
              {achievements.map((item, idx) => (
                <motion.article
                  key={item.title}
                  className="achievement-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    ...smoothSpring,
                    delay: reduceMotion ? 0 : idx * FLUID_STAGGER.fast,
                  }}
                >
                  <div className="achievement-top">
                    <span className="achievement-kicker">{item.kicker}</span>
                    <Award size={14} aria-hidden="true" />
                  </div>
                  <strong className="achievement-metric">{item.metric}</strong>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </motion.article>
              ))}
            </div>

            <div className="pillars-block">
              <div className="pillars-header">
                <span>ENGINEERING PRINCIPLES</span>
                <span>04 PILLARS</span>
              </div>

              <div className="pillars-list">
                {craftPillars.map((pillar, idx) => {
                  const isOpen = activePillar === pillar.id;
                  return (
                    <motion.div
                      key={pillar.id}
                      className={`pillar-item ${isOpen ? "is-open" : ""}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        ...smoothSpring,
                        delay: reduceMotion ? 0 : idx * FLUID_STAGGER.fast,
                      }}
                    >
                      <button
                        type="button"
                        className="pillar-trigger"
                        onClick={() => setActivePillar(isOpen ? "" : pillar.id)}
                        aria-expanded={isOpen}
                        data-cursor={isOpen ? "CLOSE" : "READ"}
                      >
                        <span className="pillar-num">{pillar.id}</span>
                        <span className="pillar-titles">
                          <strong>{pillar.title}</strong>
                          <small>{pillar.subtitle}</small>
                        </span>
                        <motion.span
                          className="pillar-icon"
                          animate={reduceMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                          transition={snappySpring}
                          aria-hidden="true"
                        >
                          <Plus size={16} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="pillar-body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={smoothSpring}
                          >
                            <p>{pillar.detail}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
