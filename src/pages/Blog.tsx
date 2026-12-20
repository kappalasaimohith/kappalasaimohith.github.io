import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import BlogCoverArt from "@/components/BlogCoverArt";
import { allBlogPosts, formatPostDate } from "@/lib/blog";
import { usePageSeo } from "@/lib/seo";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";
import { ClipReveal, RoutePage, RuleDraw, SplitText, TextScramble, ZoomReveal } from "@/components/MotionPrimitives";

interface BlogProps {
  onOpenCommand?: () => void;
}

const Blog = ({ onOpenCommand }: BlogProps) => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const snappySpring = pickSpring("snappy", reduceMotion);
  const smoothSpring = pickSpring("smooth", reduceMotion);

  usePageSeo({
    title: "Engineering Notes & Blog | Sai Mohith Kappala",
    description:
      "Honest technical reflections—from interview learnings to architectural notes on Docker sandboxing, PostgreSQL RLS, and real-time sync.",
    path: "/blog",
    type: "website",
  });

  const categories = useMemo(() => {
    const set = new Set(allBlogPosts.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const featuredPost = useMemo(
    () => allBlogPosts.find((p) => p.featured) ?? allBlogPosts[0],
    [],
  );

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allBlogPosts.filter((post) => {
      if (activeCategory !== "All" && post.category !== activeCategory) return false;
      if (activeTag && !post.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory, activeTag]);

  const showFeaturedBanner =
    activeCategory === "All" && !activeTag && !search.trim() && featuredPost;

  return (
    <RoutePage>
      <div className="portfolio-root">
        <div className="grain-overlay" aria-hidden="true" />
        <NavBar onOpenCommand={onOpenCommand} />

        <main id="main-content" className="blog-page">
          <div className="section-shell">
            <div className="section-kicker-row">
              <TextScramble text="SM® JOURNAL / SAI MOHITH KAPPALA" className="section-kicker" />
              <RuleDraw />
              <span className="section-meta-tag">
                {String(allBlogPosts.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            <header className="blog-hero">
              <h1 className="section-display-title">
                <SplitText
                  text="My engineering"
                  mode="words"
                  stagger={0.045}
                />
                <br />
                <SplitText
                  text="journal & notes."
                  mode="words"
                  delay={0.14}
                  italicWords={["journal"]}
                  stagger={0.045}
                />
              </h1>
              <p className="blog-hero-sub">
                Honest technical reflections—from my three-round Amazon interview journey to
                architectural notes on Docker sandboxing, PostgreSQL RLS, and real-time sync.
              </p>
            </header>

            {showFeaturedBanner && featuredPost && (
              <ZoomReveal mode="zoom-out">
                <ClipReveal direction="center" className="blog-featured-banner-wrap">
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="blog-featured-banner"
                  data-cursor="READ JOURNEY"
                >
                  <div className="banner-visual">
                    <BlogCoverArt
                      pattern={featuredPost.coverPattern}
                      category={featuredPost.category}
                    />
                  </div>
                  <div className="banner-copy">
                    <div className="banner-badge-row">
                      <span className="featured-pill">
                        {featuredPost.category === "Interview Experience"
                          ? "PERSONAL LEARNING JOURNEY · FEATURED"
                          : "FEATURED NOTE"}
                      </span>
                      <span>{formatPostDate(featuredPost.date)}</span>
                      <span>·</span>
                      <span className="post-read-time">
                        <Clock size={12} aria-hidden="true" />
                        {featuredPost.readingMinutes} min read
                      </span>
                    </div>
                    <h2>{featuredPost.title}</h2>
                    <p>{featuredPost.summary}</p>
                    <div className="banner-tags">
                      {featuredPost.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="banner-cta">
                      <span>Read full story</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ClipReveal>
              </ZoomReveal>
            )}

            {/* Search & Category Controls */}
            <div className="blog-controls">
              <div className="blog-categories" role="tablist" aria-label="Filter articles by category">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`archive-filter-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveCategory(cat)}
                      data-cursor="FILTER"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="blog-cat-pill"
                          className="archive-filter-pill"
                          transition={snappySpring}
                        />
                      )}
                      <span className="filter-label">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <div className="blog-search-box">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles or tags..."
                  aria-label="Search blog articles"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="search-clear"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>

            {activeTag && (
              <div className="active-tag-strip">
                <span>Filtered by tag: <strong>#{activeTag}</strong></span>
                <button type="button" onClick={() => setActiveTag(null)}>
                  Clear tag
                </button>
              </div>
            )}

            {/* Articles Grid */}
            {filteredPosts.length === 0 ? (
              <div className="blog-empty-state">
                <p>No engineering notes matched your current filters.</p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                    setActiveTag(null);
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="blog-grid">
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map((post, idx) => (
                    <motion.article
                      key={post.slug}
                      layout={!reduceMotion}
                      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      whileHover={reduceMotion ? undefined : { y: -3 }}
                      transition={{
                        ...smoothSpring,
                        delay: reduceMotion ? 0 : idx * FLUID_STAGGER.fast,
                      }}
                      className="blog-card"
                    >
                      <Link
                        to={`/blog/${post.slug}`}
                        className="blog-card-cover-link"
                        data-cursor="READ"
                      >
                        <BlogCoverArt pattern={post.coverPattern} category={post.category} />
                      </Link>

                      <div className="blog-card-body">
                        <div className="post-meta-line">
                          <span>{formatPostDate(post.date)}</span>
                          <span>·</span>
                          <span className="post-read-time">
                            <Clock size={12} aria-hidden="true" />
                            {post.readingMinutes} min read
                          </span>
                        </div>

                        <h3>
                          <Link to={`/blog/${post.slug}`} data-cursor="READ">
                            {post.title}
                          </Link>
                        </h3>
                        <p>{post.summary}</p>

                        <div className="blog-card-tags">
                          {post.tags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              className={activeTag === tag ? "is-active" : ""}
                              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                            >
                              #{tag}
                            </button>
                          ))}
                        </div>

                        <Link
                          to={`/blog/${post.slug}`}
                          className="blog-card-read"
                          data-cursor="OPEN"
                        >
                          <span>Read article</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </RoutePage>
  );
};

export default Blog;
