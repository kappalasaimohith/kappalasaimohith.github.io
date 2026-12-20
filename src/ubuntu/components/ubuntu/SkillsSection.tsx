
import { UbuntuWindow } from "./UbuntuWindow";
import { useMemo, useState } from "react";
import { skills, skillCategories as categories } from "../data/data";
import {
  Code2,
  Layers3,
  Terminal,
  Sparkles,
  Search,
  Package,
  ChevronRight,
  Cpu,
  Database,
  Network,
  ShieldCheck,
  Box,
  BrainCircuit,
  ServerCog,
  FlaskConical,
  TerminalSquare,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiAntdesign,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
  SiPostman,
  SiCmake,
  SiOllama,
  SiGooglegemini,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";

const skillIcons: Record<string, IconType> = {
  "HTML5": SiHtml5,
  "CSS3": FaCss3Alt,
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "React": SiReact,
  "Tailwind CSS": SiTailwindcss,
  "Ant Design": SiAntdesign,
  "shadcn/ui": SiShadcnui,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Django": SiDjango,
  "REST APIs": ServerCog,
  "WebSockets": Network,
  "Authentication & RBAC": ShieldCheck,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "Supabase": SiSupabase,
  "SQL": Database,
  "Schema Design": Database,
  "Gemini API": SiGooglegemini,
  "Deepseek API": BrainCircuit,
  "Ollama / Local LLMs": SiOllama,
  "AI Automation": BrainCircuit,
  "Lead Extraction (Apify)": Box,
  "LLM-based Generation": BrainCircuit,
  "Git & GitHub": SiGit,
  "Docker": SiDocker,
  "Linux": SiLinux,
  "Shell Scripting": TerminalSquare,
  "VS Code": Code2,
  "Postman": SiPostman,
  "Google Test (gtest)": FlaskConical,
  "CMake": SiCmake,
  "Unit Testing": FlaskConical,
  "Integration Testing": Network,
};

const getSkillIcon = (name: string) => skillIcons[name] ?? SiGithub;

export const SkillsSection = ({
  onNavigate,
}: {
  onNavigate?: (s: string) => void;
}) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory =
        activeCategory === "All" ||
        skill.category === activeCategory;

      const matchesSearch = skill.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const categoryList = [
    "All",
    ...categories.filter((category) => category !== "All"),
  ];

  const categoryCount = (category: string) =>
    category === "All"
      ? skills.length
      : skills.filter((s) => s.category === category).length;

  const featured = skills.slice(0, 3);

  return (
    <UbuntuWindow
      title="Skills & Technologies"
      windowId="skills"
      className="h-full"
    >
      <div className="relative overflow-hidden space-y-7 p-1">

        <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="absolute top-80 -left-24 w-64 h-64 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

        {/* Header */}
        <section className="relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-semibold tracking-[0.18em] uppercase mb-4">
                <Sparkles size={12} />
                My Tech Universe
              </div>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Skills<span className="text-primary">.</span>
              </h2>

              <p className="text-sm text-muted-foreground mt-2 max-w-md leading-relaxed">
                Technologies, tools, and frameworks I use to
                transform ideas into real-world digital experiences.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-md px-4 py-3 min-w-[105px]">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Code2 size={13} />
                  <span className="text-[10px] uppercase tracking-wider">
                    Technologies
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {skills.length}
                  <span className="text-primary">+</span>
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-md px-4 py-3 min-w-[105px]">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Layers3 size={13} />
                  <span className="text-[10px] uppercase tracking-wider">
                    Categories
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {categories.length - 1}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured technologies */}
        <section className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={15} className="text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Featured Technologies
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featured.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <div
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity"
                  style={{ backgroundColor: skill.color }}
                />

                <div className="relative flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      color: skill.color,
                    }}
                  >
                    {(() => {
                      const SkillIcon = getSkillIcon(skill.name);
                      return <SkillIcon size={24} />;
                    })()}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {skill.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                      {skill.category}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    Featured stack
                  </span>
                  <span className="text-primary">
                    <ChevronRight size={15} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Cpu size={16} className="text-primary" />
                <h3 className="font-semibold text-foreground text-sm">
                  Technology Stack
                </h3>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Explore my development toolkit.
              </p>
            </div>

            <div className="relative w-full sm:w-52">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search technologies..."
                className="w-full rounded-xl border border-border/70 bg-background/60 py-2.5 pl-9 pr-3 text-xs outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none">
            {categoryList.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 ${active
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-card/60 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40"
                    }`}
                >
                  {category}
                  <span className={`ml-2 text-[10px] ${active
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                    }`}>
                    {categoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-xl hover:shadow-primary/5 animate-in fade-in slide-in-from-bottom-2"
                style={{
                  animationDelay: `${Math.min(index * 35, 350)}ms`,
                  animationFillMode: "both",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-20"
                  style={{ backgroundColor: skill.color }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 text-2xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3"
                      style={{
                        backgroundColor: `${skill.color}15`,
                        color: skill.color,
                      }}
                    >
                      {(() => {
                        const SkillIcon = getSkillIcon(skill.name);
                        return <SkillIcon size={22} />;
                      })()}
                    </div>

                    <span className="text-[9px] text-muted-foreground/50 font-mono">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {skill.name}
                  </h4>

                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1.5">
                    {skill.category}
                  </p>

                  <div className="mt-4 h-1 w-full rounded-full bg-muted/70 overflow-hidden">
                    <div
                      className="h-full w-0 rounded-full transition-all duration-500 group-hover:w-full"
                      style={{
                        backgroundColor: skill.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-14 text-center rounded-2xl border border-dashed border-border">
              <Search size={25} className="text-muted-foreground mb-3" />
              <p className="text-sm font-medium text-foreground">
                No technologies found
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-4 text-xs text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* Terminal */}
        <section className="relative overflow-hidden rounded-2xl border border-border/60 bg-[#100d16] shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <span className="ml-2 text-[10px] font-mono text-white/50">
                developer@portfolio: ~/skills
              </span>
            </div>

            <Terminal size={14} className="text-white/40" />
          </div>

          <div className="p-4 md:p-5 font-mono text-[11px] leading-7">
            <p className="text-white/40">
              <span className="text-green-400">developer@portfolio</span>
              <span className="text-white/50">:</span>
              <span className="text-blue-400">~/skills</span>
              <span className="text-white"> $ ls --installed</span>
            </p>

            <p className="text-white/50 mt-2">
              Initializing developer environment...
            </p>

            <p className="text-green-400/90">
              ✓ Environment successfully loaded.
            </p>

            <div className="my-4 h-px bg-white/10" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              {filtered.slice(0, 10).map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-purple-300 truncate">
                    {skill.name.toLowerCase().replace(/[./\s]/g, "-")}
                  </span>
                  <span className="text-green-400/80 shrink-0">
                    [installed]
                  </span>
                </div>
              ))}
            </div>

            <div className="my-4 h-px bg-white/10" />

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-green-400">developer@ubuntu</span>
              <span className="text-blue-400">~/skills</span>
              <span className="text-white">$</span>
              <span className="text-white/80">
                echo "Ready to build something amazing."
              </span>
              <span className="inline-block w-1.5 h-3.5 bg-primary animate-pulse" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="flex items-center justify-between flex-wrap gap-3 px-1 pb-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            All systems operational
          </div>

          <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono">
            <Package size={12} />
            {filtered.length} packages displayed
          </div>
        </div>

      </div>
    </UbuntuWindow>
  );
};
