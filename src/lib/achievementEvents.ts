export type AchievementId =
  | "terminal_explorer"
  | "secret_hunter"
  | "konami_decoder"
  | "theme_shifter"
  | "rls_guardian"
  | "sandbox_runner"
  | "os_switcher";

export const ACHIEVEMENTS_STORAGE_KEY = "sm-achievements-v1";
export const ACHIEVEMENT_EVENT_NAME = "sm-achievement-unlocked";

export function getUnlockedAchievementIds(): AchievementId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AchievementId[]) : [];
  } catch {
    return [];
  }
}

export function hasUnlockedAnyAchievement(): boolean {
  return getUnlockedAchievementIds().length > 0;
}

/**
 * Persists an unlocked achievement ID cleanly in localStorage and notifies
 * the lazy-loaded AchievementHUD without blocking main-thread interaction.
 */
export function unlockAchievement(id: AchievementId): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.simpleView === "true") return false;
  try {
    const current = getUnlockedAchievementIds();
    if (current.includes(id)) return false;
    const next = [...current, id];
    window.localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(ACHIEVEMENT_EVENT_NAME, { detail: { id } }));
    return true;
  } catch {
    return false;
  }
}
