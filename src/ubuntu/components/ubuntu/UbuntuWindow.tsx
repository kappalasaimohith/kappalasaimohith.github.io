import { ReactNode, useContext } from "react";
import { Minus, X, Maximize2, Square } from "lucide-react";
import { WindowContext, WindowDragContext } from "@/contexts/window";

interface UbuntuWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "terminal";
  onClose?: () => void;
  windowId?: string;
}

export const UbuntuWindow = ({
  title,
  children,
  className = "",
  variant = "default",
  onClose,
  windowId,
}: UbuntuWindowProps) => {
  const context = useContext(WindowContext);
  const dragControls = useContext(WindowDragContext);
  const isMaximized = windowId && context?.windows[windowId]?.isMaximized;

  const handleMinimize = () => {
    if (windowId && context) context.minimizeWindow(windowId);
  };

  const handleMaximize = () => {
    if (windowId && context) context.maximizeWindow(windowId);
  };

  const handleClose = () => {
    if (onClose) onClose();
    else if (windowId && context) context.closeWindow(windowId);
  };

  return (
    <div className={`ubuntu-window-bg rounded-2xl ubuntu-glow overflow-hidden flex flex-col ${className}`}>
      {/* Header */}
      <div
        onPointerDown={(event) => dragControls?.start(event)}
        style={{ touchAction: "none" }}
        className={`h-10 flex items-center justify-between px-4 select-none cursor-grab active:cursor-grabbing ${variant === "terminal" ? "bg-[hsl(280,20%,10%)]" : "ubuntu-window-header-bg"
          }`}
      >
        {/* Title */}
        <div className="flex items-center gap-2">
          {variant === "terminal" && <div className="w-3 h-3 rounded-sm bg-primary/60 mr-1" />}
          <span
            className={`text-sm font-medium ${variant === "terminal"
                ? "ubuntu-text-mono text-muted-foreground"
                : "text-foreground/80"
              }`}
          >
            {title}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Minimize */}
          <button
            onClick={handleMinimize}
            className="w-5 h-5 rounded-full flex items-center justify-center bg-muted-foreground/15 hover:bg-muted-foreground/30 transition-colors cursor-pointer"
            aria-label="Minimize Window"
          >
            <Minus className="w-3 h-3 text-muted-foreground" />
          </button>

          {/* Maximize */}
          <button
            onClick={handleMaximize}
            className="w-5 h-5 rounded-full flex items-center justify-center bg-muted-foreground/15 hover:bg-muted-foreground/30 transition-colors cursor-pointer"
            aria-label={isMaximized ? "Restore Window" : "Maximize Window"}
          >
            {isMaximized ? (
              <Square className="w-2.5 h-2.5 text-muted-foreground" />
            ) : (
              <Maximize2 className="w-2.5 h-2.5 text-muted-foreground" />
            )}
          </button>

          {/* Close */}
          <button
            onClick={handleClose}
            className="w-5 h-5 rounded-full flex items-center justify-center bg-destructive/50 hover:bg-destructive transition-colors cursor-pointer"
            aria-label="Close Window"
          >
            <X className="w-3 h-3 text-destructive-foreground" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className={`flex-1 overflow-y-auto scrollbar-hide ${variant === "terminal" ? "p-0" : "p-6"}`}>
        {children}
      </div>
    </div>
  );
};