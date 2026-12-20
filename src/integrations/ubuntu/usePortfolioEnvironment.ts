import { useContext } from "react";
import { EnvironmentContext } from "@/integrations/ubuntu/environment-context";

export const usePortfolioEnvironment = () => {
  const ctx = useContext(EnvironmentContext);
  if (!ctx) {
    throw new Error("usePortfolioEnvironment must be used inside EnvironmentProvider");
  }
  return ctx;
};
