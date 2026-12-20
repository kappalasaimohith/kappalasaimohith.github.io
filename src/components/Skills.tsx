import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Grid3X3, Network } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, skillCategories } from "@/components/data/data";
import { featuredOrder } from "@/components/data/caseStudies";
import { RuleDraw, SplitText, TextScramble } from "@/components/MotionPrimitives";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";

gsap.registerPlugin(ScrollTrigger);

const explicitSkillProjects: Record<string, string[]> = {
  Python: ["Ecommerce Scraper"],
  JavaScript: ["Weather App", "Online Compiler", "Chat App"],
  TypeScript: ["Edit Sync", "Portfolio Website"],
  SQL: ["Visitor Management System"],
  HTML5: ["Weather App"],
  CSS3: ["Weather App"],
  React: ["Edit Sync", "Visitor Management System", "Portfolio Website", "Chat App", "NOTES-APP"],
  "Next.js": ["Online Compiler"],
  "Tailwind CSS": ["Portfolio Website", "Chat App", "NOTES-APP"],
  "shadcn/ui": ["Edit Sync", "Portfolio Website"],
  "Node.js": ["Online Compiler", "Visitor Management System", "Edit Sync", "Chat App", "Weather App", "NOTES-APP"],
  "Express.js": ["Chat App", "Weather App", "NOTES-APP"],
  "REST APIs": ["Online Compiler", "Weather App", "NOTES-APP"],
  WebSockets: ["Chat App"],
  Authentication: ["Visitor Management System", "Chat App", "NOTES-APP"],
  RBAC: ["Visitor Management System"],
  PostgreSQL: ["Visitor Management System", "Chat App"],
  MongoDB: ["Edit Sync", "NOTES-APP"],
  Supabase: ["Visitor Management System", "Edit Sync", "Chat App"],
  RLS: ["Visitor Management System"],
  "Schema Design": ["Visitor Management System", "Chat App", "NOTES-APP"],
  "Gemini API": ["Visitor Management System"],
  "LLM Integration": ["Visitor Management System", "Ecommerce Scraper"],
  Docker: ["Online Compiler"],
  Vercel: ["Online Compiler", "Visitor Management System", "Edit Sync", "Portfolio Website", "Chat App", "NOTES-APP"],
  Render: ["Weather App"],
};

const graphProjectNodes = [
  { title: "Online Compiler", slug: "online-compiler", techs: ["Next.js", "Node.js", "Docker", "Vercel"] },
  { title: "Visitor Management System", slug: "visitor-management", techs: ["React", "Node.js", "PostgreSQL", "Supabase", "Gemini API", "Vercel"] },
  { title: "Edit Sync", slug: "edit-sync", techs: ["React", "TypeScript", "Node.js", "MongoDB", "Supabase"] },
  { title: "Chat App", slug: null, techs: ["React", "Node.js", "WebSockets", "PostgreSQL", "Supabase"] },
  { title: "Ecommerce Scraper", slug: null, techs: ["Python"] },
] as const;

