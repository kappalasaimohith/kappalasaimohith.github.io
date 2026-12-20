import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import {
  ArrowUpRight,
  Command,
  Download,
  Eye,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "@/components/useTheme";
import { usePortfolioPreferences } from "@/motion";
import { smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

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

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-header-inner">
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
                    <span className="nav-idx">{item.index}</span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="nav-active-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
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
                  <span className="nav-idx">{item.index}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            {!simpleView && (
              <button
                type="button"
                className="cmd-trigger"
                onClick={() =>
                  onOpenTerminal
                    ? onOpenTerminal()
                    : window.dispatchEvent(new CustomEvent("sm-open-terminal"))
                }
                aria-label="Open global interactive terminal (Backtick key)"
                title="Open terminal (`)"
                data-cursor="SHELL"
              >
                <Terminal size={13} aria-hidden="true" />
                <span>`</span>
              </button>
            )}

            {onOpenCommand && (
              <button
                type="button"
                className="cmd-trigger"
                onClick={onOpenCommand}
                aria-label="Open command palette (Ctrl+K or Cmd+K)"
                data-cursor="CMD"
              >
                <Command size={13} aria-hidden="true" />
                <span>K</span>
              </button>
            )}

            <button
              type="button"
              className={`header-pref-btn ${simpleView ? "is-active" : ""}`}
              onClick={toggleSimpleView}
              aria-pressed={simpleView}
              aria-label={simpleView ? "Exit simple view" : "Enable simple view without games or terminal overlays"}
              title="Simple view (disables games & overlays)"
            >
              <Eye size={13} aria-hidden="true" />
              <span className="header-pref-label">SIMPLE VIEW</span>
            </button>

            <button
              type="button"
              className={`header-pref-btn ${reduceMotion ? "is-active" : ""}`}
              onClick={toggleReduceMotion}
              aria-pressed={reduceMotion}
              aria-label={reduceMotion ? "Disable reduced motion" : "Reduce motion animations"}
              title="Toggle Reduce motion"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span className="header-pref-label">{reduceMotion ? "REDUCED" : "MOTION"}</span>
            </button>

            <button
              type="button"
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
              <motion.span
                key={theme}
                className="theme-switch-icon"
                initial={{ rotate: -65, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </motion.span>
              <span className="theme-switch-label">{theme === "dark" ? "LIGHT" : "DARK"}</span>
            </button>

            <a
              className="resume-cta"
              href="/Sai_Mohith_Kappala_Resume.pdf"
              download
              data-magnetic="0.18"
              data-cursor="PDF"
            >
              <Download size={14} aria-hidden="true" />
              <span>Résumé</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-drawer-inner">
              <div className="mobile-drawer-label">DIRECTORY / 2026</div>
              <nav aria-label="Mobile navigation">
                {navItems.map((item, idx) =>
                  item.type === "route" ? (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
