import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Github,
  Globe,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/components/data/data";
import {
  caseStudies,
  featuredOrder,
  workshopCategories,
} from "@/components/data/caseStudies";
import ProjectCanvas from "@/components/ProjectCanvas";
import LiveWebsitePreview from "@/components/LiveWebsitePreview";
import {
  RuleDraw,
  SplitText,
  TextScramble,
  TiltSpotlight,
} from "@/components/MotionPrimitives";
import { EDITORIAL_EASE, smoothScrollTo } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const filters = ["All", "Full Stack", "AI", "Frontend"] as const;

const featuredTitles = featuredOrder.map((item) => item.title) as string[];
const workshopProjects = projects.filter(
  (project) => !featuredTitles.includes(project.title),
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [previewingArchive, setPreviewingArchive] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const reduceMotion = useReducedMotion();

  const filteredWorkshop =
    activeFilter === "All"
      ? workshopProjects
      : workshopProjects.filter(
          (project) => workshopCategories[project.title]?.category === activeFilter,
        );

  // Zero-jank desktop horizontal pinned gallery (direct DOM progress bar updates)
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            pin: true,
            anticipatePin: 1,
            scrub: 1.25,
            start: "top 80px",
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
              const idx = Math.min(
                featuredOrder.length - 1,
                Math.round(self.progress * (featuredOrder.length - 1)),
              );
              if (idx !== activeSlideRef.current) {
                activeSlideRef.current = idx;
                setActiveSlide(idx);
              }
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger ?? null;

        // Multi-layer horizontal depth & 3D parallax driven by horizontal track progress
        const slides = gsap.utils.toArray<HTMLElement>(".featured-slide", track);
        slides.forEach((slide, index) => {
          if (index === 0) return; // Slide 0 starts cleanly aligned on entry
          const visual = slide.querySelector<HTMLElement>(".spread-visual-outer");
          const copy = slide.querySelector<HTMLElement>(".spread-copy-col");

          if (visual) {
            gsap.fromTo(
              visual,
              {
                scale: 0.88,
                x: 42,
                rotateY: -10,
                skewX: -2,
                transformPerspective: 1100,
              },
              {
                scale: 1,
                x: 0,
                rotateY: 0,
                skewX: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  containerAnimation: tween,
                  start: "left 94%",
                  end: "left 22%",
                  scrub: true,
                },
              },
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { x: 64, opacity: 0.45, skewX: 1.5 },
              {
                x: 0,
                opacity: 1,
                skewX: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  containerAnimation: tween,
                  start: "left 90%",
                  end: "left 25%",
                  scrub: true,
                },
              },
            );
          }
        });

        document.fonts?.ready.then(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          scrollTriggerRef.current = null;
          tween.kill();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  const jumpToSlide = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (st) {
      const ratio = featuredOrder.length > 1 ? idx / (featuredOrder.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      smoothScrollTo(targetY);
      return;
    }

    const slideEl = trackRef.current?.children[idx] as HTMLElement | undefined;
    slideEl?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  };

  return (
    <section id="projects" className="works-section">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="01 / SELECTED WORKS" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">PINNED CASE STUDIES</span>
        </div>

        <div className="works-header">
          <h2 className="section-display-title">
            <SplitText
              text="Systems I engineered"
              mode="words"
              onViewport
              italicWords={["engineered"]}
              stagger={0.045}
            />
            <br />
            <SplitText
              text="end to end."
              mode="words"
              onViewport
              delay={0.16}
              stagger={0.045}
            />
          </h2>
          <motion.p
            className="works-header-aside"
            initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
          >
            Each build starts with a real engineering constraint—runtime isolation, database-layer
            access control, or conflict-free state—and carries through to the UI.
          </motion.p>
        </div>
      </div>

      {/* Pinned Horizontal Gallery Stage (Desktop) / Stacked Editorial Spreads (Mobile) */}
      <div ref={stageRef} className="featured-stage">
        <div className="section-shell stage-toolbar-wrap">
          <div className="stage-toolbar">
            <div className="stage-counter">
              <span className="counter-current">0{activeSlide + 1}</span>
              <span className="counter-sep">/</span>
              <span className="counter-total">0{featuredOrder.length}</span>
              <span className="counter-name">{featuredOrder[activeSlide]?.title}</span>
            </div>

            <div className="stage-progress-track" aria-hidden="true">
              <div
                ref={progressFillRef}
                className="stage-progress-fill"
                style={{ transform: "scaleX(0.06)" }}
              />
            </div>

            <div className="stage-jump-pills" role="tablist" aria-label="Jump to featured project">
              {featuredOrder.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  className={`stage-pill ${activeSlide === idx ? "is-active" : ""}`}
                  onClick={() => jumpToSlide(idx)}
                  data-cursor="JUMP"
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="featured-viewport">
          <div ref={trackRef} className="featured-track">
            {featuredOrder.map(({ title, slug }) => {
              const project = projects.find((p) => p.title === title);
              const study = caseStudies[slug];
              if (!project || !study) return null;

              return (
                <article key={slug} className="featured-slide">
                  <div className="featured-spread">
                    <div className="spread-visual-outer">
                      <TiltSpotlight className="spread-visual-col" intensity={2.4}>
                        <div className="spread-index-badge">
                          <span>{study.index}</span>
                          <span>{study.category}</span>
                        </div>
                        <ProjectCanvas slug={slug} defaultView="visual" />
                      </TiltSpotlight>
                    </div>

                    <div className="spread-copy-col">
                      <div className="spread-eyebrow">
                        <span>CASE STUDY {study.index}</span>
                        <span className="eyebrow-dot" aria-hidden="true">·</span>
                        <span>{study.yearLabel}</span>
                      </div>

                      <h3 className="spread-title">{project.title}</h3>
                      <p className="spread-overview">{study.overview}</p>

                      <ul className="spread-points">
                        {study.highlights.map((point) => (
                          <li key={point}>
                            <span className="point-marker" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="spread-stack" aria-label="Technologies used">
                        {project.tech.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      <div className="spread-actions">
                        <Link
                          to={`/projects/${slug}`}
                          className="spread-btn-primary"
                          data-magnetic="0.18"
                          data-cursor="CASE STUDY"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="spread-btn-link"
                            data-cursor="LIVE"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="spread-btn-link"
                            data-cursor="CODE"
                          >
                            <Github size={14} aria-hidden="true" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Workshop Archive */}
      <div className="section-shell">
        <div id="other-work" className="archive-block">
          <div className="archive-header">
            <div>
              <span className="archive-kicker">
                <Layers size={13} aria-hidden="true" />
                <span>MORE FROM THE WORKSHOP</span>
              </span>
              <h3 className="archive-title">
                <SplitText
                  text="Additional builds & experiments."
                  mode="words"
                  onViewport
                  italicWords={["experiments"]}
                  stagger={0.045}
                />
              </h3>
            </div>

            <div className="archive-filters" role="group" aria-label="Filter workshop projects">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    className={`archive-filter-btn ${isActive ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveFilter(filter);
                      setExpandedProject(null);
                    }}
                    data-cursor="FILTER"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="archive-filter-pill"
                        className="archive-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="filter-label">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="archive-list">
            <AnimatePresence mode="popLayout">
              {filteredWorkshop.map((project, index) => {
                const meta = workshopCategories[project.title];
                const isExpanded = expandedProject === project.title;

                return (
                  <motion.article
                    key={project.title}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.32, delay: index * 0.03, ease: EDITORIAL_EASE }}
                    className={`archive-row ${isExpanded ? "is-expanded" : ""}`}
                  >
                    <div className="archive-row-main">
                      <span className="archive-num">
                        {String(index + 4).padStart(2, "0")}
                      </span>

                      <button
                        type="button"
                        className="archive-row-trigger"
                        onClick={() => {
                          setExpandedProject(isExpanded ? null : project.title);
                          setPreviewingArchive(null);
                        }}
                        aria-expanded={isExpanded}
                        data-cursor={isExpanded ? "CLOSE" : "INSPECT"}
                      >
                        <div className="archive-row-title-group">
                          <span className="archive-domain">
                            {meta?.domain ?? "PROJECT"}
                          </span>
                          <h4>{project.title}</h4>
                        </div>
                        <p className="archive-summary">{project.description[0]}</p>
                      </button>

                      <div className="archive-tech">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>

                      <div className="archive-actions">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} source code on GitHub`}
                            data-cursor="CODE"
                          >
                            <Github size={15} />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live demo`}
                            data-cursor="LIVE"
                          >
                            <ArrowUpRight size={15} />
                          </a>
                        )}
                        <button
                          type="button"
                          className={`archive-expand-icon ${isExpanded ? "is-open" : ""}`}
                          onClick={() => {
                            setExpandedProject(isExpanded ? null : project.title);
                            setPreviewingArchive(null);
                          }}
                          aria-label={isExpanded ? `Collapse ${project.title} details` : `Expand ${project.title} details`}
                        >
                          <ChevronDown size={15} />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="archive-drawer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        >
                          <div className="archive-drawer-inner">
                            <ul className="archive-bullets">
                              {project.description.map((desc) => (
                                <li key={desc}>{desc}</li>
                              ))}
                            </ul>
                            <div className="archive-all-tech">
                              {project.tech.map((t) => (
                                <span key={t}>{t}</span>
                              ))}
                            </div>

                            {project.demo && (
                              <div className="archive-preview-block">
                                <button
                                  type="button"
                                  className={`archive-preview-toggle ${
                                    previewingArchive === project.title ? "is-active" : ""
                                  }`}
                                  onClick={() =>
                                    setPreviewingArchive(
                                      previewingArchive === project.title ? null : project.title,
                                    )
                                  }
                                  data-cursor="PREVIEW"
                                >
                                  <Globe size={13} aria-hidden="true" />
                                  <span>
                                    {previewingArchive === project.title
                                      ? "Hide Live Website Preview"
                                      : "Preview Live Website"}
                                  </span>
                                </button>

                                <AnimatePresence initial={false}>
                                  {previewingArchive === project.title && (
                                    <motion.div
                                      initial={{ opacity: 0, y: 8 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -6 }}
                                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                                      className="archive-live-wrap"
                                    >
                                      <LiveWebsitePreview
                                        title={project.title}
                                        url={project.demo}
                                        embeddable={project.embeddable}
                                        isSelf={project.isSelf}
                                      />
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