const graphTechNodes = [
  "Python",
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "WebSockets",
  "Gemini API",
  "Vercel",
] as const;

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"matrix" | "graph">("matrix");
  const [hoveredGraphTech, setHoveredGraphTech] = useState<string | null>("React");
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const snappySpring = pickSpring("snappy", reduceMotion);
  const gentleSpring = pickSpring("gentle", reduceMotion);

  // Restrained diagonal convergence driven by scroll
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const matrix = sectionRef.current?.querySelector<HTMLElement>(".skills-matrix");
      if (!matrix) return;

      gsap.fromTo(
        ".skills-domains",
        { x: -16, y: 10 },
        {
          x: 0,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: matrix,
            start: "top 92%",
            end: "top 40%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".skills-panel",
        { x: 16, y: 14, scale: 0.98 },
        {
          x: 0,
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: matrix,
            start: "top 92%",
            end: "top 40%",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion, viewMode]);

  const activeCategory = skillCategories[activeIndex];

  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const mappedTitles = explicitSkillProjects[selectedSkill];
    if (!mappedTitles) return [];
    return projects.filter((project) => mappedTitles.includes(project.title));
  }, [selectedSkill]);

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="section-shell">
        <div className="section-kicker-row">
          <TextScramble text="04 / TECHNICAL ECOSYSTEM" className="section-kicker" />
          <RuleDraw />
          <span className="section-meta-tag">STACK &amp; CAPABILITIES</span>
        </div>

        <div className="skills-header">
          <div>
            <h2 className="section-display-title">
              <SplitText
                text="A structured map of"
                mode="words"
                onViewport
                stagger={0.045}
              />
              <br />
              <SplitText
                text="how I build."
                mode="words"
                onViewport
                delay={0.16}
                italicWords={["how", "I", "build"]}
                stagger={0.045}
              />
            </h2>
          </div>

          <div className="skills-header-right">
            <motion.p
              className="skills-aside"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={gentleSpring}
            >
              Inspect technologies by domain or switch to the Relationship Graph to trace live
              connections between tools and shipped systems.
            </motion.p>

            <div className="skills-mode-switch" role="group" aria-label="Skills presentation mode">
              <button
                type="button"
                className={viewMode === "matrix" ? "is-active" : ""}
                onClick={() => setViewMode("matrix")}
                aria-pressed={viewMode === "matrix"}
                data-cursor="MATRIX"
              >
                {viewMode === "matrix" && (
                  <motion.span
                    layoutId="skills-view-pill"
                    className="skills-mode-pill"
                    transition={snappySpring}
                  />
                )}
                <Grid3X3 size={13} aria-hidden="true" />
                <span>Domain Matrix</span>
              </button>
              <button
                type="button"
                className={viewMode === "graph" ? "is-active" : ""}
                onClick={() => setViewMode("graph")}
                aria-pressed={viewMode === "graph"}
                data-cursor="GRAPH"
              >
                {viewMode === "graph" && (
                  <motion.span
                    layoutId="skills-view-pill"
                    className="skills-mode-pill"
                    transition={snappySpring}
                  />
                )}
                <Network size={13} aria-hidden="true" />
                <span>Relationship Graph</span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === "matrix" ? (
            <motion.div
              key="matrix"
              className="skills-matrix"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
              transition={smoothSpring}
            >
              <div className="skills-domains" role="tablist" aria-label="Technical domains">
                {skillCategories.map((category, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={category.category}
                      type="button"
                      id={`domain-tab-${index}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="domain-panel"
                      tabIndex={isActive ? 0 : -1}
                      className={`domain-tab ${isActive ? "is-active" : ""}`}
                      onClick={() => {
                        setActiveIndex(index);
                        setSelectedSkill(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                        e.preventDefault();
                        const next =
                          (index + (e.key === "ArrowDown" ? 1 : skillCategories.length - 1)) %
                          skillCategories.length;
                        setActiveIndex(next);
                        setSelectedSkill(null);
                        document.getElementById(`domain-tab-${next}`)?.focus();
                      }}
                      data-cursor="SELECT"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-domain-indicator"
                          className="domain-active-bar"
                          transition={snappySpring}
                        />
                      )}
                      <span className="domain-num">0{index + 1}</span>
                      <span className="domain-name">{category.category}</span>
                      <span className="domain-count">
                        {String(category.skills.length).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="domain-panel"
                role="tabpanel"
                aria-labelledby={`domain-tab-${activeIndex}`}
                className="skills-panel"
              >
                <div className="skills-panel-head">
                  <div>
                    <span className="panel-domain-tag">DOMAIN 0{activeIndex + 1}</span>
                    <h3>{activeCategory.category}</h3>
                  </div>
                  <span className="panel-skill-count">
                    {activeCategory.skills.length} TECHNOLOGIES
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.category}
                    className="skills-tile-grid"
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={snappySpring}
                  >
                    {activeCategory.skills.map((skill, idx) => {
                      const isSelected = selectedSkill === skill;
                      return (
                        <motion.button
                          key={skill}
                          type="button"
                          className={`skill-tile ${isSelected ? "is-selected" : ""}`}
                          onClick={() => setSelectedSkill(isSelected ? null : skill)}
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{
                            ...snappySpring,
                            delay: reduceMotion ? 0 : Math.min(idx * 0.02, 0.16),
                          }}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                          data-cursor="TRACE"
                        >
                          <span className="skill-tile-idx">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="skill-tile-name">{skill}</span>
                          <span className="skill-tile-dot" aria-hidden="true" />
                        </motion.button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

                <div className="skills-trace-bar">
                  {selectedSkill ? (
                    <motion.div
                      className="trace-active"
                      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      <span className="trace-label">
                        USED IN PROJECTS ({selectedSkill}):
                      </span>
                      {matchedProjects.length > 0 ? (
                        <div className="trace-links">
                          {matchedProjects.map((proj) => {
                            const caseStudy = featuredOrder.find((f) => f.title === proj.title);
                            if (caseStudy) {
                              return (
                                <Link
                                  key={proj.title}
                                  to={`/projects/${caseStudy.slug}`}
                                  className="trace-project-pill"
                                >
                                  <span>{proj.title}</span>
                                  <ArrowUpRight size={12} aria-hidden="true" />
                                </Link>
                              );
                            }
                            return (
                              <a
                                key={proj.title}
                                href={proj.demo || proj.github || "#projects"}
                                target={proj.demo || proj.github ? "_blank" : undefined}
                                rel={proj.demo || proj.github ? "noreferrer" : undefined}
                                className="trace-project-pill"
                              >
                                <span>{proj.title}</span>
                                <ArrowUpRight size={12} aria-hidden="true" />
                              </a>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="trace-note">
                          {["Windows Server", "Active Directory", "Access Control"].includes(selectedSkill)
                            ? "Applied in enterprise Windows Server & Active Directory administration at Tata Consultancy Services (TCS)."
                            : ["Ollama (LLaMA 3.2B)", "DeepSeek API", "Apify"].includes(selectedSkill)
                              ? "Applied in production AI pipeline work during Suproc internship."
                              : ["Django", "Ant Design"].includes(selectedSkill)
                                ? "Applied in full-stack recruitment platform engineering at GA Digital Solutions."
                                : ["C/C++", "Java", "CMake", "Google Test (gtest)", "Linux", "Shell Scripting"].includes(selectedSkill)
                                  ? "Core systems, Linux tooling, unit testing, and 700+ DSA problem solving."
                                  : "Applied across core development workflows and tooling."}
                        </span>
                      )}
                    </motion.div>
                  ) : (
                    <span className="trace-hint">
                      Tip: click any technology tile above to trace the projects where it is used.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="graph"
              className="skills-graph-shell"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
              transition={smoothSpring}
            >
              <div className="skills-graph-meta">
                <span>INTERACTIVE DEPENDENCY MAP · CLICK OR HOVER A TECHNOLOGY</span>
                <span>{hoveredGraphTech ?? "SELECT NODE"}</span>
              </div>

              <div className="skills-graph-board">
                <div className="graph-col graph-tech-col">
                  <span className="graph-col-label">TECHNOLOGIES</span>
                  {graphTechNodes.map((tech) => {
                    const active = hoveredGraphTech === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        className={`graph-node ${active ? "is-active" : ""}`}
                        onMouseEnter={() => setHoveredGraphTech(tech)}
                        onFocus={() => setHoveredGraphTech(tech)}
                        onClick={() => setHoveredGraphTech(tech)}
                        data-cursor="NODE"
                      >
                        <span>{tech}</span>
                        <span className="graph-node-dot" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <svg
                  className="graph-wires-svg"
                  viewBox="0 0 360 460"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {graphTechNodes.map((tech, tIdx) => {
                    const y1 = 36 + (tIdx / (graphTechNodes.length - 1)) * 390;
                    return graphProjectNodes.map((proj, pIdx) => {
                      const connected = (proj.techs as readonly string[]).includes(tech);
                      if (!connected) return null;
                      const y2 = 64 + (pIdx / (graphProjectNodes.length - 1)) * 332;
                      const isActive = hoveredGraphTech === tech;
                      const path = `M 0 ${y1} C 180 ${y1}, 180 ${y2}, 360 ${y2}`;
                      return (
                        <motion.path
                          key={`${tech}-${proj.title}`}
                          d={path}
                          fill="none"
                          stroke={isActive ? "var(--accent)" : "var(--border-medium)"}
                          strokeWidth={isActive ? 2.1 : 1}
                          strokeOpacity={isActive ? 0.95 : 0.4}
                          initial={reduceMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={gentleSpring}
                        />
                      );
                    });
                  })}
                </svg>

                <div className="graph-col graph-project-col">
                  <span className="graph-col-label">PORTFOLIO SYSTEMS</span>
                  {graphProjectNodes.map((proj) => {
                    const active =
                      hoveredGraphTech !== null &&
                      (proj.techs as readonly string[]).includes(hoveredGraphTech);
                    const content = (
                      <>
                        <span className="graph-proj-dot" aria-hidden="true" />
                        <span className="graph-proj-title">{proj.title}</span>
                        {proj.slug && <ArrowUpRight size={13} aria-hidden="true" />}
                      </>
                    );

                    return proj.slug ? (
                      <Link
                        key={proj.title}
                        to={`/projects/${proj.slug}`}
                        className={`graph-project-node ${active ? "is-active" : ""}`}
                        data-cursor="CASE STUDY"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div
                        key={proj.title}
                        className={`graph-project-node ${active ? "is-active" : ""}`}
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
