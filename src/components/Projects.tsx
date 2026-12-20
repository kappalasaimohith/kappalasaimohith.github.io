import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Github,
  Globe,
  Layers,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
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
import { FluidButton } from "@/components/FluidControls";
import {
  RuleDraw,
  SplitText,
  TextScramble,
  TiltSpotlight,
} from "@/components/MotionPrimitives";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";
import { navigateWithSharedElement, smoothScrollTo } from "@/lib/motion";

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
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startScroll: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    lockedAxis: "x" | "y" | null;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    lockedAxis: null,
  });

  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const snappySpring = pickSpring("snappy", reduceMotion);
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const gentleSpring = pickSpring("gentle", reduceMotion);

  // Rubber-band feedback layer when dragging past horizontal track boundaries
  const rubberOffset = useMotionValue(0);
  const smoothRubberX = useSpring(rubberOffset, smoothSpring);

  const filteredWorkshop =
    activeFilter === "All"
      ? workshopProjects
      : workshopProjects.filter(
          (project) => workshopCategories[project.title]?.category === activeFilter,
        );

  // Zero-jank desktop horizontal pinned gallery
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
            scrub: 0.9,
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

        // Restrained depth settle driven by horizontal track progress
        const slides = gsap.utils.toArray<HTMLElement>(".featured-slide", track);
        slides.forEach((slide, index) => {
          if (index === 0) return;
          const visual = slide.querySelector<HTMLElement>(".spread-visual-outer");
          const copy = slide.querySelector<HTMLElement>(".spread-copy-col");

          if (visual) {
            gsap.fromTo(
              visual,
              { scale: 0.96, y: 12 },
              {
                scale: 1,
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  containerAnimation: tween,
                  start: "left 94%",
                  end: "left 28%",
                  scrub: true,
                },
              },
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { x: 24, opacity: 0.55 },
              {
                x: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: slide,
                  containerAnimation: tween,
                  start: "left 92%",
                  end: "left 30%",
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
    const clampedIdx = Math.max(0, Math.min(featuredOrder.length - 1, idx));
    const st = scrollTriggerRef.current;
    if (st) {
      const ratio = featuredOrder.length > 1 ? clampedIdx / (featuredOrder.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      smoothScrollTo(targetY);
      return;
    }

    const slideEl = trackRef.current?.children[clampedIdx] as HTMLElement | undefined;
    slideEl?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  };

  // Pointer drag with momentum, snap points, and end rubber-banding on desktop horizontal track
  const handleViewportPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !scrollTriggerRef.current || e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, iframe")) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startScroll: window.scrollY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      lockedAxis: null,
    };
  };

  const handleViewportPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    const st = scrollTriggerRef.current;
    if (!ds.active || !st) return;

    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;

    if (!ds.lockedAxis) {
      if (Math.hypot(dx, dy) < 8) return;
      ds.lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (ds.lockedAxis === "y") {
        ds.active = false;
        return;
      }
      setIsDraggingTrack(true);
    }

    const now = performance.now();
    const dt = Math.max(8, now - ds.lastTime);
    ds.velocityX = (e.clientX - ds.lastX) / dt;
    ds.lastX = e.clientX;
    ds.lastTime = now;

    const desiredScroll = ds.startScroll - dx * 1.15;
    if (desiredScroll < st.start) {
      window.scrollTo({ top: st.start, behavior: "auto" });
      const overshoot = st.start - desiredScroll;
      rubberOffset.set(Math.min(68, overshoot * 0.24));
    } else if (desiredScroll > st.end) {
      window.scrollTo({ top: st.end, behavior: "auto" });
      const overshoot = desiredScroll - st.end;
      rubberOffset.set(-Math.min(68, overshoot * 0.24));
    } else {
      rubberOffset.set(0);
      window.scrollTo({ top: desiredScroll, behavior: "auto" });
    }
  };

  const handleViewportPointerEnd = () => {
    const ds = dragStateRef.current;
    const st = scrollTriggerRef.current;
    if (!ds.active) return;

    const wasHorizontal = ds.lockedAxis === "x";
    ds.active = false;
    ds.lockedAxis = null;
    setIsDraggingTrack(false);
    rubberOffset.set(0);

    if (wasHorizontal && st && featuredOrder.length > 1) {
      const span = Math.max(1, st.end - st.start);
      const projectedScroll = window.scrollY - ds.velocityX * 220;
      const ratio = Math.max(0, Math.min(1, (projectedScroll - st.start) / span));
      const snapIdx = Math.round(ratio * (featuredOrder.length - 1));
      jumpToSlide(snapIdx);
    }
  };

  const openCaseStudy = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    const plate = document.querySelector<HTMLElement>(`[data-project-plate="${slug}"]`);
    navigateWithSharedElement(navigate, `/projects/${slug}`, plate, `project-plate-${slug}`);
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
              stagger={0.035}
            />
            <br />
            <SplitText
              text="end to end."
              mode="words"
              onViewport
              delay={0.08}
              stagger={0.035}
            />
          </h2>
          <motion.p
            className="works-header-aside"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={gentleSpring}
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

            <div className="stage-jump-pills">
              <FluidButton
                type="button"
                magnetic={0}
                hoverLift={-1}
                className="stage-arrow-btn"
                onClick={() => jumpToSlide(activeSlide - 1)}
                disabled={activeSlide <= 0}
                aria-label="Previous featured project"
              >
                <ArrowLeft size={13} aria-hidden="true" />
              </FluidButton>
              <div className="stage-tablist" role="tablist" aria-label="Jump to featured project">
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
              <FluidButton
                type="button"
                magnetic={0}
                hoverLift={-1}
                className="stage-arrow-btn"
                onClick={() => jumpToSlide(activeSlide + 1)}
                disabled={activeSlide >= featuredOrder.length - 1}
                aria-label="Next featured project"
              >
                <ArrowRight size={13} aria-hidden="true" />
              </FluidButton>
            </div>
          </div>
        </div>

        <div
          className={`featured-viewport ${isDraggingTrack ? "is-dragging" : ""}`}
          onPointerDown={handleViewportPointerDown}
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerEnd}
          onPointerCancel={handleViewportPointerEnd}
          data-cursor="DRAG"
        >
          <motion.div
            className="featured-drag-layer"
            style={reduceMotion ? undefined : { x: smoothRubberX }}
          >
            <div ref={trackRef} className="featured-track">
              {featuredOrder.map(({ title, slug }) => {
                const project = projects.find((p) => p.title === title);
                const study = caseStudies[slug];
                if (!project || !study) return null;

                return (
                  <article key={slug} className="featured-slide">
                    <div className="featured-spread">
                      <div className="spread-visual-outer" data-project-plate={slug}>
                        <TiltSpotlight className="spread-visual-col" intensity={2.2}>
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
                          <motion.a
                            href={`/projects/${slug}`}
                            onClick={(e) => openCaseStudy(e, slug)}
                            whileHover={reduceMotion ? undefined : { y: -1.5, scale: 1.015 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                            transition={snappySpring}
                            className="spread-btn-primary"
                            data-cursor="CASE STUDY"
                          >
                            <span>Read Case Study</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </motion.a>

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
          </motion.div>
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
                  stagger={0.035}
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
                        transition={snappySpring}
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
                    transition={{
                      ...smoothSpring,
                      delay: reduceMotion ? 0 : Math.min(index * FLUID_STAGGER.fast, 0.2),
                    }}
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
                        <motion.button
                          type="button"
                          className={`archive-expand-icon ${isExpanded ? "is-open" : ""}`}
                          animate={reduceMotion ? undefined : { rotate: isExpanded ? 180 : 0 }}
                          transition={snappySpring}
                          onClick={() => {
                            setExpandedProject(isExpanded ? null : project.title);
                            setPreviewingArchive(null);
                          }}
                          aria-label={isExpanded ? `Collapse ${project.title} details` : `Expand ${project.title} details`}
                        >
                          <ChevronDown size={15} />
                        </motion.button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="archive-drawer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={smoothSpring}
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
                                <FluidButton
                                  type="button"
                                  magnetic={0}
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
                                </FluidButton>

                                <AnimatePresence initial={false}>
                                  {previewingArchive === project.title && (
                                    <motion.div
                                      initial={{ opacity: 0, y: 8 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -6 }}
                                      transition={snappySpring}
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
