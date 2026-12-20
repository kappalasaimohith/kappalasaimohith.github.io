import {
  chessProfile,
  email,
  experiences,
  info,
  projects,
  skillCategories,
  socialLinks,
} from "@/components/data/data";
import { caseStudies, featuredOrder } from "@/components/data/caseStudies";
import { allBlogPosts } from "@/lib/blog";
import { unlockAchievement } from "@/lib/achievementEvents";

export interface TerminalActionContext {
  navigate: (to: string) => void;
  scrollTo: (section: string) => void;
  setTheme?: (next: "dark" | "light") => void;
  toggleTheme: () => void;
  currentTheme: "dark" | "light";
  switchEnvironment: (env: "editorial" | "ubuntu") => void;
  currentEnvironment: "editorial" | "ubuntu";
  closeOverlay?: () => void;
}

export interface TerminalExecutionResult {
  lines: string[];
  clear?: boolean;
}

const CORE_COMMANDS = [
  "help",
  "about",
  "projects",
  "open",
  "skills",
  "experience",
  "blog",
  "resume",
  "contact",
  "theme",
  "switch",
  "clear",
  "whoami",
  "chess",
  "achievements",
  "philosophy",
  "github",
] as const;

const EASTER_EGG_COMMANDS = [
  "sudo hire-me",
  "neofetch",
  "matrix",
  "vim",
  "rm -rf /",
  "ls -la",
  "cat .secrets",
] as const;

const PROJECT_OPEN_ALIASES: Record<string, string> = {
  compiler: "online-compiler",
  "online-compiler": "online-compiler",
  vms: "visitor-management",
  "visitor-management": "visitor-management",
  "visitor-management-system": "visitor-management",
  editsync: "edit-sync",
  "edit-sync": "edit-sync",
};

const COMMAND_USAGE_KEY = "sm-terminal-cmds-v1";

