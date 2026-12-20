import { Wifi, Volume2, Search, Power, Settings, LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dockItems } from "../data/data";
import { UBUNTU_SPRINGS, useUbuntuReducedMotion } from "@/motion";

interface TopPanelProps {
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
  onLaunchApp?: (id: string) => void;
  onMinimizeAll?: () => void;
}

export const TopPanel = ({
  isDarkMode,
  toggleDarkMode,
  onLaunchApp,
  onMinimizeAll,
}: TopPanelProps) => {
  const [time, setTime] = useState(new Date());
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWifiOpen, setIsWifiOpen] = useState(false);
  const [isVolumeOpen, setIsVolumeOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [wifiConnected, setWifiConnected] = useState(true);
  const [volume, setVolume] = useState(70);
  const [searchQuery, setSearchQuery] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);
  const wifiRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useUbuntuReducedMotion();
  const snappy = reduceMotion ? { duration: 0.12 } : UBUNTU_SPRINGS.snappy;

  const [batteryLevel] = useState<number>(100);
  const [connectionType, setConnectionType] = useState<string>("online");

  useEffect(() => {
    const timeInterval = setInterval(() => setTime(new Date()), 1000);

    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
      if (wifiRef.current && !wifiRef.current.contains(event.target as Node)) setIsWifiOpen(false);
      if (volumeRef.current && !volumeRef.current.contains(event.target as Node)) setIsVolumeOpen(false);
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setIsSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);

    type NavigatorNetworkInformation = {
      effectiveType?: string;
      type?: string;
      addEventListener?: (type: "change", listener: () => void) => void;
      removeEventListener?: (type: "change", listener: () => void) => void;
    };

    const nav = navigator as Navigator & {
      connection?: NavigatorNetworkInformation;
      mozConnection?: NavigatorNetworkInformation;
      webkitConnection?: NavigatorNetworkInformation;
    };

    const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
    const updateConnection = () => {
      if (connection) {
        setConnectionType(connection.effectiveType || connection.type || "online");
      }
    };
    if (connection) {
      updateConnection();
      connection.addEventListener?.("change", updateConnection);
    }

    return () => {
      clearInterval(timeInterval);
      document.removeEventListener("mousedown", handleClickOutside);
      connection?.removeEventListener?.("change", updateConnection);
    };
  }, []);

  const filteredApps = dockItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const launchFromSearch = (id: string) => {
    onLaunchApp?.(id);
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  const formatTime = (d: Date) =>
    d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) +
    "  " +
    d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div className="fixed top-0 left-0 right-0 h-10 ubuntu-panel-bg z-50 flex items-center justify-between px-4 text-sm text-foreground/90 select-none shadow-md">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsSearchOpen((prev) => !prev)}
          className="font-medium text-primary hover:text-primary/80 cursor-pointer transition-colors"
        >
          Activities
        </button>
      </div>

      <div className="font-medium tracking-wide text-xs sm:text-sm truncate">{formatTime(time)}</div>

      <div className="flex items-center gap-3">
        <div className="relative" ref={searchRef}>
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Search desktop apps"
          >
            <Search className="w-4 h-4" />
          </button>
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                style={{ transformOrigin: "top right" }}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -6 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
                transition={snappy}
                className="absolute top-10 right-2 w-64 rounded-xl ubuntu-window-bg border border-border/50 shadow-2xl overflow-hidden z-50"
              >
                <div className="p-2 space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1">
                    Launch Window
                  </div>
                  <input
                    type="text"
                    placeholder="Filter apps (Projects, Resume...)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && filteredApps[0]) {
                        launchFromSearch(filteredApps[0].id);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    autoFocus
                  />
                  <div className="max-h-44 overflow-y-auto space-y-1">
                    {filteredApps.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => launchFromSearch(app.id)}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-foreground/85 hover:bg-primary/15 hover:text-primary transition-colors text-left"
                      >
                        <app.icon className="w-3.5 h-3.5 text-primary" />
                        <span>{app.label}</span>
                      </button>
                    ))}
                    {filteredApps.length === 0 && (
                      <p className="px-2 py-2 text-xs text-muted-foreground">No matching apps</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={volumeRef}>
          <button
            type="button"
            onClick={() => setIsVolumeOpen(!isVolumeOpen)}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Volume controls"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <AnimatePresence>
            {isVolumeOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-10 -right-8 w-48 rounded-xl ubuntu-window-bg border border-border/50 shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 space-y-3">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Volume</div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                      aria-label="System volume"
                    />
                    <span className="text-xs font-mono text-foreground/70 w-8 text-right">{volume}%</span>
                  </div>
                  {volume === 0 && <div className="text-xs text-muted-foreground">Muted</div>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={wifiRef}>
          <button
            type="button"
            onClick={() => setIsWifiOpen(!isWifiOpen)}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Network status"
          >
            <Wifi className="w-4 h-4" />
          </button>
          <AnimatePresence>
            {isWifiOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-10 -right-24 w-56 rounded-xl ubuntu-window-bg border border-border/50 shadow-2xl overflow-hidden z-50"
              >
                <div className="p-3 space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Network</div>
                  <button
                    type="button"
                    onClick={() => setWifiConnected(!wifiConnected)}
                    className={`w-full px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${wifiConnected ? "bg-primary/20 text-primary hover:bg-primary/30" : "bg-muted/50 text-foreground/70 hover:bg-muted"
                      }`}
                  >
                    <Wifi className="w-4 h-4" />
                    <span>{wifiConnected ? "Connected" : "Disconnected"}</span>
                  </button>
                  <div className="text-xs text-muted-foreground">Connection Type: {connectionType}</div>
                  <div className="text-xs text-muted-foreground px-1 py-1">WiFi Networks</div>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {["UbuntuNet", "HomeWiFi", "Guest"].map((network) => (
                      <button
                        key={network}
                        type="button"
                        className="w-full text-left px-3 py-2 text-xs text-foreground/70 hover:bg-muted/50 rounded-lg transition-colors"
                      >
                        {network}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden sm:flex items-center gap-1 w-12">
          <div className="relative w-full h-3 bg-muted rounded overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full transition-all duration-500 bg-green-500"
              style={{ width: `${batteryLevel}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-green-500">{batteryLevel}%</span>
        </div>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-primary transition-all hover:ring-2 hover:ring-primary/50 cursor-pointer ${isProfileOpen ? "bg-primary/20 ring-2 ring-primary/50" : "bg-primary/10"}`}
            aria-label="User menu"
          >
            S
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                style={{ transformOrigin: "top right" }}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -6 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
                transition={snappy}
                className="absolute top-10 right-0 w-48 rounded-xl ubuntu-window-bg border border-border/50 shadow-2xl overflow-hidden z-50"
              >
                <div className="p-3 border-b border-border/50 flex items-center gap-3">
                  <img
                    src="/images/profile.png"
                    alt="Sai Mohith"
                    className="w-8 h-8 rounded-full object-cover border border-primary/30"
                  />
                  <div>
                    <div className="font-semibold text-foreground text-sm">Sai Mohith</div>
                    <div className="text-xs text-muted-foreground">Developer</div>
                  </div>
                </div>

                <div className="p-1 flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      onLaunchApp?.("about");
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-foreground/80 hover:bg-muted/50 hover:text-foreground transition-colors flex items-center gap-2 rounded-lg"
                  >
                    <Settings className="w-4 h-4" /> Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDarkMode?.()}
                    className="w-full text-left px-3 py-2 text-sm text-foreground/80 hover:bg-muted/50 hover:text-foreground transition-colors flex items-center justify-between rounded-lg mt-1"
                  >
                    <div className="flex items-center gap-2">
                      {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />} Dark Mode
                    </div>
                    <div className={`w-8 h-4 rounded-full flex items-center px-0.5 transition-colors ${isDarkMode ? "bg-primary" : "bg-muted-foreground/30"}`}>
                      <div className={`w-3 h-3 rounded-full bg-white transition-transform ${isDarkMode ? "translate-x-4" : "translate-x-0"}`} />
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onMinimizeAll?.();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-foreground/80 hover:bg-muted/50 hover:text-foreground transition-colors flex items-center gap-2 rounded-lg mt-1"
                  >
                    <LogOut className="w-4 h-4" /> Minimize All
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onMinimizeAll?.();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-2 rounded-lg mt-1"
                  >
                    <Power className="w-4 h-4" /> Clear Desktop
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
