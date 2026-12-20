import {
  Github,
  Eye,
  Code,
  Search,
  FolderGit2,
  FolderOpen,
  LayoutGrid,
  Layers3,
  X,
  Terminal,
} from "lucide-react";
import { motion } from "framer-motion";
import { UbuntuWindow } from "./UbuntuWindow";
import { useMemo, useState } from "react";
import { projects } from "../data/data";
import { UBUNTU_SPRINGS, useUbuntuReducedMotion } from "@/motion";

interface Project {
  title: string;
  desc: string;
  tags: string[];
  stars: number;
  language: string;
  langColor: string;
  codeSnippet: string;
  source: string;
  preview: string;
  liveDemo?: string;
}

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [search, setSearch] = useState("");
  const [layoutMode, setLayoutMode] = useState<"grid" | "folders">("grid");
  const reduceMotion = useUbuntuReducedMotion();

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter((project) =>
      [project.title, project.desc, project.language, ...project.tags]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [search]);

  return (
    <UbuntuWindow title="Projects —~/workspace/projects" windowId="projects" className="h-full">
      <div className="relative space-y-6 overflow-x-hidden touch-pan-y animate-fade-up">
        <div className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-primary/10 blur-[90px] pointer-events-none" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              <FolderGit2 className="h-3 w-3" />
              Selected Work
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Projects<span className="text-primary">.</span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Browse cards or switch to Folders view to inspect source snippets inside ~/workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-border/70 bg-background/60 p-1">
              <button
                type="button"
                onClick={() => setLayoutMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                  layoutMode === "grid"
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("folders")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                  layoutMode === "folders"
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Folders</span>
              </button>
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
                className="w-full rounded-xl border border-border/70 bg-background/60 py-2 pl-9 pr-3 text-xs outline-none transition-all focus:border-primary/60 focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>
        </div>

        {selectedProject && (
          <section className="overflow-hidden rounded-2xl border border-border/60 bg-[#100d16] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-primary" />
                <span className="font-mono text-xs text-white/70">
                  ~/projects/{selectedProject.title.toLowerCase().replace(/\s+/g, "-")}/main.snippet
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-md p-1 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close code preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="max-h-72 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words p-4 font-mono text-xs leading-relaxed text-foreground/80">
              <code>{selectedProject.codeSnippet}</code>
            </pre>
          </section>
        )}

        {layoutMode === "folders" ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProjects.map((project) => {
              const slugName = project.title.toLowerCase().replace(/\s+/g, "-");
              const isOpen = selectedProject?.title === project.title;
              return (
                <motion.button
                  key={project.title}
                  type="button"
                  whileHover={reduceMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  transition={UBUNTU_SPRINGS.snappy}
                  onClick={() => setSelectedProject(isOpen ? null : project)}
                  className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors ${
                    isOpen
                      ? "border-primary/60 bg-primary/10"
                      : "border-border/60 bg-card/50 hover:border-primary/40 hover:bg-card"
                  }`}
                >
                  <FolderOpen
                    className={`h-7 w-7 ${isOpen ? "text-primary" : "text-primary/80"}`}
                  />
                  <div className="w-full truncate font-mono text-xs font-semibold text-foreground">
                    {slugName}/
                  </div>
                  <div className="text-[11px] text-muted-foreground">{project.language}</div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, i) => (
              <motion.article
                key={project.title}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={UBUNTU_SPRINGS.smooth}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:border-primary/40 hover:bg-card hover:shadow-xl hover:shadow-primary/5"
              >
                <div
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full blur-3xl opacity-10 transition-opacity group-hover:opacity-25"
                  style={{ backgroundColor: project.langColor }}
                />
                <div className="relative flex h-full flex-col">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-primary/10 text-primary">
                      <Layers3 className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {project.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-primary/10 bg-primary/10 px-2 py-1 text-[9px] font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-border/40 pt-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.langColor }}
                      />
                      <span className="text-[10px] text-muted-foreground">{project.language}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedProject(
                            selectedProject?.title === project.title ? null : project,
                          )
                        }
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                        title="View code"
                      >
                        <Code className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={project.preview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                        title="Live preview"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                        title="Source code"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border py-12 text-center">
            <Search className="mb-3 h-6 w-6 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">No projects found</p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-3 text-xs text-primary hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </UbuntuWindow>
  );
};
