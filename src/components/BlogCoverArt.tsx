import { motion, useReducedMotion } from "framer-motion";
import type { BlogPostMeta } from "@/lib/blog";
import { EDITORIAL_EASE } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

interface BlogCoverArtProps {
  pattern: BlogPostMeta["coverPattern"];
  category: string;
}

const patternCodes: Record<BlogPostMeta["coverPattern"], string> = {
  waves: "DSA / INTERVIEW",
  matrix: "RUNTIME / DOCKER",
  lattice: "SECURITY / RLS",
  orbit: "REAL-TIME / WS",
};

const BlogCoverArt = ({ pattern, category }: BlogCoverArtProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`blog-cover-art pattern-${pattern}`} aria-hidden="true">
      <div className="cover-ambient-glow" />
      <div className="cover-shimmer-bg" />
      <svg viewBox="0 0 480 220" fill="none" className="cover-svg">
        <defs>
          <pattern id={`grid-${pattern}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" stroke="currentColor" strokeOpacity="0.09" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="480" height="220" fill={`url(#grid-${pattern})`} />

        {pattern === "matrix" && (
          <g>
            <motion.rect
              x="56"
              y="32"
              width="138"
              height="156"
              rx="5"
              stroke="var(--accent)"
              strokeWidth="1.4"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: EDITORIAL_EASE }}
            />
            <motion.rect
              x="216"
              y="32"
              width="208"
              height="68"
              rx="5"
              stroke="currentColor"
              strokeOpacity="0.34"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, delay: 0.14, ease: EDITORIAL_EASE }}
            />
            <motion.rect
              x="216"
              y="120"
              width="208"
              height="68"
              rx="5"
              stroke="var(--signal)"
              strokeOpacity="0.72"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, delay: 0.28, ease: EDITORIAL_EASE }}
            />
            <line x1="194" y1="66" x2="216" y2="66" stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="194" y1="154" x2="216" y2="154" stroke="var(--signal)" strokeWidth="1.5" />
            <motion.circle
              cx="125"
              cy="110"
              r="24"
              stroke="var(--accent)"
              strokeDasharray="4 4"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "125px 110px" }}
            />
            <circle cx="125" cy="110" r="6" fill="var(--accent)" />
          </g>
        )}

        {pattern === "lattice" && (
          <g>
            <motion.circle
              cx="240"
              cy="110"
              r="76"
              stroke="var(--accent)"
              strokeOpacity="0.58"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.35, ease: EDITORIAL_EASE }}
            />
            <motion.circle
              cx="240"
              cy="110"
              r="46"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeDasharray="3 5"
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "240px 110px" }}
            />
            <motion.polygon
              points="240,34 316,110 240,186 164,110"
              stroke="var(--accent)"
              strokeWidth="1.3"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, delay: 0.16, ease: EDITORIAL_EASE }}
            />
            <circle cx="240" cy="34" r="4" fill="var(--accent)" />
            <circle cx="316" cy="110" r="4" fill="var(--signal)" />
            <circle cx="240" cy="186" r="4" fill="var(--accent)" />
            <circle cx="164" cy="110" r="4" fill="var(--signal)" />
          </g>
        )}

        {pattern === "waves" && (
          <g>
            <motion.path
              d="M 32 76 Q 136 32, 240 76 T 448 76"
              stroke="var(--accent)"
              strokeWidth="1.5"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
            />
            <motion.path
              d="M 32 110 Q 136 66, 240 110 T 448 110"
              stroke="currentColor"
              strokeOpacity="0.4"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, delay: 0.14, ease: EDITORIAL_EASE }}
            />
            <motion.path
              d="M 32 144 Q 136 100, 240 144 T 448 144"
              stroke="var(--signal)"
              strokeOpacity="0.72"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, delay: 0.28, ease: EDITORIAL_EASE }}
            />
            <line x1="240" y1="22" x2="240" y2="198" stroke="var(--accent)" strokeDasharray="4 4" />
            <motion.circle
              cx="240"
              cy="110"
              r="7"
              fill="var(--accent)"
              animate={reduceMotion ? undefined : { scale: [1, 1.28, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "240px 110px" }}
            />
          </g>
        )}

        {pattern === "orbit" && (
          <g>
            <motion.ellipse
              cx="240"
              cy="110"
              rx="156"
              ry="54"
              transform="rotate(-12 240 110)"
              stroke="var(--accent)"
              strokeOpacity="0.65"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: EDITORIAL_EASE }}
            />
            <motion.ellipse
              cx="240"
              cy="110"
              rx="156"
              ry="54"
              transform="rotate(12 240 110)"
              stroke="currentColor"
              strokeOpacity="0.32"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, delay: 0.16, ease: EDITORIAL_EASE }}
            />
            <circle cx="240" cy="110" r="16" stroke="var(--signal)" strokeWidth="1.4" />
            <circle cx="240" cy="110" r="5" fill="var(--accent)" />
            <circle cx="382" cy="78" r="5" fill="var(--accent)" />
            <circle cx="98" cy="142" r="5" fill="var(--signal)" />
          </g>
        )}
      </svg>
      <span className="cover-art-tag">{category}</span>
      <span className="cover-art-brand">
        <BrandMonogram variant="mark" className="cover-sm-mark" />
        <span className="cover-art-code">{patternCodes[pattern]}</span>
      </span>
    </div>
  );
};

export default BlogCoverArt;
