import { createContext, useContext } from "react";
import type { DragControls } from "framer-motion";

export interface WindowState {
  id: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export interface WindowContextType {
  windows: Record<string, WindowState>;
  focusedWindowId: string | null;
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  focusWindow: (id: string) => void;
}

export const WindowContext = createContext<WindowContextType | null>(null);

export function useWindowContext() {
  const context = useContext(WindowContext);
  if (!context) throw new Error("useWindowContext must be used within a WindowProvider");
  return context;
}

export const WindowDragContext = createContext<DragControls | null>(null);

