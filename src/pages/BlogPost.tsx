import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Share2,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import BlogCoverArt from "@/components/BlogCoverArt";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { allBlogPosts, formatPostDate, getBlogPostBySlug } from "@/lib/blog";
import { AUTHOR_NAME, SITE_ORIGIN, usePageSeo } from "@/lib/seo";
import { featuredOrder } from "@/components/data/caseStudies";
import { pickSpring, useReducedMotion } from "@/motion";
import { ClipReveal, RoutePage, SplitText, TextScramble, ZoomReveal } from "@/components/MotionPrimitives";
import { smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

interface BlogPostProps {
  onOpenCommand?: () => void;
}

const BlogPost = ({ onOpenCommand }: BlogPostProps) => {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const articleRef = useRef<HTMLElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);
  const reduceMotion = useReducedMotion();
  const snappySpring = pickSpring("snappy", reduceMotion);

  usePageSeo({
    title: post ? `${post.title} | Sai Mohith Kappala` : "Article Not Found | Sai Mohith Kappala",
    description:
      post?.summary ?? "Engineering notes, architecture breakdowns, and interview reflections.",
    path: post ? `/blog/${post.slug}` : "/blog",
    type: post ? "article" : "website",
    published: post?.date,
  });

  // Reading progress driven via GSAP ScrollTrigger without per-frame React re-renders
  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;
    let lastPct = -1;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 65%",
      onUpdate: (self) => {
        const pct = Math.round(self.progress * 100);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, self.progress)})`;
        }
        if (pct !== lastPct) {
          lastPct = pct;
          if (progressPctRef.current) {
            progressPctRef.current.textContent = `${pct}%`;
          }
        }
      },
    });
    return () => trigger.kill();
  }, [slug]);

  // Table of Contents scroll-spy
  useEffect(() => {
    if (!post?.toc.length) return;
    setActiveHeading(post.toc[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    post.toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return allBlogPosts
      .filter((p) => p.slug !== post.slug)
      .slice(0, 2);
  }, [post]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share && post) {
      try {
        await navigator.share({ title: post.title, text: post.summary, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore
    }
  };

  if (!post) {
    return (
      <RoutePage>
        <div className="portfolio-root">
          <div className="grain-overlay" aria-hidden="true" />
          <NavBar onOpenCommand={onOpenCommand} />
          <main className="case-empty">
            <span>BLOG / NOT FOUND</span>
            <h1>Article not found.</h1>
            <Link to="/blog" className="btn-primary">
              <ArrowLeft size={15} />
              <span>Back to Engineering Notes</span>
            </Link>
          </main>
          <Footer />
        </div>
      </RoutePage>
    );
  }

  const currentIdx = allBlogPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = allBlogPosts[(currentIdx - 1 + allBlogPosts.length) % allBlogPosts.length];
  const nextPost = allBlogPosts[(currentIdx + 1) % allBlogPosts.length];
  const matchedCaseStudy = featuredOrder.find((item) => item.title === post.projectRef);

  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} />

        <main id="main-content" className="article-page">
          <div className="section-shell">
            <div className="case-breadcrumb">
              <Link to="/blog" className="back-to-works" data-cursor="JOURNAL">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to journal</span>
              </Link>
              <div className="case-brand-meta">
                <BrandMonogram variant="mark" className="case-sm-mark" />
                <TextScramble
                  text={`SM® JOURNAL / ${post.category.toUpperCase()}`}
                  className="case-serial"
                />
              </div>
            </div>

            <header className="article-header">
              <div className="article-meta-bar">
                <span>{formatPostDate(post.date)}</span>
                <span>·</span>
                <span className="post-read-time">
                  <Clock size={12} aria-hidden="true" />
                  {post.readingMinutes} min read ({post.wordCount} words)
                </span>
                {matchedCaseStudy && (
                  <>
                    <span>·</span>
                    <Link
                      to={`/projects/${matchedCaseStudy.slug}`}
                      className="article-project-ref"
                    >
                      <span>Project: {matchedCaseStudy.title}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </>
                )}
              </div>

              <h1 className="article-title">
                <SplitText text={post.title} mode="words" stagger={0.03} />
              </h1>

              <p className="article-summary">{post.summary}</p>

              <div className="article-header-footer">
                <div className="case-tech-strip">
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="share-btn"
                  onClick={handleShare}
                  data-cursor="SHARE"
                >
                  {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
                  <span>{copiedLink ? "Link copied" : "Share note"}</span>
                </button>
              </div>
            </header>

            <ZoomReveal mode="zoom-out">
              <ClipReveal direction="center" className="article-hero-cover">
                <BlogCoverArt pattern={post.coverPattern} category={post.category} />
              </ClipReveal>
            </ZoomReveal>

            {post.category === "Interview Experience" && post.toc.length > 0 && (
              <div className="interview-rounds-strip" aria-label="Article sections overview">
                {post.toc
                  .filter((item) => item.level === 2)
                  .slice(0, 4)
                  .map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="round-pill-card"
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollTo(`#${item.id}`, -96);
                      }}
                    >
                      <span className="round-idx">0{idx + 1}</span>
                      <span className="round-name">{item.text}</span>
                    </a>
                  ))}
              </div>
            )}

            <div className="article-layout">
              <aside className="article-toc-col" aria-label="Table of contents">
                <div className="toc-sticky">
                  <div className="toc-head">
                    <span>ON THIS PAGE</span>
                    <span ref={progressPctRef} className="toc-progress">0%</span>
                  </div>
                  <div className="toc-progress-rail" aria-hidden="true">
                    <div
                      ref={progressBarRef}
                      className="toc-progress-fill"
                      style={{ transform: "scaleX(0.02)" }}
                    />
                  </div>
                  <nav className="toc-nav">
                    {post.toc.map((item) => {
                      const isCurrent = activeHeading === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`toc-link level-${item.level} ${isCurrent ? "is-active" : ""}`}
                          onClick={(e) => {
                            e.preventDefault();
                            smoothScrollTo(`#${item.id}`, -96);
                          }}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="toc-active-indicator"
                              className="toc-active-indicator"
                              transition={snappySpring}
                            />
                          )}
                          <span>{item.text}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              <article ref={articleRef} className="article-body-col">
                <MarkdownRenderer content={post.rawBody} />

                <div className="article-author-colophon">
                  <BrandMonogram variant="mark" className="colophon-sm-mark" />
                  <div className="colophon-copy">
                    <span className="colophon-label">WRITTEN BY</span>
                    <strong>Sai Mohith Kappala</strong>
                    <p>
                      Full-Stack Developer &amp; Software Engineer sharing honest build logs,
                      architecture decisions, and interview learnings.
                    </p>
                  </div>
                  <Link to="/#contact" className="colophon-link" data-cursor="CONTACT">
                    <span>Connect</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>

            {relatedPosts.length > 0 && (
              <section className="related-notes" aria-label="Related notes">
                <span className="case-block-num">CONTINUE READING</span>
                <div className="related-grid">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/blog/${rel.slug}`}
                      className="related-card"
                      data-cursor="READ"
                    >
                      <span className="related-cat">{rel.category}</span>
                      <h3>{rel.title}</h3>
                      <p>{rel.summary}</p>
                      <span className="related-meta">
                        {rel.readingMinutes} min read <ArrowUpRight size={13} />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <nav className="case-pagination" aria-label="Article navigation">
              <Link to={`/blog/${prevPost.slug}`} className="case-page-link" data-cursor="PREV">
                <span className="page-link-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Note</span>
                </span>
                <strong>{prevPost.title}</strong>
              </Link>

              <Link
                to={`/blog/${nextPost.slug}`}
                className="case-page-link is-next"
                data-cursor="NEXT"
              >
                <span className="page-link-dir">
                  <span>Next Note</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong>{nextPost.title}</strong>
              </Link>
            </nav>
          </div>
        </main>

        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.summary,
              datePublished: post.date,
              dateModified: post.date,
              image: `${SITE_ORIGIN}/logo.png`,
              mainEntityOfPage: `${SITE_ORIGIN}/blog/${post.slug}`,
              author: { "@type": "Person", name: AUTHOR_NAME, url: SITE_ORIGIN },
              publisher: { "@type": "Person", name: AUTHOR_NAME, url: SITE_ORIGIN },
            }).replace(/</g, "\\u003c"),
          }}
        />
      </div>
    </RoutePage>
  );
};

export default BlogPost;
