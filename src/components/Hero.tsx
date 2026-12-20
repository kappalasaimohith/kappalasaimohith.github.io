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
import {
  FLUID_STAGGER,
  SPRINGS,
  pickSpring,
  usePointerDepth,
  usePortfolioPreferences,
  useReducedMotion,
} from "@/motion";
import { FluidAnchor, FluidButton } from "@/components/FluidControls";
import { KineticRoleRotator } from "@/components/MotionPrimitives";
import { smoothScrollTo } from "@/lib/motion";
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
  const [terminalFocused, setTerminalFocused] = useState(false);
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

  // Multi-layer cursor-reactive depth powered by smoothed SPRINGS.gentle (0 React re-renders)
  const depth = usePointerDepth(12, 8);
  const orbitalX = useSpring(useTransform(depth.normX, [-1, 1], [-8, 8]), SPRINGS.gentle);
  const orbitalY = useSpring(useTransform(depth.normY, [-1, 1], [-6, 6]), SPRINGS.gentle);
  const headingParallaxX = useSpring(useTransform(depth.normX, [-1, 1], [3, -3]), SPRINGS.gentle);
  const headingParallaxY = useSpring(useTransform(depth.normY, [-1, 1], [2, -2]), SPRINGS.gentle);
  const consoleRotateY = useSpring(useTransform(depth.normX, [-1, 1], [-3.2, 3.2]), SPRINGS.smooth);
  const consoleRotateX = useSpring(useTransform(depth.normY, [-1, 1], [3.2, -3.2]), SPRINGS.smooth);

  const github = socialLinks.find((link) => link.label === "GitHub")?.href;
  const linkedin = socialLinks.find((link) => link.label === "LinkedIn")?.href;

  // Restrained scroll-linked depth layers tied directly to scroll position
  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.to(".hero-display-wrap", { y: -18, ease: "none" }, 0)
        .to(".hero-console-wrap", { y: -32, ease: "none" }, 0)
        .to(".hero-grid-bg", { y: 32, ease: "none" }, 0)
        .to(".hero-orbital-backdrop", { y: 20, opacity: 0.35, ease: "none" }, 0);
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

  const gentleSpring = pickSpring("gentle", reduceMotion);
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const snappySpring = pickSpring("snappy", reduceMotion);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section"
      onPointerMove={depth.handlers.onPointerMove}
      onPointerLeave={depth.handlers.onPointerLeave}
    >
      <div className="hero-grid-bg" aria-hidden="true" />
      <motion.div
        className="hero-ambient"
        aria-hidden="true"
        style={!depth.enabled ? undefined : { x: depth.x, y: depth.y }}
      />

      {/* Ambient Architectural Orbital Backdrop with subtle cursor depth */}
      <motion.div
        className="hero-orbital-backdrop"
        aria-hidden="true"
        style={!depth.enabled || isCompactViewport ? undefined : { x: orbitalX, y: orbitalY }}
      >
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
      </motion.div>

      <div className="hero-container">
        {/* Stage 1: Calm metadata settle */}
        <motion.div
          className="hero-meta-bar"
          initial={reduceMotion || isCompactViewport ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={gentleSpring}
        >
          <div className="hero-status">
            <span className="status-beacon" aria-hidden="true" />
            <span>OPEN TO FULL-TIME ENGINEERING ROLES</span>
          </div>
          <div className="hero-coordinates">
            <span>SM® / FOLIO 2026</span>
            <span className="coord-sep" aria-hidden="true">·</span>
            <span>{localTime || "IST"}</span>
          </div>
        </motion.div>

        {/* Stage 2: Soft line-mask spring rises with pointer depth (opacity stays 1 for instant LCP) */}
        <motion.div
          className="hero-display-wrap"
          style={
            !depth.enabled || isCompactViewport
              ? undefined
              : { x: headingParallaxX, y: headingParallaxY }
          }
        >
          <h1 className="hero-display" aria-label={info.name}>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line"
                initial={
                  reduceMotion || isCompactViewport
                    ? false
                    : { y: 18, opacity: 0.85 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={gentleSpring}
              >
                SAI MOHITH
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line hero-line-second"
                initial={
                  reduceMotion || isCompactViewport
                    ? false
                    : { y: 18, opacity: 0.85 }
                }
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  ...gentleSpring,
                  delay: reduceMotion ? 0 : FLUID_STAGGER.items,
                }}
              >
                <em className="hero-editorial-word">Kappala</em>
                <span className="hero-dot" aria-hidden="true">.</span>
              </motion.span>
            </span>
          </h1>
        </motion.div>

        {/* Stage 3: Role + Narrative + Magnetic Spring CTAs + Tilt Console */}
        <div className="hero-split">
          <div className="hero-narrative">
            <div className="hero-role-kicker">
              <KineticRoleRotator roles={heroRoles} />
            </div>

            <motion.p
              className="hero-lead"
              initial={reduceMotion || isCompactViewport ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ ...gentleSpring, delay: reduceMotion ? 0 : 0.05 }}
            >
              I build software from the <em className="editorial-italic">system</em>{" "}
              <em className="editorial-italic">boundary</em> up—Docker-isolated code execution,
              PostgreSQL Row Level Security, real-time WebSockets, and AI workflows grounded in{" "}
              <em className="editorial-italic">real</em>{" "}
              <em className="editorial-italic">utility</em>.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={reduceMotion || isCompactViewport ? false : { y: 12, opacity: 0.01 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ ...gentleSpring, delay: reduceMotion ? 0 : 0.095 }}
            >
              <FluidAnchor
                href="#projects"
                className="btn-primary"
                magnetic={0.18}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("#projects");
                }}
                data-cursor="EXPLORE"
              >
                <span>Explore selected works</span>
                <ArrowDown size={15} aria-hidden="true" />
              </FluidAnchor>
              <FluidAnchor
                href="#contact"
                className="btn-secondary"
                magnetic={0.15}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("#contact");
                }}
                data-cursor="CONTACT"
              >
                <span>Start a conversation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </FluidAnchor>
              {onOpenCommand && (
                <FluidButton
                  type="button"
                  className="btn-ghost-cmd"
                  magnetic={0.12}
                  onClick={onOpenCommand}
                  data-cursor="CMD"
                >
                  <Command size={13} aria-hidden="true" />
                  <span>Quick Command</span>
                </FluidButton>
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
                : { y: 16, scale: 0.985, opacity: 0.01 }
            }
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ ...smoothSpring, delay: reduceMotion ? 0 : 0.09 }}
            style={
              !depth.enabled || isCompactViewport
                ? undefined
                : { rotateX: consoleRotateX, rotateY: consoleRotateY, transformPerspective: 1200 }
            }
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
                  <span>850+ Solved (LC 1828) · Chess</span>
                </div>
              </div>

              {simpleView ? (
                <div className="console-simple-summary">
                  <p>
                    Simple view active — terminal overlays and mini-games are paused. Jump straight
                    to selected work, experience, or résumé links in one click.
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
                        <motion.p
                          key={`${index}-${line}`}
                          className={line.startsWith("$ ") ? "is-input" : "is-output"}
                          initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={snappySpring}
                        >
                          {isTyping ? typedOutput.text : line}
                          {isTyping && (
                            <motion.span
                              className="console-caret"
                              aria-hidden="true"
                              animate={{ opacity: [1, 0.25, 1] }}
                              transition={{ repeat: Infinity, duration: 0.85, ease: "easeInOut" }}
                            >
                              ▌
                            </motion.span>
                          )}
                        </motion.p>
                      );
                    })}
                  </div>

                  <div className="console-chips" aria-label="Quick shell commands">
                    {quickPrompts.map((cmd) => (
                      <motion.button
                        key={cmd}
                        type="button"
                        onClick={() => void executeCommand(cmd)}
                        whileHover={reduceMotion ? undefined : { y: -1 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                        transition={snappySpring}
                        data-cursor="RUN"
                      >
                        {cmd}
                      </motion.button>
                    ))}
                  </div>

                  <form className={`console-form ${terminalFocused ? "is-focused" : ""}`} onSubmit={handleTerminalSubmit}>
                    <motion.label
                      htmlFor="workspace-command"
                      className="console-prompt"
                      animate={reduceMotion ? undefined : { x: terminalFocused ? 2 : 0 }}
                      transition={snappySpring}
                    >
                      <span>›</span>
                      <span className="sr-only">Enter a workspace command</span>
                    </motion.label>
                    <input
                      id="workspace-command"
                      value={command}
                      onFocus={() => {
                        setTerminalFocused(true);
                        void loadTerminalEngine();
                      }}
                      onBlur={() => setTerminalFocused(false)}
                      onChange={(event) => setCommand(event.target.value)}
                      onKeyDown={(event) => void handleTerminalKeyDown(event)}
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="type `help`, `open`, `sudo hire-me`, or Tab..."
                    />
                    <motion.button
                      type="submit"
                      aria-label="Run command"
                      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                      transition={snappySpring}
                      data-cursor="RUN"
                    >
                      <ArrowRight size={14} />
                    </motion.button>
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
