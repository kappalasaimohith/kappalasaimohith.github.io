import { useCallback, useMemo, useState, type ReactNode } from "react";
import {
  type PortfolioEnvironment,
  readStoredEnvironment,
  transitionEnvironment,
} from "@/integrations/ubuntu/interfaceSwitcher";
import { EnvironmentContext } from "@/integrations/ubuntu/environment-context";
import { unlockAchievement } from "@/lib/achievementEvents";

export const EnvironmentProvider = ({ children }: { children: ReactNode }) => {
  const [environment, setEnvironment] = useState<PortfolioEnvironment>(() =>
    readStoredEnvironment(),
  );

  const switchEnvironment = useCallback(
    (next: PortfolioEnvironment, origin?: { x: number; y: number }) => {
      if (next === environment) return;
      if (next === "ubuntu") {
        unlockAchievement("os_switcher");
      }
      transitionEnvironment({
        target: next,
        origin,
        onSwap: (resolved) => {
          setEnvironment(resolved);
          if (resolved === "editorial") {
            window.scrollTo(0, 0);
          }
        },
      });
    },
    [environment],
  );

  const value = useMemo(
    () => ({ environment, switchEnvironment }),
    [environment, switchEnvironment],
  );

  return (
    <EnvironmentContext.Provider value={value}>
      {children}
    </EnvironmentContext.Provider>
  );
};
