import { createContext } from "react";
import type { PortfolioEnvironment } from "@/integrations/ubuntu/interfaceSwitcher";

export interface EnvironmentContextValue {
  environment: PortfolioEnvironment;
  switchEnvironment: (next: PortfolioEnvironment, origin?: { x: number; y: number }) => void;
}

export const EnvironmentContext = createContext<EnvironmentContextValue | null>(null);
