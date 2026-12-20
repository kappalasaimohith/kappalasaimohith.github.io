import { FormEvent, useEffect, useState } from "react";
import { useWindowContext } from "@/contexts/window";
import { dockItems, personalInfo, projects, skills } from "../data/data";
import { Maximize2, Minus, Square, X } from "lucide-react";

export interface TerminalLine {
  text: string;
  type: "command" | "output" | "comment" | "prompt";
  delay?: number;
}

interface TerminalMockupProps {
  lines: TerminalLine[];
  title?: string;
  onClose?: () => void;
  windowId?: string;
  onNavigate?: (appId: string) => void;
}

const VALID_APPS = new Set(dockItems.map((d) => d.id));

export const TerminalMockup = ({
  lines,
  title = "Terminal",
  onClose,
  windowId,
  onNavigate,
}: TerminalMockupProps) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [input, setInput] = useState("");
  const [extraLines, setExtraLines] = useState<TerminalLine[]>([]);
  const { maximizeWindow, closeWindow, minimizeWindow, openWindow, windows } = useWindowContext();

  const windowState = windowId ? windows[windowId] ?? null : null;
  const isMaximized = windowState?.isMaximized;

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(
        () => setVisibleLines((v) => v + 1),
        Math.min(lines[visibleLines]?.delay || 70, 85),
      );
      return () => clearTimeout(timer);
    }
  }, [visibleLines, lines]);

  const getLineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "command":
        return "text-foreground";
      case "output":
        return "text-muted-foreground";
      case "comment":
        return "text-muted-foreground/50";
      case "prompt":
        return "text-primary";
    }
  };

  const handleCommand = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput("");
    const [cmd, arg] = raw.toLowerCase().split(/\s+/);

    if (cmd === "clear") {
      setExtraLines([]);
      return;
    }

    const push = (...out: string[]) => {
      setExtraLines((prev) => [
        ...prev,
        { text: raw, type: "command" as const },
        ...out.map((text) => ({ text, type: "output" as const })),
      ].slice(-18));
    };

    if (cmd === "help") {
      push("commands: help · whoami · ls · open <home|about|skills|resume|projects|blog|contact> · clear");
      return;
    }
    if (cmd === "whoami") {
      push(`${personalInfo.name} — ${personalInfo.role} (${personalInfo.experience})`);
      return;
    }
    if (cmd === "ls") {
      push(`apps/: ${dockItems.map((d) => d.id).join("  ")} · skills: ${skills.length} · projects: ${projects.length}`);
      return;
    }
    if (cmd === "open" && arg && VALID_APPS.has(arg)) {
      if (onNavigate) onNavigate(arg);
      else openWindow(arg);
      push(`launched window "${arg}"`);
      return;
    }
    if (cmd === "neofetch") {
      push(
        `${personalInfo.name} @ ubuntu-desktop | ${projects.length} projects | ${skills.length} stack items`,
      );
      return;
    }
    push(`bash: ${cmd}: command not found (try "help", "ls", "open projects")`);
  };

  const combined = [...lines.slice(0, visibleLines), ...extraLines];

  return (
    <div className={`ubuntu-window-bg rounded-2xl ubuntu-glow overflow-hidden ${!windowId ? "animate-window-open" : ""}`}>
      <div className="h-10 flex items-center justify-between px-4 select-none bg-[hsl(280,20%,10%)] relative">
        <span className="ubuntu-text-mono text-xs text-muted-foreground absolute left-1/2 -translate-x-1/2">
          {title}
        </span>
        <div className="flex gap-2 items-center absolute right-3">
          <button
            type="button"
            onClick={() => (windowId ? minimizeWindow(windowId) : null)}
            className="w-5 h-5 rounded-full flex items-center justify-center transition-all bg-white/5 hover:bg-white/20 group"
            aria-label="Minimize terminal"
          >
            <Minus className="w-3 h-3 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            type="button"
            onClick={() => (windowId ? maximizeWindow(windowId) : null)}
            className="w-5 h-5 rounded-full flex items-center justify-center transition-all bg-white/5 hover:bg-white/20 group cursor-pointer"
            aria-label={isMaximized ? "Restore terminal" : "Maximize terminal"}
          >
            {isMaximized ? (
              <Square className="w-2.5 h-2.5 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            ) : (
              <Maximize2 className="w-2.5 h-2.5 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </button>

          <button
            type="button"
            onClick={() => (windowId ? closeWindow(windowId) : onClose?.())}
            disabled={!windowId && !onClose}
            aria-label="Close terminal"
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-all group ${
              windowId || onClose
                ? "bg-destructive/80 hover:bg-destructive shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                : "bg-white/5"
            }`}
          >
            <X className="w-3.5 h-3.5 text-white/90" />
          </button>
        </div>
      </div>

      <div className="p-4 ubuntu-text-mono text-sm leading-relaxed bg-[hsl(280,25%,5%)] min-h-[140px]">
        {combined.map((line, i) => (
          <div key={`${i}-${line.text}`} className={`${getLineColor(line.type)}`}>
            {line.type === "prompt" || line.type === "command" ? (
              <div className="flex gap-1">
                <span className="text-primary">kappalasaimohith@portfolio</span>
                <span className="text-secondary">:~$</span>
                {line.type === "command" && (
                  <span className="text-foreground ml-1">
                    {line.text.replace(/^kappalasaimohith@ubuntu:~\$ /, "")}
                  </span>
                )}
              </div>
            ) : line.type === "comment" ? (
              <span className="text-muted-foreground/40"># {line.text}</span>
            ) : (
              <span>{line.text}</span>
            )}
          </div>
        ))}
          <form onSubmit={handleCommand} className="flex items-center gap-1 mt-1">
            <span className="text-primary shrink-0">kappalasaimohith@portfolio</span>
            <span className="text-secondary shrink-0">:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="help, ls, open projects..."
              aria-label="Ubuntu terminal input"
              className="flex-1 min-w-0 bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground/40 ml-1"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
      </div>
    </div>
  );
};
