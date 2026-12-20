import { useEffect, useRef, useState } from "react";
import { Award, CheckCircle2, Circle, X } from "lucide-react";
import {
  ACHIEVEMENT_EVENT_NAME,
  type AchievementId,
  getUnlockedAchievementIds,
} from "@/lib/achievementEvents";
import { ACHIEVEMENT_CATALOG, type AchievementDef } from "@/lib/achievements";

const AchievementHUD = () => {
  const [unlocked, setUnlocked] = useState<AchievementId[]>(() => getUnlockedAchievementIds());
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<AchievementDef | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onUnlocked = (event: Event) => {
      const id = (event as CustomEvent<{ id: AchievementId }>).detail?.id;
      setUnlocked(getUnlockedAchievementIds());
      if (!id) return;
      const def = ACHIEVEMENT_CATALOG.find((a) => a.id === id);
      if (def) {
        setToast(def);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setToast(null), 3800);
      }
    };

    const onStorage = () => setUnlocked(getUnlockedAchievementIds());

    window.addEventListener(ACHIEVEMENT_EVENT_NAME, onUnlocked);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(ACHIEVEMENT_EVENT_NAME, onUnlocked);
      window.removeEventListener("storage", onStorage);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="achievement-hud" aria-live="polite">
      {toast && (
        <div className="achievement-toast" role="status">
          <Award size={14} className="achievement-toast-icon" aria-hidden="true" />
          <div className="achievement-toast-copy">
            <span>UNLOCKED</span>
            <strong>{toast.title}</strong>
          </div>
          <button
            type="button"
            className="achievement-toast-close"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {open && (
        <div className="achievement-panel" role="dialog" aria-label="Portfolio exploration badges">
          <div className="achievement-panel-head">
            <span>EXPLORATION LOG ({unlocked.length}/{ACHIEVEMENT_CATALOG.length})</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close exploration log"
            >
              <X size={13} />
            </button>
          </div>
          <ul className="achievement-list">
            {ACHIEVEMENT_CATALOG.map((item) => {
              const done = unlocked.includes(item.id);
              return (
                <li key={item.id} className={done ? "is-unlocked" : ""}>
                  {done ? (
                    <CheckCircle2 size={14} aria-hidden="true" />
                  ) : (
                    <Circle size={14} aria-hidden="true" />
                  )}
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.hint}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <button
        type="button"
        className="achievement-pill"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Exploration badges: ${unlocked.length} of ${ACHIEVEMENT_CATALOG.length} unlocked`}
      >
        <Award size={13} aria-hidden="true" />
        <span>
          {unlocked.length}/{ACHIEVEMENT_CATALOG.length} EXPLORED
        </span>
      </button>
    </div>
  );
};

export default AchievementHUD;
