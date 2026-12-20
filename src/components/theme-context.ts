import { createContext } from "react";
import type { Theme } from "./theme-types";

export type ThemeOrigin = {
  x: number;
  y: number;
};

export type ThemeContextValue = {
  theme: Theme;
  toggleTheme: (origin?: ThemeOrigin) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);
