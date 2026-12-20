import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { allBlogPosts, formatPostDate } from "@/lib/blog";
import BlogCoverArt from "@/components/BlogCoverArt";
import {
  ClipReveal,
  RuleDraw,
  SplitText,
  TextScramble,
  TiltSpotlight,
  ZoomReveal,
} from "@/components/MotionPrimitives";
import { EDITORIAL_EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const BlogPreview = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const featured = allBlogPosts.find((p) => p.featured) ?? allBlogPosts[0];
  const secondary = allBlogPosts.filter((p) => p.slug !== featured?.slug).slice(0, 3);

  // Scroll-scrubbed lens aperture expansion & staggered secondary drift
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const grid = sectionRef.current?.querySelector<HTMLElement>(".blog-preview-grid");
      if (!grid) return;

      gsap.fromTo(
        ".featured-cover-shell .blog-cover-art",
        { clipPath: "inset(12% 10% 12% 10% round 8px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 88%",
            end: "top 34%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        ".featured-cover-shell .cover-svg",
        { scale: 1.14 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 88%",
            end: "top 34%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        ".blog-secondary-list > div",
        { x: (idx: number) => 28 + idx * 14 },
        {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 88%",
            end: "top 34%",
            scrub: 1,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  if (!featured) return null;

  return (
    <section id="blog-preview" ref={sectionRef} className="blog-preview-section">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="05 / ENGINEERING JOURNAL" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">BY SAI MOHITH KAPPALA</span>
        </div>

        <div className="blog-preview-header">
          <h2 className="section-display-title">
            <SplitText
              text="Notes from building"
              mode="words"
              onViewport
              stagger={0.045}
            />
            <br />
            <SplitText
              text="and interviewing."
              mode="words"
              onViewport
              delay={0.16}
              italicWords={["interviewing"]}
              stagger={0.045}
            />
          </h2>
          <Link
            to="/blog"
            className="btn-secondary"
            data-magnetic="0.18"
            data-cursor="JOURNAL"
          >
            <span>Open full journal</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="blog-preview-grid">
          <ZoomReveal mode="zoom-out" className="blog-featured-card-wrap">
            <ClipReveal direction="center" className="blog-featured-card-wrap">
            <TiltSpotlight className="blog-featured-tilt" intensity={2.4}>
              <Link
                to={`/blog/${featured.slug}`}
                className="blog-featured-card"
                data-cursor="READ NOTE"
              >
                <div className="featured-cover-shell">
                  <BlogCoverArt pattern={featured.coverPattern} category={featured.category} />
                </div>
                <div className="featured-card-body">
                  <div className="post-meta-line">
                    <span className="featured-inline-badge">FEATURED</span>
                    <span>·</span>
                    <span>{formatPostDate(featured.date)}</span>
                    <span>·</span>
                    <span className="post-read-time">
                      <Clock size={12} aria-hidden="true" />
                      {featured.readingMinutes} min read
                    </span>
                  </div>
                  <h3>{featured.title}</h3>
                  <p>{featured.summary}</p>
                  <span className="read-article-cue">
                    <span>Read note</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </TiltSpotlight>
          </ClipReveal>
          </ZoomReveal>

          <div className="blog-secondary-list">
            {secondary.map((post, idx) => (
              <motion.div
                key={post.slug}
                initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-secondary-row"
                  data-cursor="READ"
                >
                  <div className="secondary-row-meta">
                    <span className="secondary-cat">{post.category}</span>
                    <span>{post.readingMinutes} min</span>
                  </div>
                  <h4>{post.title}</h4>
                  <p>{post.summary}</p>
                  <span className="secondary-row-arrow">
                    <span>Read architecture note</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