function recordCommandUsage(cmd: string) {
  try {
    const raw = window.sessionStorage.getItem(COMMAND_USAGE_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    if (!list.includes(cmd)) {
      const next = [...list, cmd];
      window.sessionStorage.setItem(COMMAND_USAGE_KEY, JSON.stringify(next));
      if (next.length >= 3) {
        unlockAchievement("terminal_explorer");
      }
    }
  } catch {
    // Ignore storage issues
  }
}

function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (__, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function suggestCommand(unknown: string): string | null {
  const normalized = unknown.toLowerCase();
  const prefixMatch = CORE_COMMANDS.find((c) => c.startsWith(normalized));
  if (prefixMatch) return prefixMatch;

  let best: string | null = null;
  let bestScore = Infinity;
  for (const cmd of CORE_COMMANDS) {
    const dist = levenshtein(normalized, cmd);
    if (dist < bestScore && dist <= Math.max(2, Math.floor(cmd.length / 2))) {
      bestScore = dist;
      best = cmd;
    }
  }
  return best;
}

export function getAutocompleteResult(rawInput: string): {
  completed?: string;
  matches: string[];
} {
  const trimmedStart = rawInput.trimStart();
  if (!trimmedStart) {
    return { matches: [...CORE_COMMANDS] };
  }

  const parts = trimmedStart.split(/\s+/);
  if (parts.length === 1 && !trimmedStart.endsWith(" ")) {
    const prefix = parts[0].toLowerCase();
    const matches = CORE_COMMANDS.filter((cmd) => cmd.startsWith(prefix));
    if (matches.length === 1) {
      return { completed: matches[0], matches };
    }
    return { matches };
  }

  const base = parts[0].toLowerCase();
  const argPrefix = (parts[1] ?? "").toLowerCase();
  let argCandidates: string[] = [];

  if (base === "open") {
    argCandidates = [
      ...featuredOrder.map((f) => f.slug),
      ...projects
        .filter((p) => !featuredOrder.some((f) => f.title === p.title))
        .map((p) => p.title.toLowerCase().replace(/\s+/g, "-")),
    ];
  } else if (base === "theme") {
    argCandidates = ["dark", "light"];
  } else if (base === "switch") {
    argCandidates = ["editorial", "ubuntu"];
  } else if (base === "blog") {
    argCandidates = allBlogPosts.map((p) => p.slug);
  }

  const matches = argCandidates.filter((c) => c.startsWith(argPrefix));
  if (matches.length === 1) {
    return { completed: `${base} ${matches[0]}`, matches };
  }
  return { matches };
}

export function executeTerminalCommand(
  rawInput: string,
  ctx: TerminalActionContext,
): TerminalExecutionResult {
  const entered = rawInput.trim();
  if (!entered) return { lines: [] };
  const normalized = entered.toLowerCase();
  const [cmd, ...rest] = normalized.split(/\s+/);
  const arg = rest.join(" ").trim();

  recordCommandUsage(cmd);

  if (cmd === "clear") {
    return { clear: true, lines: ["session cleared — type `help` for available commands"] };
  }

  // Easter eggs (7 curated commands)
  if (normalized === "sudo hire-me" || normalized === "sudo hire") {
    unlockAchievement("secret_hunter");
    ctx.scrollTo("contact");
    ctx.closeOverlay?.();
    return {
      lines: [
        `[sudo] priority handshake accepted for ${email}`,
        "Navigating to #contact — let's build resilient software together.",
      ],
    };
  }

  if (normalized === "neofetch") {
    unlockAchievement("secret_hunter");
    return {
      lines: [
        `  ___ __  __   ${info.name} @ kappalasaimohith`,
        " / __|  \\/  |  Role      : ASE (Windows Admin) @ TCS · Full-Stack Builder",
        " \\__ \\ |\\/| |  Education : B.Tech CSE @ JNTUGV (CGPA 7.35)",
        " |___/_|  |_|  Core      : React, TS, Node, Postgres RLS, Docker, Ollama",
        `               Chess.com : @${chessProfile.username} (Rapid ${chessProfile.ratings.rapid})`,
      ],
    };
  }

  if (normalized === "matrix") {
    unlockAchievement("secret_hunter");
    return {
      lines: [
        "SYSTEM BOUNDARIES: Docker Sandbox [ISOLATED] · PostgreSQL RLS [ENFORCED] · WebSockets [SYNCED]",
      ],
    };
  }

  if (normalized === "vim" || normalized === "vi" || normalized === "nano") {
    unlockAchievement("secret_hunter");
    return {
      lines: [`Good news: this is the portfolio shell, not ${cmd} — no :wq! needed.`],
    };
  }

  if (normalized.startsWith("rm -rf") || normalized === "sudo rm -rf /") {
    unlockAchievement("secret_hunter");
    return {
      lines: ["Permission denied: PostgreSQL RLS policies and container isolation blocked destructive write."],
    };
  }

  if (normalized === "ls" || normalized === "ls -la" || normalized === "ll") {
    unlockAchievement("secret_hunter");
    return {
      lines: [
        "drwxr-xr-x  projects/       (Online Compiler, VMS, Edit Sync, +5 archive)",
        "drwxr-xr-x  experience/     (TCS ASE, Suproc AI Intern, GA Digital Intern)",
        `drwxr-xr-x  blog/           (${allBlogPosts.length} engineering articles)`,
        "-rw-r--r--  Sai_Mohith_Kappala_Resume.pdf",
        "-rw-------  .secrets        (hint: try `cat .secrets`)",
      ],
    };
  }

  if (normalized === "cat .secrets" || normalized === "cat secrets" || normalized === "coffee") {
    unlockAchievement("secret_hunter");
    return {
      lines: [
        `850+ algorithmic problems solved (LC ${1828} · CF ${1173}), Linux tooling, and Chess.com (@${chessProfile.username}).`,
      ],
    };
  }

  if (EASTER_EGG_COMMANDS.some((egg) => egg === normalized)) {
    unlockAchievement("secret_hunter");
  }

  switch (cmd) {
    case "help":
      return {
        lines: [
          "core: help · about · projects · open <project> · skills · experience · blog · resume · contact",
          "controls: theme <dark|light> · switch <editorial|ubuntu> · clear   (Tab to autocomplete · Up/Down history)",
        ],
      };

    case "about":
    case "whoami":
      if (cmd === "about") {
        ctx.scrollTo("about");
      }
      return {
        lines: [
          `${info.name} — B.Tech CSE (JNTUGV, 7.35 CGPA) · ASE (Windows Admin) @ Tata Consultancy Services.`,
          "Full-Stack & Systems focus: React, TypeScript, Node.js, PostgreSQL RLS, Docker isolation, and local LLMs (Ollama).",
        ],
      };

    case "philosophy":
      return {
        lines: [
          "Boundaries first: isolate untrusted runtimes, enforce RBAC inside PostgreSQL RLS, keep interfaces effortless.",
        ],
      };

    case "projects":
    case "works":
      ctx.scrollTo("projects");
      return {
        lines: [
          "Featured Case Studies (run `open <slug>`):",
          ...featuredOrder.map(
            (f) => `  • ${f.slug.padEnd(20, " ")} — ${f.title} (${caseStudies[f.slug]?.category ?? ""})`,
          ),
          `Archive: ${projects
            .filter((p) => !featuredOrder.some((f) => f.title === p.title))
            .map((p) => p.title)
            .join(" · ")}`,
        ],
      };

    case "open":
    case "compiler":
    case "vms":
    case "editsync": {
      const query = cmd === "open" ? arg : cmd;
      if (!query) {
        return {
          lines: [
            `Usage: open <project>  (available: ${featuredOrder.map((f) => f.slug).join(", ")})`,
          ],
        };
      }

      const aliasSlug = PROJECT_OPEN_ALIASES[query];
      const featuredMatch =
        aliasSlug ??
        featuredOrder.find(
          (f) => f.slug === query || f.title.toLowerCase().includes(query),
        )?.slug;

      if (featuredMatch) {
        ctx.closeOverlay?.();
        ctx.navigate(`/projects/${featuredMatch}`);
        return { lines: [`Opening case study /projects/${featuredMatch}...`] };
      }

      const projectMatch = projects.find(
        (p) =>
          p.title.toLowerCase() === query ||
          p.title.toLowerCase().replace(/\s+/g, "-") === query ||
          p.title.toLowerCase().includes(query),
      );
      if (projectMatch) {
        if (projectMatch.demo) {
          window.open(projectMatch.demo, "_blank", "noopener,noreferrer");
          return { lines: [`Opening live deployment for "${projectMatch.title}"...`] };
        }
        ctx.scrollTo("projects");
        ctx.closeOverlay?.();
        return { lines: [`Located "${projectMatch.title}" in Selected Works.`] };
      }

      const blogMatch = allBlogPosts.find(
        (p) => p.slug.includes(query) || p.title.toLowerCase().includes(query),
      );
      if (blogMatch) {
        ctx.closeOverlay?.();
        ctx.navigate(`/blog/${blogMatch.slug}`);
        return { lines: [`Opening article /blog/${blogMatch.slug}...`] };
      }

      return {
        lines: [
          `Project "${query}" not found. Try: ${featuredOrder.map((f) => f.slug).join(", ")}`,
        ],
      };
    }

    case "skills":
    case "stack":
      ctx.scrollTo("skills");
      return {
        lines: skillCategories.map(
          (cat) => `${cat.category}: ${cat.skills.join(", ")}`,
        ),
      };

    case "experience":
    case "exp":
      ctx.scrollTo("experience");
      return {
        lines: experiences.map(
          (e) => `${e.duration} — ${e.jobTitle} @ ${e.company} (${e.location})`,
        ),
      };

    case "blog":
    case "interview": {
      if (cmd === "interview") {
        ctx.closeOverlay?.();
        ctx.navigate("/blog/amazon-interview-experience");
        return { lines: ["Opening Amazon Interview Experience article..."] };
      }
      if (arg) {
        const match = allBlogPosts.find(
          (p) => p.slug.includes(arg) || p.title.toLowerCase().includes(arg),
        );
        if (match) {
          ctx.closeOverlay?.();
          ctx.navigate(`/blog/${match.slug}`);
          return { lines: [`Opening /blog/${match.slug}...`] };
        }
      }
      ctx.closeOverlay?.();
      ctx.navigate("/blog");
      return {
        lines: [
          "Engineering Journal (/blog):",
          ...allBlogPosts.map((p) => `  • ${p.slug} (${p.readingMinutes} min read)`),
        ],
      };
    }

    case "resume": {
      const a = document.createElement("a");
      a.href = "/Sai_Mohith_Kappala_Resume.pdf";
      a.download = "Sai_Mohith_Kappala_Resume.pdf";
      a.click();
      return {
        lines: [
          "Downloading Sai_Mohith_Kappala_Resume.pdf (also hosted at /Sai_Mohith_Kappala_Resume.pdf).",
        ],
      };
    }

    case "contact":
      ctx.scrollTo("contact");
      return {
        lines: [
          `Email: ${email}`,
          `GitHub: ${socialLinks.find((s) => s.label === "GitHub")?.href ?? ""}`,
          "Scrolled to Contact channels.",
        ],
      };

    case "github": {
      const gh = socialLinks.find((s) => s.label === "GitHub")?.href;
      if (gh) window.open(gh, "_blank", "noopener,noreferrer");
      return { lines: [`Opening ${gh}`] };
    }

    case "chess":
      return {
        lines: [
          `Chess.com (@${chessProfile.username}) — Rapid ${chessProfile.ratings.rapid} (Peak ${chessProfile.ratings.rapidBest}) · Bullet ${chessProfile.ratings.bullet} · Blitz ${chessProfile.ratings.blitz} · Puzzles ${chessProfile.ratings.tacticsBest}`,
        ],
      };

    case "achievements":
      return {
        lines: [
          "850+ DSA problems · LeetCode Max Rating 1828 · Codeforces 1173 · CRESENCE 2k24 Organizer · Project Expo 2nd Prize",
        ],
      };

    case "theme": {
      if (!arg) {
        const nextTheme = ctx.currentTheme === "dark" ? "light" : "dark";
        ctx.toggleTheme();
        return { lines: [`Theme toggled to ${nextTheme}.`] };
      }
      if (arg === "dark" || arg === "light") {
        if (ctx.currentTheme === arg) {
          return { lines: [`Already using ${arg} theme.`] };
        }
        if (ctx.setTheme) ctx.setTheme(arg);
        else ctx.toggleTheme();
        return { lines: [`Switched theme to ${arg}.`] };
      }
      return { lines: ['Usage: theme <dark|light> (e.g. "theme light")'] };
    }

    case "switch": {
      if (!arg) {
        const targetEnv = ctx.currentEnvironment === "editorial" ? "ubuntu" : "editorial";
        ctx.closeOverlay?.();
        ctx.switchEnvironment(targetEnv);
        return { lines: [`Switching interface to ${targetEnv}...`] };
      }
      if (arg === "ubuntu" || arg === "editorial") {
        if (ctx.currentEnvironment === arg) {
          return { lines: [`Already running ${arg} interface.`] };
        }
        ctx.closeOverlay?.();
        ctx.switchEnvironment(arg);
        return { lines: [`Switching interface to ${arg}...`] };
      }
      return { lines: ['Usage: switch <editorial|ubuntu> (e.g. "switch ubuntu")'] };
    }

    default: {
      const suggestion = suggestCommand(cmd);
      return {
        lines: [
          suggestion
            ? `command not found: "${entered}" — did you mean "${suggestion}"? Type "help" for commands.`
            : `command not found: "${entered}" — try "help" for all available commands.`,
        ],
      };
    }
  }
}
