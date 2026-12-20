import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Command,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import { chessProfile, email, info, socialLinks } from "@/components/data/data";
import { useTheme } from "@/components/useTheme";
import {
  KineticRoleRotator,
  SplitText,
  TextScramble,
} from "@/components/MotionPrimitives";
import { EDITORIAL_EASE, smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

const terminalCommands: Record<
  string,
  { output: string; section?: string; route?: string; external?: string; toggleTheme?: boolean }
> = {
  help: {
    output:
      "commands: whoami · education · achievements · philosophy · projects · compiler · vms · editsync · interview · experience · skills · blog · contact · theme · github · clear",
  },
  whoami: {
    output:
      "Sai Mohith Kappala — B.Tech CSE (JNTUGV) · Full-Stack & AI Engineer (React, Node.js, PostgreSQL, Docker, Ollama)",
  },
  education: {
    output:
      "B.Tech in Computer Science — JNTUGV (2021–2025, CGPA 7.35) · Class XII 96.6% · Class X GPA 9.8",
  },
  achievements: {
    output:
      "700+ DSA problems solved · LeetCode Max Rating 1828 · Codeforces 1173 · CRESENCE 2k24 Organizer · Project Expo 2nd Prize",
  },
  leetcode: {
    output: "Opening leetcode.com/u/saimohithkappala in a new tab.",
    external: "https://leetcode.com/u/saimohithkappala/",
  },
  philosophy: {
    output:
      "Boundaries first: isolate runtimes, enforce RBAC at the database layer, keep interfaces effortless.",
  },
  chess: {
    output: `Chess.com (@${chessProfile.username}) — Rapid: ${chessProfile.ratings.rapid} (Peak ${chessProfile.ratings.rapidBest}) · Bullet: ${chessProfile.ratings.bullet} · Blitz: ${chessProfile.ratings.blitz} · Puzzles Peak: ${chessProfile.ratings.tacticsBest}`,
  },
  projects: {
    output: "Scrolling to Selected Works (01)...",
    section: "projects",
  },
  works: {
    output: "Scrolling to Selected Works (01)...",
    section: "projects",
  },
  compiler: {
    output: "Opening Online Compiler case study...",
    route: "/projects/online-compiler",
  },
  vms: {
    output: "Opening Visitor Management System case study...",
    route: "/projects/visitor-management",
  },
  editsync: {
    output: "Opening Edit Sync case study...",
    route: "/projects/edit-sync",
  },
  about: {
    output: "Scrolling to About Sai (02)...",
    section: "about",
  },
  experience: {
    output: "Scrolling to Experience Log (03)...",
    section: "experience",
  },
  skills: {
    output: "Scrolling to Technical Ecosystem (04)...",
    section: "skills",
  },
  stack: {
    output: "Scrolling to Technical Ecosystem (04)...",
    section: "skills",
  },
  blog: {
    output: "Opening Engineering Journal (/blog)...",
    route: "/blog",
  },
  interview: {
    output: "Opening Amazon Interview Experience note...",
    route: "/blog/amazon-interview-experience",
  },
  contact: {
    output: "Scrolling to Contact Channels (06)...",
    section: "contact",
  },
  theme: {
    output: "Toggling studio color theme...",
    toggleTheme: true,
  },
  github: {
    output: "Opening github.com/kappalasaimohith in a new tab.",
    external: "https://github.com/kappalasaimohith",
  },
};

const quickPrompts = ["philosophy", "compiler", "interview", "chess"];

const heroRoles = [
  "FULL-STACK DEVELOPER & SOFTWARE ENGINEER",
  "DOCKER RUNTIME & SYSTEMS ARCHITECT",
  "POSTGRESQL & RLS SECURITY BUILDER",
  "APPLIED AI WORKFLOW ENGINEER",
];

interface HeroProps {
  onOpenCommand?: () => void;
}

const Hero = ({ onOpenCommand }: HeroProps) => {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([
    "session initialized — type `help`, press Tab to autocomplete, or click a command below",
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [localTime, setLocalTime] = useState("");
  const [typedOutput, setTypedOutput] = useState<{ lineIdx: number; text: string } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  const reduceMotion = useReducedMotion();
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();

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
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("UTC+05:30");
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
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

  const executeCommand = (raw: string) => {
    const entered = raw.trim();
    if (!entered) return;
    const normalized = entered.toLowerCase();

    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    if (normalized === "clear") {
      setTypedOutput(null);
      setHistory(["session cleared — type `help` for commands"]);
      setCommand("");
      setHistoryIndex(-1);
      return;
    }

    const result = terminalCommands[normalized];
    const outputText = result?.output ?? `unknown command "${entered}" — try "help"`;

    setHistory((prev) => {
      const next = [...prev, `$ ${entered}`, outputText].slice(-8);
      const outIdx = next.length - 1;
      if (!reduceMotion) {
        let charIdx = 0;
        setTypedOutput({ lineIdx: outIdx, text: "" });
        typingTimerRef.current = window.setInterval(() => {
          charIdx += 2;
          if (charIdx >= outputText.length) {
            setTypedOutput(null);
            if (typingTimerRef.current) {
              window.clearInterval(typingTimerRef.current);
              typingTimerRef.current = null;
            }
          } else {
            setTypedOutput({ lineIdx: outIdx, text: outputText.slice(0, charIdx) });
          }
        }, 14);
      } else {
        setTypedOutput(null);
      }
      return next;
    });
    setCommand("");
    setHistoryIndex(-1);

    if (result?.toggleTheme) toggleTheme();
    if (result?.route) navigate(result.route);
    if (result?.section) {
      smoothScrollTo(`#${result.section}`);
    }
    if (result?.external) {
      window.open(result.external, "_blank", "noopener,noreferrer");
    }
  };

  const handleTerminalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(command);
  };

  const handleTerminalKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      const prefix = command.trim().toLowerCase();
      if (prefix) {
        const allCmds = [...Object.keys(terminalCommands), "clear"];
        const matches = allCmds.filter((c) => c.startsWith(prefix));
        if (matches.length === 1) {
          event.preventDefault();
          setCommand(matches[0]);
          return;
        }
        if (matches.length > 1) {
          event.preventDefault();
          setHistory((prev) =>
            [...prev, `matches: ${matches.join(" · ")}`].slice(-8),
          );
          return;
        }
      }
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

      {/* Ambient Architectural Orbital Backdrop */}
      <div className="hero-orbital-backdrop" aria-hidden="true">
        <svg viewBox="0 0 600 600" fill="none" className="hero-orbital-svg">
          <motion.circle
            cx="300"
            cy="300"
            r="268"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="6 10"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "300px 300px" }}
          />
          <motion.circle
            cx="300"
            cy="300"
            r="196"
            stroke="var(--accent)"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 14"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "300px 300px" }}
          />
          <line x1="300" y1="10" x2="300" y2="590" stroke="currentColor" strokeOpacity="0.06" />
          <line x1="10" y1="300" x2="590" y2="300" stroke="currentColor" strokeOpacity="0.06" />
        </svg>
      </div>

      <div className="hero-container">
        {/* Stage 1: Coordinate Metadata & Scramble Decode */}
        <motion.div
          className="hero-meta-bar"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <div className="hero-status">
            <span className="status-beacon" aria-hidden="true" />
            <TextScramble
              text="OPEN TO FULL-TIME ENGINEERING ROLES"
              trigger="mount"
              durationMs={620}
            />
          </div>
          <div className="hero-coordinates">
            <TextScramble text="SM® / FOLIO 2026" trigger="mount" durationMs={520} />
            <span className="coord-sep" aria-hidden="true">·</span>
            <span>{localTime || "IST"}</span>
          </div>
        </motion.div>

        {/* Stage 2: Zoom-Settle Character Kinetic Headline */}
        <div className="hero-display-wrap">
          <h1 className="hero-display" aria-label={info.name}>
            <span className="hero-line-mask hero-line-first-drift">
              <SplitText
                text="SAI MOHITH"
                mode="chars"
                delay={0.08}
                stagger={0.036}
                zoom
                className="hero-line"
              />
            </span>
            <span className="hero-line-mask hero-line-second-drift">
              <motion.span
                className="hero-line hero-line-second"
                initial={
                  reduceMotion
                    ? false
                    : { y: "110%", rotateX: -24, scale: 1.12, skewY: 3 }
                }
                animate={{ y: "0%", rotateX: 0, scale: 1, skewY: 0 }}
                transition={{ duration: 1.05, delay: 0.38, ease: EDITORIAL_EASE }}
              >
                <em className="hero-editorial-word">Kappala</em>
                <span className="hero-dot" aria-hidden="true">.</span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Stage 3: Rotating 3D Role + Narrative + Magnetic CTAs + 3D Studio Console */}
        <div className="hero-split">
          <div className="hero-narrative">
            <motion.div
              className="hero-role-kicker"
              initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.88, delay: 0.5, ease: EDITORIAL_EASE }}
            >
              <KineticRoleRotator roles={heroRoles} />
            </motion.div>

            <p className="hero-lead">
              <SplitText
                text="I build software from the system boundary up—Docker-isolated code execution, PostgreSQL Row Level Security, real-time WebSockets, and AI workflows grounded in real utility."
                mode="words"
                delay={0.54}
                stagger={0.02}
                italicWords={["system", "boundary", "real", "utility"]}
              />
            </p>

            <motion.div
              className="hero-cta-row"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.82, delay: 0.82, ease: EDITORIAL_EASE }}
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

            <motion.div
              className="hero-socials"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.78 }}
            >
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
            </motion.div>
          </div>

          <motion.div
            className="hero-console-wrap"
            initial={
              reduceMotion
                ? false
                : { clipPath: "inset(14% 4% 14% 4% round 14px)", scale: 1.06, opacity: 0 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0% round 12px)", scale: 1, opacity: 1 }}
            transition={{ duration: 0.96, delay: 0.42, ease: EDITORIAL_EASE }}
            style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1150 }}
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
                <span className="console-badge">PERSONAL SHELL</span>
              </div>

              <div className="console-specs">
                <div>
                  <small>DEGREE · FOCUS</small>
                  <span>B.Tech CSE · Full-Stack &amp; AI</span>
                </div>
                <div>
                  <small>DSA · OFF-SCREEN</small>
                  <span>700+ Solved (LC 1828) · Chess</span>
                </div>
              </div>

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
                    onClick={() => executeCommand(cmd)}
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
                  onChange={(event) => setCommand(event.target.value)}
                  onKeyDown={handleTerminalKeyDown}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="type `help` or Tab to autocomplete..."
                />
                <button type="submit" aria-label="Run command" data-cursor="RUN">
                  <ArrowRight size={14} />
                </button>
              </form>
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
