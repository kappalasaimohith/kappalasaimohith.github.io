import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, type PanInfo } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Command,
  Download,
  Eye,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NavViewMenu } from "./NavViewMenu";
import { FluidAnchor, FluidButton, ThemeMorphIcon } from "@/components/FluidControls";
import { useTheme } from "@/components/useTheme";
import {
  FLUID_STAGGER,
  pickSpring,
  usePortfolioPreferences,
  useReducedMotion,
} from "@/motion";
import { smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: "projects", index: "01", label: "Work", type: "section" as const },
  { id: "about", index: "02", label: "About", type: "section" as const },
  { id: "experience", index: "03", label: "Experience", type: "section" as const },
  { id: "skills", index: "04", label: "Stack", type: "section" as const },
  { id: "blog", index: "05", label: "Blog", type: "route" as const, to: "/blog" },
  { id: "contact", index: "06", label: "Contact", type: "section" as const },
];

interface NavBarProps {
  onOpenCommand?: () => void;
  onOpenTerminal?: () => void;
}

const NavBar = ({ onOpenCommand, onOpenTerminal }: NavBarProps) => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { simpleView, toggleSimpleView, reduceMotion, toggleReduceMotion } =
    usePortfolioPreferences();
  const effectiveReduced = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";
  const isBlog = location.pathname.startsWith("/blog");
  const isProject = location.pathname.startsWith("/projects");

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 24,
        end: "max",
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
        onRefresh: (self) => setScrolled(self.scroll() > 24),
      });

      if (isHome) {
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "bottom-=48 bottom",
          end: "bottom bottom",
          onEnter: () => setActiveSection("contact"),
        });
      }
    });
    return () => ctx.revert();
  }, [isHome]);

  useEffect(() => {
    if (isBlog) {
      setActiveSection("blog");
      return;
    }
    if (isProject) {
      setActiveSection("projects");
      return;
    }
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const sectionIds = ["home", "projects", "about", "experience", "skills", "blog-preview", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(
              entry.target.id === "blog-preview" ? "blog" : entry.target.id,
            );
          }
        });
      },
      { rootMargin: "-36% 0px -50% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, isBlog, isProject]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHome) {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    smoothScrollTo(`#${id}`);
  };

  const handleSheetDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 85 || info.velocity.y > 380) {
      setMobileOpen(false);
    }
  };

  const smoothSpring = pickSpring("smooth", effectiveReduced);
  const snappySpring = pickSpring("snappy", effectiveReduced);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <motion.div
          className={`site-header-inner ${scrolled ? "is-scrolled" : ""}`}
          initial={false}
          animate={
            effectiveReduced
              ? { y: 0, scale: 1 }
              : {
                  y: scrolled ? 8 : 0,
                  scale: scrolled ? 0.982 : 1,
                }
          }
          transition={smoothSpring}
          style={{ transformOrigin: "top center" }}
        >
          <Link
            to="/"
            className="brand-mark"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                smoothScrollTo(0);
              }
            }}
            data-cursor="HOME"
            aria-label="Sai Mohith Kappala, return to top"
          >
            <BrandMonogram variant="lockup" showDescriptor />
          </Link>

          <LayoutGroup id="primary-nav">
            <nav className="desktop-nav" aria-label="Primary navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                if (item.type === "route") {
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      className={`desktop-nav-link ${isActive ? "is-active" : ""}`}
                      aria-current={isBlog ? "page" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="nav-active-pill"
                          transition={snappySpring}
                        />
                      )}
                      <span className="nav-idx">{item.index}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleSectionClick(e, item.id)}
                    className={`desktop-nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={snappySpring}
                      />
                    )}
                    <span className="nav-idx">{item.index}</span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          <div className="header-actions">
            {onOpenCommand && (
              <FluidButton
                type="button"
                magnetic={0.12}
                hoverLift={-1}
                className="cmd-trigger"
                onClick={onOpenCommand}
                aria-label="Open command palette (Ctrl+K or Cmd+K)"
                data-cursor="CMD"
              >
                <Command size={13} aria-hidden="true" />
                <span>K</span>
              </FluidButton>
            )}

            <NavViewMenu onOpenTerminal={onOpenTerminal} />

            <FluidButton
              type="button"
              magnetic={0.1}
              hoverLift={-1}
              className="theme-switch"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                toggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "light"}
              data-cursor="THEME"
            >
              <span className="theme-switch-icon" aria-hidden="true">
                <ThemeMorphIcon theme={theme} size={15} />
              </span>
              <span className="theme-switch-label">{theme === "dark" ? "LIGHT" : "DARK"}</span>
            </FluidButton>

            <FluidAnchor
              className="resume-cta"
              href="/Sai_Mohith_Kappala_Resume.pdf"
              download
              magnetic={0.16}
              data-cursor="PDF"
            >
              <Download size={14} aria-hidden="true" />
              <span>Résumé</span>
            </FluidAnchor>

            <motion.button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={effectiveReduced ? undefined : { scale: 0.92 }}
              transition={snappySpring}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <span className="hamburger-morph" aria-hidden="true">
                <motion.span
                  className="hamburger-bar"
                  animate={mobileOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
                  transition={snappySpring}
                />
                <motion.span
                  className="hamburger-bar"
                  animate={mobileOpen ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }}
                  transition={snappySpring}
                />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="mobile-drawer-sheet"
              style={{ transformOrigin: "top right" }}
              initial={effectiveReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -12 }}
              animate={effectiveReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={effectiveReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 24 }}
              transition={smoothSpring}
              drag={effectiveReduced ? false : "y"}
              dragConstraints={{ top: 0, bottom: 260 }}
              dragElastic={{ top: 0.06, bottom: 0.45 }}
              onDragEnd={handleSheetDragEnd}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-handle" aria-hidden="true">
                <span />
              </div>

              <div className="mobile-drawer-inner">
                <div className="mobile-drawer-label">DIRECTORY / 2026</div>
                <nav aria-label="Mobile navigation">
                  {navItems.map((item, idx) =>
                    item.type === "route" ? (
                      <motion.div
                        key={item.id}
                        initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          ...smoothSpring,
                          delay: effectiveReduced ? 0 : idx * FLUID_STAGGER.fast,
                        }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={`mobile-drawer-link ${activeSection === item.id ? "is-active" : ""}`}
                        >
                          <span className="mobile-link-num">{item.index}</span>
                          <span className="mobile-link-text">{item.label}</span>
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.a
                        key={item.id}
                        href={`/#${item.id}`}
                        onClick={(e) => handleSectionClick(e, item.id)}
                        className={`mobile-drawer-link ${activeSection === item.id ? "is-active" : ""}`}
                        initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          ...smoothSpring,
                          delay: effectiveReduced ? 0 : idx * FLUID_STAGGER.fast,
                        }}
                      >
                        <span className="mobile-link-num">{item.index}</span>
                        <span className="mobile-link-text">{item.label}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </motion.a>
                    ),
                  )}
                </nav>

                <div className="mobile-drawer-footer">
                  {!simpleView && (
                    <button
                      type="button"
                      className="mobile-drawer-action"
                      onClick={() => {
                        setMobileOpen(false);
                        if (onOpenTerminal) onOpenTerminal();
                        else window.dispatchEvent(new CustomEvent("sm-open-terminal"));
                      }}
                    >
                      <Terminal size={15} /> Interactive Terminal (`)
                    </button>
                  )}
                  {onOpenCommand && (
                    <button
                      type="button"
                      className="mobile-drawer-action"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenCommand();
                      }}
                    >
                      <Command size={15} /> Quick Command
                    </button>
                  )}
                  <button
                    type="button"
                    className="mobile-drawer-action"
                    onClick={toggleSimpleView}
                    aria-pressed={simpleView}
                  >
                    <Eye size={15} /> {simpleView ? "Simple View: ON" : "Simple View: OFF"}
                  </button>
                  <button
                    type="button"
                    className="mobile-drawer-action"
                    onClick={toggleReduceMotion}
                    aria-pressed={reduceMotion}
                  >
                    <Sparkles size={15} /> {reduceMotion ? "Reduce Motion: ON" : "Reduce Motion: OFF"}
                  </button>
                  <a
                    className="mobile-drawer-action"
                    href="/Sai_Mohith_Kappala_Resume.pdf"
                    download
                  >
                    <Download size={15} /> Download Résumé
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
