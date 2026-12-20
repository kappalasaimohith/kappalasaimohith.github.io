import { dockItems } from "../data/data";

interface DockProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  openWindows: string[];
  onClearDesktop?: () => void;
}

export const Dock = ({ activeSection, onNavigate, openWindows, onClearDesktop }: DockProps) => {
  return (
    <div className="fixed left-0 top-10 bottom-0 w-16 ubuntu-dock-bg z-40 flex flex-col items-center pt-4 gap-1">
      {dockItems.map((item) => {
        const isActive = activeSection === item.id;
        const isOpen = openWindows.includes(item.id);
        return (
          <button
            type="button"
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative group w-12 h-12 rounded-xl flex items-center justify-center transition-shadow duration-200 hover:shadow-lg ${isActive ? "bg-primary/20" : "hover:bg-muted/40"
              }`}
            title={item.label}
            aria-label={item.label}
          >
            <item.icon
              className={`w-6 h-6 transition-colors duration-200 ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
            />
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary" />
            )}
            {!isActive && isOpen && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-2 rounded-r-full bg-primary/50" />
            )}
            <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-card text-xs text-card-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl border border-border/50 z-50">
              {item.label}
            </span>
          </button>
        );
      })}

      <div className="w-8 h-px bg-border/40 my-2" />

      <div className="mt-auto mb-4">
        <button
          type="button"
          className="relative group w-12 h-12 rounded-xl flex items-center justify-center text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10 transition-colors"
          onClick={onClearDesktop}
          title="Minimize all windows"
          aria-label="Minimize all windows"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" />
          </svg>
          <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-card text-xs text-card-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl border border-border/50 z-50">
            Minimize all
          </span>
        </button>
      </div>
    </div>
  );
};
