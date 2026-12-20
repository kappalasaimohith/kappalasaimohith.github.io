import type { AchievementId } from "@/lib/achievementEvents";

export interface AchievementDef {
  id: AchievementId;
  title: string;
  hint: string;
}

export const ACHIEVEMENT_CATALOG: AchievementDef[] = [
  {
    id: "terminal_explorer",
    title: "Shell Navigator",
    hint: "Run 3 commands in the portfolio terminal (`)",
  },
  {
    id: "secret_hunter",
    title: "Root Easter Egg",
    hint: "Discover a hidden easter-egg command",
  },
  {
    id: "konami_decoder",
    title: "Konami Sequence",
    hint: "Enter the classic Konami key sequence",
  },
  {
    id: "theme_shifter",
    title: "Theme Switcher",
    hint: "Switch between Obsidian dark and Ivory light themes",
  },
  {
    id: "rls_guardian",
    title: "Policy Boundary",
    hint: "Complete the PostgreSQL RLS mini-game",
  },
  {
    id: "sandbox_runner",
    title: "Runtime Isolation",
    hint: "Complete the Docker container isolation demo",
  },
  {
    id: "os_switcher",
    title: "Dual Environment",
    hint: "Switch into Ubuntu Desktop mode",
  },
];
