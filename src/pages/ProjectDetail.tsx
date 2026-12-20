import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "@/components/data/data";
import { caseStudies, featuredOrder } from "@/components/data/caseStudies";
import { usePageSeo } from "@/lib/seo";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ProjectCanvas from "@/components/ProjectCanvas";
import ImageLightbox from "@/components/ImageLightbox";
import {
  ParallaxMedia,
  RoutePage,
  SplitText,
  TextScramble,
  ZoomReveal,
} from "@/components/MotionPrimitives";
import BrandMonogram from "@/components/BrandMonogram";
import { EDITORIAL_EASE } from "@/lib/motion";

interface ProjectDetailProps {
  onOpenCommand?: () => void;
}

const ProjectDetail = ({ onOpenCommand }: ProjectDetailProps) => {
  const { slug } = useParams();
  const detail = slug ? caseStudies[slug] : undefined;
  const reduceMotion = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  usePageSeo({
    title: detail ? `${detail.title} | Sai Mohith Kappala` : "Project Not Found | Sai Mohith Kappala",
    description: detail?.overview ?? "Selected full-stack engineering case study.",
    path: detail && slug ? `/projects/${slug}` : "/",
    image: detail?.coverImage ?? "/logo.png",
    type: "article",
  });

  if (!detail || !slug) {
    return (
      <RoutePage>
        <div className="portfolio-root">
          <div className="grain-overlay" aria-hidden="true" />
          <NavBar onOpenCommand={onOpenCommand} />
          <main id="main-content" className="case-empty">
            <span>CASE STUDY / NOT FOUND</span>
            <h1>Project not found.</h1>
            <Link to="/#projects" className="btn-primary">
              <ArrowLeft size={15} />
              <span>Back to Selected Works</span>
            </Link>
          </main>
          <Footer />
        </div>
      </RoutePage>
    );
  }

  const project = projects.find((item) => item.title === detail.title);
  const currentIdx = featuredOrder.findIndex((item) => item.slug === slug);
  const nextItem = featuredOrder[(currentIdx + 1) % featuredOrder.length];
  const prevItem =
    featuredOrder[(currentIdx - 1 + featuredOrder.length) % featuredOrder.length];
  const relatedStudies = featuredOrder
    .filter((item) => item.slug !== slug)
    .map((item) => caseStudies[item.slug]);

  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} />

        <main id="main-content" className="case-study-page">
          <div className="section-shell">
            <div className="case-breadcrumb">
              <Link to="/#projects" className="back-to-works" data-cursor="BACK">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to Selected Works</span>
              </Link>
              <div className="case-brand-meta">
                <BrandMonogram variant="mark" className="case-sm-mark" />
                <TextScramble
                  text={`SM® CASE STUDY ${detail.index} / ${detail.category}`}
                  className="case-serial"
                />
              </div>
            </div>

            <motion.header
              className="case-header"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <div className="case-kicker-tag">{detail.yearLabel}</div>
              <h1 className="case-title">
                <SplitText text={detail.title} mode="words" stagger={0.05} zoom />
              </h1>
              <p className="case-overview">{detail.overview}</p>

              <div className="case-header-meta">
                <div className="case-tech-strip">
                  {project?.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="case-external-links">
                  {project?.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                      data-magnetic="0.16"
                      data-cursor="LIVE"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project?.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      data-cursor="CODE"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.header>

            {/* Cinematic Visual Hero Plate with Parallax & Lightbox Zoom */}
            <section className="case-hero-plate-wrap" aria-label="Case study visual plate">
              <ZoomReveal mode="zoom-out" grayscaleTransition>
                <div className="case-hero-plate">
                  <ParallaxMedia
                    src={detail.coverImage}
                    alt={detail.coverAlt}
                    aspect="21 / 9"
                    width={1344}
                    height={756}
                    zoomScale={1.16}
                    yRange={28}
                    priority
                  />
                  <div className="case-hero-plate-bar">
                    <span>ARCHITECTURAL CONCEPT PLATE · {detail.yearLabel}</span>
                    <button
                      type="button"
                      className="canvas-zoom-btn"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Inspect artwork fullscreen"
                      data-cursor="ZOOM"
                    >
                      <Expand size={13} aria-hidden="true" />
                      <span>Fullscreen Inspect</span>
                    </button>
                  </div>
                </div>
              </ZoomReveal>
            </section>

            {/* Interactive Product Preview & Architecture Canvas */}
            <motion.section
              className="case-canvas-section"
              aria-label="Interactive product and architecture preview"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            >
              <ProjectCanvas slug={slug} defaultView="product" />
            </motion.section>

            {/* Problem, Why It Matters & Engineering Approach */}
            <section className="case-block">
              <span className="case-block-num">01 / PROBLEM &amp; ENGINEERING APPROACH</span>
              <div className="case-two-col">
                <motion.div
                  className="case-prose-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                >
                  <h2>The Problem I Wanted to Solve</h2>
                  <p>{detail.problem}</p>
                  <p className="case-why-note">
                    <strong>Why it matters:</strong> {detail.whyItMatters}
                  </p>
                </motion.div>
                <motion.div
                  className="case-prose-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
                >
                  <h2>How I Engineered It</h2>
                  <p>{detail.solution}</p>
                  <ul className="case-decision-list">
                    {detail.technicalDecisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </section>

            {/* Hardest Challenge & What I Learned */}
            <section className="case-block">
              <span className="case-block-num">02 / HARDEST CHALLENGE &amp; TAKEAWAY</span>
              <div className="case-two-col">
                <motion.div
                  className="case-prose-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                >
                  <h2>Difficult Part of Implementation</h2>
                  <p>{detail.hardestChallenge}</p>
                </motion.div>
                <motion.div
                  className="case-prose-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
                >
                  <h2>What Building This Taught Me</h2>
                  <p>{detail.whatILearned}</p>
                </motion.div>
              </div>
            </section>

            {/* System Architecture */}
            <section className="case-block">
              <span className="case-block-num">03 / ARCHITECTURE LAYERS</span>
              <div className="case-arch-grid">
                {detail.architecture.map((layer, idx) => (
                  <motion.article
                    key={layer.layer}
                    className="case-arch-card"
                    initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.52, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                  >
                    <span className="arch-card-layer">{layer.layer}</span>
                    <h3>{layer.stack}</h3>
                    <p>{layer.detail}</p>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* Capabilities */}
            <section className="case-block">
              <span className="case-block-num">04 / CORE CAPABILITIES</span>
              <div className="case-features-grid">
                {detail.features.map((feature, idx) => (
                  <motion.article
                    key={feature}
                    className="case-feature-item"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  >
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <p>{feature}</p>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* Related Case Studies */}
            {relatedStudies.length > 0 && (
              <section className="case-block" aria-label="Related case studies">
                <span className="case-block-num">05 / MORE CASE STUDIES</span>
                <div className="related-grid">
                  {relatedStudies.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/projects/${rel.slug}`}
                      className="related-card"
                      data-cursor="OPEN"
                    >
                      <span className="related-cat">{rel.category}</span>
                      <h3>{rel.title}</h3>
                      <p>{rel.overview}</p>
                      <span className="related-meta">
                        Inspect case study <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Project-to-Project Pagination */}
            <nav className="case-pagination" aria-label="Case study navigation">
              <Link
                to={`/projects/${prevItem.slug}`}
                className="case-page-link"
                data-cursor="PREV"
              >
                <span className="page-link-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Case Study</span>
                </span>
                <strong>{prevItem.title}</strong>
              </Link>

              <Link
                to={`/projects/${nextItem.slug}`}
                className="case-page-link is-next"
                data-cursor="NEXT"
              >
                <span className="page-link-dir">
                  <span>Next Case Study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong>{nextItem.title}</strong>
              </Link>
            </nav>
          </div>
        </main>

        <ImageLightbox
          open={lightboxOpen}
          src={detail.coverImage}
          alt={detail.coverAlt}
          caption={`${detail.title} — ${detail.yearLabel}`}
          onClose={() => setLightboxOpen(false)}
        />

        <Footer />
      </div>
    </RoutePage>
  );
};

export default ProjectDetail;
