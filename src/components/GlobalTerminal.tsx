import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Terminal, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "@/components/useTheme";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";
import { pickSpring, useReducedMotion } from "@/motion";
import { executeTerminalCommand, getAutocompleteResult } from "@/lib/terminalEngine";
import { smoothScrollTo } from "@/lib/motion";
import BrandMonogram from "@/components/BrandMonogram";

interface GlobalTerminalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const quickChips = [
  "help",
  "experience",
  "projects",
  "open online-compiler",
  "skills",
  "blog",
  "resume",
  "neofetch",
];

const GlobalTerminal = ({ open, onOpenChange }: GlobalTerminalProps) => {
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState<string[]>([
    "Interactive shell ready — type `help`, press Tab to autocomplete, or pick a quick command below.",
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const snappySpring = pickSpring("snappy", reduceMotion);
  const { theme, toggleTheme, setThemeMode } = useTheme();
  const { environment, switchEnvironment } = usePortfolioEnvironment();

  useEffect(() => {
    if (!open) {
      if (returnFocusRef.current) {
        returnFocusRef.current.focus();
        returnFocusRef.current = null;
      }
      return;
    }

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines]);

  const scrollToSection = (section: string) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: section } });
      return;
    }
    smoothScrollTo(`#${section}`);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed, {
      navigate,
      scrollTo: scrollToSection,
      toggleTheme,
      setTheme: (next) => setThemeMode(next),
      currentTheme: theme,
      switchEnvironment: (env) => switchEnvironment(env),
      currentEnvironment: environment,
      closeOverlay: () => onOpenChange(false),
    });

    setCmdHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 24));
    setHistoryIndex(-1);
    setCommand("");

    if (result.clear) {
      setLines(result.lines);
      return;
    }

    setLines((prev) => [...prev, `$ ${trimmed}`, ...result.lines].slice(-48));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(command);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const { completed, matches } = getAutocompleteResult(command);
      if (completed) {
        setCommand(completed);
      } else if (matches.length > 0) {
        setLines((prev) => [...prev, `suggestions: ${matches.slice(0, 8).join(" · ")}`].slice(-48));
      }
      return;
    }

    if (e.key === "ArrowUp") {
      if (!cmdHistory.length) return;
      e.preventDefault();
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setCommand(cmdHistory[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      if (!cmdHistory.length) return;
      e.preventDefault();
      const nextIdx = Math.max(historyIndex - 1, -1);
      setHistoryIndex(nextIdx);
      setCommand(nextIdx === -1 ? "" : cmdHistory[nextIdx] ?? "");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="gterm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Global portfolio terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            className="gterm-dialog"
            style={{ transformOrigin: "top right" }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -10 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
            transition={snappySpring}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gterm-header">
              <div className="gterm-title">
                <BrandMonogram variant="mark" className="console-sm-mark" />
                <Terminal size={13} aria-hidden="true" />
                <span>SAI / GLOBAL SHELL</span>
                <kbd className="gterm-kbd">`</kbd>
              </div>
              <button
                type="button"
                className="gterm-close"
                onClick={() => onOpenChange(false)}
                aria-label="Close global terminal"
              >
                <X size={15} />
              </button>
            </div>

            <p className="gterm-hint">
              Press <code>`</code> anytime to toggle · Type <code>help</code> or press <code>Tab</code> to autocomplete.
            </p>

            <div className="gterm-log" ref={logRef} aria-live="polite">
              {lines.map((line, i) => (
                <motion.p
                  key={`${i}-${line}`}
                  className={line.startsWith("$ ") ? "is-input" : "is-output"}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={snappySpring}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="gterm-chips" aria-label="Quick terminal commands">
              {quickChips.map((chip) => (
                <motion.button
                  key={chip}
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={snappySpring}
                  onClick={() => runCommand(chip)}
                >
                  {chip}
                </motion.button>
              ))}
            </div>

            <form className="gterm-form" onSubmit={handleSubmit}>
              <label htmlFor="global-terminal-input" className="console-prompt">
                <span>›</span>
                <span className="sr-only">Enter terminal command</span>
              </label>
              <input
                id="global-terminal-input"
                ref={inputRef}
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck={false}
                placeholder="help, open online-compiler, theme light, switch ubuntu, sudo hire-me..."
              />
              <motion.button
                type="submit"
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                transition={snappySpring}
                aria-label="Execute command"
              >
                <ArrowRight size={14} />
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalTerminal;
