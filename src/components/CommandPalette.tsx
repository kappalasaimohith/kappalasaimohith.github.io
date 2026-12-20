import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Command,
  Copy,
  Download,
  Eye,
  FileCode2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { email, socialLinks } from "@/components/data/data";
import { featuredOrder } from "@/components/data/caseStudies";
import { allBlogPosts } from "@/lib/blog";
import { useTheme } from "@/components/useTheme";
import { pickSpring, usePortfolioPreferences, useReducedMotion } from "@/motion";
import { smoothScrollTo } from "@/lib/motion";
import { usePortfolioEnvironment } from "@/integrations/ubuntu/usePortfolioEnvironment";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Studies" | "Engineering Notes" | "Actions";
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenTerminal?: () => void;
}

const CommandPalette = ({ open, onOpenChange, onOpenTerminal }: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const { simpleView, toggleSimpleView, reduceMotion, toggleReduceMotion } =
    usePortfolioPreferences();
  const effectiveReduced = useReducedMotion();
  const snappySpring = pickSpring("snappy", effectiveReduced);
  const { switchEnvironment } = usePortfolioEnvironment();
  const navigate = useNavigate();
  const location = useLocation();
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const github = socialLinks.find((s) => s.label === "GitHub")?.href;
  const linkedin = socialLinks.find((s) => s.label === "LinkedIn")?.href;

  const jumpToSection = (id: string) => {
    onOpenChange(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    smoothScrollTo(`#${id}`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 850);
    } catch {
      window.location.href = `mailto:${email}`;
      onOpenChange(false);
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Selected Works",
        hint: "01",
        icon: <Layers size={15} />,
        run: () => jumpToSection("projects"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Philosophy",
        hint: "02",
        icon: <Command size={15} />,
        run: () => jumpToSection("about"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience & Education",
        hint: "03",
        icon: <Command size={15} />,
        run: () => jumpToSection("experience"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Technical Ecosystem",
        hint: "04",
        icon: <Command size={15} />,
        run: () => jumpToSection("skills"),
      },
      {
        id: "nav-blog",
        group: "Navigate",
        label: "Engineering Blog",
        hint: "05 / BLOG",
        icon: <BookOpen size={15} />,
        run: () => {
          onOpenChange(false);
          navigate("/blog");
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact & Channels",
        hint: "06",
        icon: <Mail size={15} />,
        run: () => jumpToSection("contact"),
      },
      ...featuredOrder.map((proj) => ({
        id: `case-${proj.slug}`,
        group: "Case Studies" as const,
        label: proj.title,
        hint: "CASE STUDY",
        icon: <FileCode2 size={15} />,
        run: () => {
          onOpenChange(false);
          navigate(`/projects/${proj.slug}`);
        },
      })),
      ...allBlogPosts.map((post) => ({
        id: `post-${post.slug}`,
        group: "Engineering Notes" as const,
        label: post.title,
        hint: `${post.readingMinutes} MIN`,
        icon: <BookOpen size={15} />,
        run: () => {
          onOpenChange(false);
          navigate(`/blog/${post.slug}`);
        },
      })),
      ...(onOpenTerminal && !simpleView
        ? [
            {
              id: "act-terminal",
              group: "Actions" as const,
              label: "Open Interactive Terminal",
              hint: "BACKTICK (`)",
              icon: <Terminal size={15} />,
              run: () => {
                onOpenChange(false);
                onOpenTerminal();
              },
            },
          ]
        : []),
      {
        id: "act-simple-view",
        group: "Actions",
        label: simpleView ? "Disable Simple View" : "Enable Simple View (no games/overlays)",
        hint: simpleView ? "ON" : "OFF",
        icon: <Eye size={15} />,
        run: () => {
          toggleSimpleView();
          onOpenChange(false);
        },
      },
      {
        id: "act-reduce-motion",
        group: "Actions",
        label: reduceMotion ? "Turn Reduce Motion Off" : "Turn Reduce Motion On",
        hint: reduceMotion ? "ON" : "OFF",
        icon: <Sparkles size={15} />,
        run: () => {
          toggleReduceMotion();
          onOpenChange(false);
        },
      },
      {
        id: "act-ubuntu",
        group: "Actions",
        label: "Switch to Ubuntu Desktop UI",
        hint: "OS UI",
        icon: <Layers size={15} />,
        run: () => {
          onOpenChange(false);
          switchEnvironment("ubuntu");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "THEME",
        icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />,
        run: () => {
          toggleTheme();
          onOpenChange(false);
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied ? "Email copied to clipboard" : `Copy Email (${email})`,
        hint: "COPY",
        icon: copied ? <Check size={15} /> : <Copy size={15} />,
        run: copyEmail,
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Download Résumé (PDF)",
        hint: "PDF",
        icon: <Download size={15} />,
        run: () => {
          onOpenChange(false);
          const link = document.createElement("a");
          link.href = "/Sai_Mohith_Kappala_Resume.pdf";
          link.download = "Sai_Mohith_Kappala_Resume.pdf";
          link.click();
        },
      },
    ];

    if (github) {
      base.push({
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "EXT",
        icon: <Github size={15} />,
        run: () => {
          onOpenChange(false);
          window.open(github, "_blank", "noopener,noreferrer");
        },
      });
    }
    if (linkedin) {
      base.push({
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "EXT",
        icon: <Linkedin size={15} />,
        run: () => {
          onOpenChange(false);
          window.open(linkedin, "_blank", "noopener,noreferrer");
        },
      });
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, copied, location.pathname, simpleView, reduceMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      if (returnFocusRef.current) {
        returnFocusRef.current.focus();
        returnFocusRef.current = null;
      }
      return;
    }
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleNavKeys = (e: KeyboardEvent) => {
      if (!filtered.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        filtered[selectedIndex]?.run();
      }
    };
    window.addEventListener("keydown", handleNavKeys);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleNavKeys);
    };
  }, [open, filtered, selectedIndex]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeId = filtered[selectedIndex]?.id;
    if (!activeId) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-cmd-id="${activeId}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, selectedIndex, filtered]);

  const groups = ["Navigate", "Case Studies", "Engineering Notes", "Actions"] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => onOpenChange(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            className="cmd-dialog"
            style={{ transformOrigin: "top right" }}
            initial={effectiveReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.94 }}
            animate={effectiveReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={effectiveReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.96 }}
            transition={snappySpring}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Search size={16} className="cmd-search-icon" aria-hidden="true" />
              <input
                autoFocus
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="cmd-listbox"
                aria-activedescendant={filtered[selectedIndex] ? `cmd-opt-${filtered[selectedIndex].id}` : undefined}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, case study, article, or action..."
                aria-label="Search commands"
              />
              <button
                type="button"
                className="cmd-close"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
              >
                <X size={15} />
              </button>
            </div>

            <div className="cmd-list" id="cmd-listbox" role="listbox" ref={listRef}>
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching commands for “{query}”.</div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (!groupItems.length) return null;
                  return (
                    <div key={group} className="cmd-group">
                      <div className="cmd-group-label">{group}</div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isSelected = globalIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            id={`cmd-opt-${item.id}`}
                            data-cmd-id={item.id}
                            role="option"
                            aria-selected={isSelected}
                            type="button"
                            className={`cmd-item ${isSelected ? "is-selected" : ""}`}
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={item.run}
                          >
                            <span className="cmd-item-left">
                              <span className="cmd-item-icon" aria-hidden="true">
                                {item.icon}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            <span className="cmd-item-right">
                              <span>{item.hint}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
