import { useEffect, useState } from "react";
import { useWindowContext } from "@/contexts/window";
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
}

export const TerminalMockup = ({ lines, title = "Terminal", onClose, windowId }: TerminalMockupProps) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const { maximizeWindow, closeWindow, minimizeWindow, windows } = useWindowContext();

  const windowState = windowId ? windows[windowId] ?? null : null;
  const isMaximized = windowState?.isMaximized;

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(
        () => setVisibleLines((v) => v + 1),
        lines[visibleLines]?.delay || 120
      );
      return () => clearTimeout(timer);
    }
  }, [visibleLines, lines]);

  const getLineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "command": return "text-foreground";
      case "output": return "text-muted-foreground";
      case "comment": return "text-muted-foreground/50";
      case "prompt": return "text-primary";
    }
  };

  return (
    <div className={`ubuntu-window-bg rounded-2xl ubuntu-glow overflow-hidden ${!windowId ? "animate-window-open" : ""}`}>
      <div className="h-10 flex items-center justify-between px-4 select-none bg-[hsl(280,20%,10%)] relative">
        <span className="ubuntu-text-mono text-xs text-muted-foreground absolute left-1/2 -translate-x-1/2">{title}</span>
        <div className="flex gap-2 items-center absolute right-3">
          <button
            onClick={() => windowId ? minimizeWindow(windowId) : null}
            className="w-5 h-5 rounded-full flex items-center justify-center transition-all bg-white/5 hover:bg-white/20 group"
          >
            <Minus className="w-3 h-3 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={() => windowId ? maximizeWindow(windowId) : null}
            className="w-5 h-5 rounded-full flex items-center justify-center transition-all bg-white/5 hover:bg-white/20 group cursor-pointer"
          >
            {isMaximized ? (
              <Square className="w-2.5 h-2.5 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            ) : (
              <Maximize2 className="w-3 h-3 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </button>

          <button
            onClick={() => windowId ? closeWindow(windowId) : onClose?.()}
            disabled={!windowId && !onClose}
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-all group ${windowId || onClose ? "bg-destructive/80 hover:bg-destructive shadow-[0_0_10px_rgba(220,38,38,0.5)]" : "bg-white/5"
              }`}
          >
            <X className="w-3.5 h-3.5 text-white/90" />
          </button>
        </div>
      </div>

      <div className="p-4 ubuntu-text-mono text-sm leading-relaxed bg-[hsl(280,25%,5%)] min-h-[120px]">
        {lines.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={`animate-fade-up ${getLineColor(line.type)}`}>
            {line.type === "prompt" || line.type === "command" ? (
              <div className="flex gap-1">
                <span className="text-primary">kappalasaimohith@portfolio</span>
                <span className="text-secondary">:~$</span>
                {line.type === "command" && <span className="text-foreground ml-1">{line.text.replace(/^kappalasaimohith@ubuntu:~\$ /, "")}</span>}
              </div>
            ) : line.type === "comment" ? (
              <span className="text-muted-foreground/40"># {line.text}</span>
            ) : (
              <span>{line.text}</span>
            )}
          </div>
        ))}
        {visibleLines >= lines.length && (
          <div className="flex items-center">
            <span className="text-primary">kappalasaimohith@portfolio</span>
            <span className="text-secondary">:~$</span>
            <span className="w-2 h-4 bg-foreground/70 animate-pulse ml-0.5" />
          </div>
        )}
      </div>
    </div>
  );
};