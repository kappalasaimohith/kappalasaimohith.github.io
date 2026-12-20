import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { dockItems } from "../data/data";
import { UBUNTU_SPRINGS, useUbuntuReducedMotion } from "@/motion";

interface DockProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  openWindows: string[];
  onClearDesktop?: () => void;
}

interface DockIconButtonProps {
  item: (typeof dockItems)[number];
  mouseY: MotionValue<number>;
  isActive: boolean;
  isOpen: boolean;
  reduceMotion: boolean;
  onClick: () => void;
}

const DockIconButton = ({
  item,
  mouseY,
  isActive,
  isOpen,
  reduceMotion,
  onClick,
}: DockIconButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseY, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || val === Infinity) return 200;
    return val - (rect.top + rect.height / 2);
  });

  const targetScale = useTransform(distance, [-95, 0, 95], [1, 1.32, 1]);
  const targetX = useTransform(distance, [-95, 0, 95], [0, 5, 0]);
  const scale = useSpring(targetScale, UBUNTU_SPRINGS.snappy);
  const x = useSpring(targetX, UBUNTU_SPRINGS.snappy);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={reduceMotion ? undefined : { scale, x }}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      transition={UBUNTU_SPRINGS.snappy}
      className={`relative group w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-150 ${
        isActive ? "bg-primary/20" : "hover:bg-muted/40"
      }`}
      title={item.label}
      aria-label={item.label}
    >
      <item.icon
        className={`w-6 h-6 transition-colors duration-150 ${
          isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
        }`}
      />
      {isActive && (
        <motion.span
          layoutId="ubuntu-dock-active-indicator"
          transition={UBUNTU_SPRINGS.snappy}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary"
        />
      )}
      {!isActive && isOpen && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-2 rounded-r-full bg-primary/55" />
      )}
      <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-card text-xs text-card-foreground opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl border border-border/50 z-50">
        {item.label}
      </span>
    </motion.button>
  );
};

export const Dock = ({ activeSection, onNavigate, openWindows, onClearDesktop }: DockProps) => {
  const mouseY = useMotionValue(Infinity);
  const reduceMotion = useUbuntuReducedMotion();
  const isTouch =
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const disableMagnify = reduceMotion || isTouch;

  return (
    <div
      className="fixed left-0 top-10 bottom-0 w-16 ubuntu-dock-bg z-40 flex flex-col items-center pt-4 gap-1"
      onPointerMove={(e) => {
        if (!disableMagnify && e.pointerType === "mouse") {
          mouseY.set(e.clientY);
        }
      }}
      onPointerLeave={() => mouseY.set(Infinity)}
    >
      {dockItems.map((item) => (
        <DockIconButton
          key={item.id}
          item={item}
          mouseY={mouseY}
          isActive={activeSection === item.id}
          isOpen={openWindows.includes(item.id)}
          reduceMotion={disableMagnify}
          onClick={() => onNavigate(item.id)}
        />
      ))}

      <div className="w-8 h-px bg-border/40 my-2" />

      <div className="mt-auto mb-4">
        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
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
        </motion.button>
      </div>
    </div>
  );
};
