import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Command,
  Expand,
  Eye,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import { email, info, socialLinks } from "@/components/data/data";
import { useTheme } from "@/components/useTheme";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";
import { usePortfolioPreferences, useReducedMotion } from "@/motion";
import {
  KineticRoleRotator,
  SplitText,
  TextScramble,
} from "@/components/MotionPrimitives";
import { EDITORIAL_EASE, smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

const AUTOCOMPLETE_BASE = [
  "help",
  "about",
  "projects",
  "open",
  "skills",
  "experience",
  "blog",
  "resume",
  "contact",
  "theme",
  "switch",
  "clear",
];

const quickPrompts = ["experience", "open online-compiler", "chess", "neofetch"];

const heroRoles = [
  "FULL-STACK DEVELOPER & SOFTWARE ENGINEER",
  "ASE · WINDOWS SYSTEMS ADMINISTRATOR @ TCS",
  "DOCKER RUNTIME & SYSTEMS ARCHITECT",
  "APPLIED AI WORKFLOW ENGINEER",
];

const formatIstTime = () => {
  try {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
    return `${formatted} IST`;
  } catch {
    return "UTC+05:30";
  }
};

interface HeroProps {
  onOpenCommand?: () => void;
  onOpenTerminal?: () => void;
}

const Hero = ({ onOpenCommand, onOpenTerminal }: HeroProps) => {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([
    "session initialized — type `help`, press Tab to autocomplete, or press ` anytime",
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [localTime, setLocalTime] = useState<string>(() => formatIstTime());
  const [typedOutput, setTypedOutput] = useState<{ lineIdx: number; text: string } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const typingTimerRef = useRef<number | null>(null);
  const enginePromiseRef = useRef<Promise<typeof import("@/lib/terminalEngine")> | null>(null);

  const reduceMotion = useReducedMotion();
  const { simpleView, toggleSimpleView } = usePortfolioPreferences();
  const isCompactViewport =
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const { theme, toggleTheme, setThemeMode } = useTheme();
  const { environment, switchEnvironment } = usePortfolioEnvironment();
  const navigate = useNavigate();

  const loadTerminalEngine = () => {
    if (!enginePromiseRef.current) {
      enginePromiseRef.current = import("@/lib/terminalEngine");
    }
    return enginePromiseRef.current;
  };

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-5.5, 5.5]), {
    stiffness: 140,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [5.5, -5.5]), {
    stiffness: 140,
    damping: 22,
  });
  const spotlightX = useSpring(useTransform(pointerX, [-1, 1], [-32, 32]), {
    stiffness: 90,
    damping: 20,
  });
  const spotlightY = useSpring(useTransform(pointerY, [-1, 1], [-24, 24]), {
    stiffness: 90,
    damping: 20,
  });

  const github = socialLinks.find((link) => link.label === "GitHub")?.href;
  const linkedin = socialLinks.find((link) => link.label === "LinkedIn")?.href;

  // Scroll-scrubbed cinematic camera pull-through & orbital depth
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.15,
        },
      });

      tl.to(".hero-line-first-drift", { xPercent: -6.5, ease: "none" }, 0)
        .to(".hero-line-second-drift", { xPercent: 7.5, ease: "none" }, 0)
        .to(".hero-display-wrap", { scale: 1.055, y: -26, ease: "none" }, 0)
        .to(
          ".hero-console-wrap",
          { y: -58, rotateX: 7, scale: 0.94, transformPerspective: 1100, ease: "none" },
          0,
        )
        .to(".hero-grid-bg", { y: 64, scale: 1.1, ease: "none" }, 0)
        .to(".hero-orbital-backdrop", { rotate: 24, scale: 1.14, opacity: 0.2, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, [reduceMotion]);

  useEffect(() => {
    setLocalTime(formatIstTime());
    const interval = window.setInterval(() => setLocalTime(formatIstTime()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
    };
  }, []);

  const executeCommand = async (raw: string) => {
    const entered = raw.trim();
    if (!entered) return;

    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    const { executeTerminalCommand } = await loadTerminalEngine();
    const result = executeTerminalCommand(entered, {
      navigate,
      scrollTo: (section) => smoothScrollTo(`#${section}`),
      toggleTheme: () => toggleTheme(),
      setTheme: (next) => setThemeMode(next),
      currentTheme: theme,
      switchEnvironment: (env) => switchEnvironment(env),
      currentEnvironment: environment,
    });

    setCommand("");
    setHistoryIndex(-1);

    if (result.clear) {
      setTypedOutput(null);
      setHistory(result.lines);
      return;
    }

    setHistory((prev) => {
      const next = [...prev, `$ ${entered}`, ...result.lines].slice(-12);
      const outIdx = next.length - 1;
      const singleLine = result.lines[result.lines.length - 1] ?? "";

      if (!reduceMotion && result.lines.length === 1 && singleLine) {
        let charIdx = 0;
        setTypedOutput({ lineIdx: outIdx, text: "" });
        typingTimerRef.current = window.setInterval(() => {
          charIdx += 2;
          if (charIdx >= singleLine.length) {
            setTypedOutput(null);
            if (typingTimerRef.current) {
              window.clearInterval(typingTimerRef.current);
              typingTimerRef.current = null;
            }
          } else {
            setTypedOutput({ lineIdx: outIdx, text: singleLine.slice(0, charIdx) });
          }
        }, 12);
      } else {
        setTypedOutput(null);
      }
      return next;
    });
  };

  const handleTerminalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void executeCommand(command);
  };

  const handleTerminalKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const prefix = command.trim().toLowerCase();
      if (!prefix) {
        setHistory((prev) => [...prev, `commands: ${AUTOCOMPLETE_BASE.join(" · ")}`].slice(-12));
        return;
      }
      const { getAutocompleteResult } = await loadTerminalEngine();
      const { completed, matches } = getAutocompleteResult(command);
      if (completed) {
        setCommand(completed);
      } else if (matches.length > 0) {
        setHistory((prev) => [...prev, `matches: ${matches.join(" · ")}`].slice(-12));
      }
      return;
    }

    const submittedCommands = history
      .filter((line) => line.startsWith("$ "))
      .map((line) => line.slice(2))
      .reverse();
    if (!submittedCommands.length) return;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = Math.min(historyIndex + 1, submittedCommands.length - 1);
      setHistoryIndex(nextIndex);
      setCommand(submittedCommands[nextIndex] ?? "");
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(nextIndex);
      setCommand(nextIndex === -1 ? "" : submittedCommands[nextIndex]);
    }
  };

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-grid-bg" aria-hidden="true" />
      <motion.div
        className="hero-ambient"
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: spotlightX, y: spotlightY }}
      />

      {/* Ambient Architectural Orbital Backdrop (GPU CSS loop, hidden on mobile) */}
      <div className="hero-orbital-backdrop" aria-hidden="true">
        <svg viewBox="0 0 600 600" fill="none" className="hero-orbital-svg">
          <circle
            cx="300"
            cy="300"
            r="268"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="orbital-ring-outer"
          />
          <circle
            cx="300"
            cy="300"
            r="196"
            stroke="var(--accent)"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 14"
            className="orbital-ring-inner"
          />
          <line x1="300" y1="10" x2="300" y2="590" stroke="currentColor" strokeOpacity="0.06" />
          <line x1="10" y1="300" x2="590" y2="300" stroke="currentColor" strokeOpacity="0.06" />
        </svg>
      </div>

      <div className="hero-container">
        {/* Stage 1: Coordinate Metadata & Scramble Decode */}
        <motion.div
          className="hero-meta-bar"
          initial={reduceMotion || isCompactViewport ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        >
          <div className="hero-status">
            <span className="status-beacon" aria-hidden="true" />
            <TextScramble
              text="OPEN TO FULL-TIME ENGINEERING ROLES"
              trigger="mount"
              durationMs={480}
            />
          </div>
          <div className="hero-coordinates">
            <TextScramble text="SM® / FOLIO 2026" trigger="mount" durationMs={440} />
            <span className="coord-sep" aria-hidden="true">·</span>
            <span>{localTime || "IST"}</span>
          </div>
        </motion.div>

        {/* Stage 2: Zoom-Settle Character Kinetic Headline (no opacity:0 LCP blocking) */}
        <div className="hero-display-wrap">
          <h1 className="hero-display" aria-label={info.name}>
            <span className="hero-line-mask hero-line-first-drift">
              {isCompactViewport || reduceMotion ? (
                <span className="hero-line">SAI MOHITH</span>
              ) : (
                <SplitText
                  text="SAI MOHITH"
                  mode="chars"
                  delay={0.04}
                  stagger={0.025}
                  zoom
                  className="hero-line"
                />
              )}
            </span>
            <span className="hero-line-mask hero-line-second-drift">
              <motion.span
                className="hero-line hero-line-second"
                initial={
                  reduceMotion || isCompactViewport
                    ? false
                    : { y: "96%", rotateX: -18, scale: 1.08 }
                }
                animate={{ y: "0%", rotateX: 0, scale: 1 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EDITORIAL_EASE }}
              >
                <em className="hero-editorial-word">Kappala</em>
                <span className="hero-dot" aria-hidden="true">.</span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Stage 3: Rotating 3D Role + Narrative (immediate LCP visibility) + CTAs + 3D Console */}
        <div className="hero-split">
          <div className="hero-narrative">
            <div className="hero-role-kicker">
              <KineticRoleRotator roles={heroRoles} />
            </div>

            <p className="hero-lead">
              I build software from the <em className="editorial-italic">system</em>{" "}
              <em className="editorial-italic">boundary</em> up—Docker-isolated code execution,
              PostgreSQL Row Level Security, real-time WebSockets, and AI workflows grounded in{" "}
              <em className="editorial-italic">real</em>{" "}
              <em className="editorial-italic">utility</em>.
            </p>

            <motion.div
              className="hero-cta-row"
              initial={reduceMotion || isCompactViewport ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: EDITORIAL_EASE }}
            >
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("#projects");
                }}
                data-magnetic="0.22"
                data-cursor="EXPLORE"
              >
                <span>Explore selected works</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("#contact");
                }}
                data-magnetic="0.18"
                data-cursor="CONTACT"
              >
                <span>Start a conversation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {onOpenCommand && (
                <button
                  type="button"
                  className="btn-ghost-cmd"
                  onClick={onOpenCommand}
                  data-cursor="CMD"
                >
                  <Command size={13} aria-hidden="true" />
                  <span>Quick Command</span>
                </button>
              )}
            </motion.div>

            <div className="hero-socials">
              {github && (
                <a href={github} target="_blank" rel="noreferrer" data-cursor="GITHUB">
                  <Github size={14} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noreferrer" data-cursor="LINKEDIN">
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              <a href={`mailto:${email}`} data-cursor="EMAIL">
                <Mail size={14} aria-hidden="true" />
                <span>{email}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <motion.div
            className="hero-console-wrap"
            initial={
              reduceMotion || isCompactViewport
                ? false
                : { scale: 1.03, y: 16 }
            }
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.64, delay: 0.2, ease: EDITORIAL_EASE }}
            style={reduceMotion || isCompactViewport ? undefined : { rotateX, rotateY, transformPerspective: 1150 }}
          >
            <div className="studio-console">
              <div className="console-header">
                <div className="console-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="console-title">
                  <BrandMonogram variant="mark" className="console-sm-mark" />
                  <Terminal size={12} aria-hidden="true" />
                  <span>SAI / WORKSPACE.SH</span>
                </div>
                <div className="console-header-actions">
                  <button
                    type="button"
                    className={`console-simple-btn ${simpleView ? "is-active" : ""}`}
                    onClick={toggleSimpleView}
                    aria-pressed={simpleView}
                    title={
                      simpleView
                        ? "Exit simple view and restore interactive shell & mini-games"
                        : "Enable simple view without interactive overlays"
                    }
                    aria-label={simpleView ? "Exit simple view" : "Enable simple view"}
                  >
                    <Eye size={11} aria-hidden="true" />
                    <span>{simpleView ? "SIMPLE ON" : "SIMPLE"}</span>
                  </button>

                  {!simpleView ? (
                    <button
                      type="button"
                      className="console-expand-btn"
                      onClick={() =>
                        onOpenTerminal
                          ? onOpenTerminal()
                          : window.dispatchEvent(new CustomEvent("sm-open-terminal"))
                      }
                      title="Open fullscreen global terminal (`)"
                      aria-label="Open global terminal overlay"
                    >
                      <Expand size={11} aria-hidden="true" />
                      <span>EXPAND (`)</span>
                    </button>
                  ) : (
                    <span className="console-badge">PROFILE OVERVIEW</span>
                  )}
                </div>
              </div>

              <div className="console-specs">
                <div>
                  <small>ROLE · FOCUS</small>
                  <span>ASE @ TCS · Full-Stack &amp; AI</span>
                </div>
                <div>
                  <small>DSA · OFF-SCREEN</small>
                  <span>700+ Solved (LC 1828) · Chess</span>
                </div>
              </div>

              {simpleView ? (
                <div className="console-simple-summary">
                  <p>
                    Simple view active — terminal overlays and mini-games are paused. Jump straight
                    to verified work, experience, or résumé links in one click.
                  </p>
                  <div className="console-simple-links">
                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollTo("#projects");
                      }}
                    >
                      Selected Works
                    </a>
                    <a
                      href="#experience"
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollTo("#experience");
                      }}
                    >
                      Experience (TCS)
                    </a>
                    <a href="/Sai_Mohith_Kappala_Resume.pdf" download>
                      Résumé PDF
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="console-log" ref={logRef} aria-live="polite" aria-label="Workspace shell output">
                    {history.map((line, index) => {
                      const isTyping = typedOutput && typedOutput.lineIdx === index;
                      return (
                        <p
                          key={`${index}-${line}`}
                          className={line.startsWith("$ ") ? "is-input" : "is-output"}
                        >
                          {isTyping ? typedOutput.text : line}
                          {isTyping && <span className="console-caret" aria-hidden="true">▌</span>}
                        </p>
                      );
                    })}
                  </div>

                  <div className="console-chips" aria-label="Quick shell commands">
                    {quickPrompts.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => void executeCommand(cmd)}
                        data-cursor="RUN"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>

                  <form className="console-form" onSubmit={handleTerminalSubmit}>
                    <label htmlFor="workspace-command" className="console-prompt">
                      <span>›</span>
                      <span className="sr-only">Enter a workspace command</span>
                    </label>
                    <input
                      id="workspace-command"
                      value={command}
                      onFocus={() => void loadTerminalEngine()}
                      onChange={(event) => setCommand(event.target.value)}
                      onKeyDown={(event) => void handleTerminalKeyDown(event)}
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="type `help`, `open`, `sudo hire-me`, or Tab..."
                    />
                    <button type="submit" aria-label="Run command" data-cursor="RUN">
                      <ArrowRight size={14} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#projects"
        className="hero-scroll-cue"
        onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("#projects");
        }}
        aria-label="Scroll to selected works"
      >
        <span className="scroll-cue-line" aria-hidden="true" />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
};

export default Hero;
