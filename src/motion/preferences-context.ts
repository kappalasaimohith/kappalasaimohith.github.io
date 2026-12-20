import { createContext } from "react";

export interface PortfolioPreferencesContextValue {
  /** User-controlled or OS-derived reduced motion flag */
  reduceMotion: boolean;
  /** Explicitly toggle reduced motion and persist in localStorage */
  setReduceMotion: (value: boolean) => void;
  toggleReduceMotion: () => void;
  /** Simple view disables interactive mini-games and floating terminal overlays */
  simpleView: boolean;
  setSimpleView: (value: boolean) => void;
  toggleSimpleView: () => void;
}

export const PortfolioPreferencesContext = createContext<
  PortfolioPreferencesContextValue | undefined
>(undefined);
