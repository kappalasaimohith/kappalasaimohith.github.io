export interface CaseStudyMeta {
  slug: string;
  index: string;
  title: string;
  category: string;
  yearLabel: string;
  coverImage: string;
  coverAlt: string;
  overview: string;
  problem: string;
  solution: string;
  technicalDecisions: string[];
  hardestChallenge: string;
  whatILearned: string;
  whyItMatters: string;
  features: string[];
  architecture: Array<{
    layer: string;
    detail: string;
    stack: string;
  }>;
  highlights: string[];
}

export const caseStudies: Record<string, CaseStudyMeta> = {
  "online-compiler": {
    slug: "online-compiler",
    index: "01",
    title: "Online Compiler",
    category: "DEVELOPER INFRASTRUCTURE",
    yearLabel: "MULTI-RUNTIME SANDBOX",
    coverImage: "/images/compiler-studio.jpg",
    coverAlt: "Architectural 3D render representing isolated multi-runtime Docker containers for Online Compiler",
    overview:
      "A browser-based code execution platform supporting real-time execution across Python, JavaScript, Go, PHP, Rust, C++, and Swift.",
    problem:
      "Testing code across seven different languages usually forces local toolchain installs—and executing untrusted code on a shared backend is dangerous without process and filesystem isolation.",
    solution:
      "I paired a syntax-aware Next.js and CodeMirror editor with a Node.js orchestration API that spins up isolated Docker containers per language runtime and streams stdout/stderr back cleanly.",
    technicalDecisions: [
      "Separated the Next.js + CodeMirror client from a dedicated Node.js execution API so the UI stays stateless and responsive.",
      "Used Docker container isolation per submission rather than running host-level child processes directly.",
      "Standardized compile-and-run contracts so compiled languages (Go, Rust, C++, Swift) and interpreted languages (Python, JS, PHP) report uniform diagnostics.",
    ],
    hardestChallenge:
      "Handling both compiled and interpreted runtimes consistently inside isolated Docker containers while returning clean, unambiguous compiler errors versus runtime output without stalling the request pipeline.",
    whatILearned:
      "How container lifecycle overhead, execution timeouts, and structured error boundaries shape perceived speed in developer tools.",
    whyItMatters:
      "Removes environment setup friction so anyone can prototype or verify syntax across seven languages from a browser tab safely.",
    features: [
      "Real-time execution for 7 languages",
      "CodeMirror syntax-aware editor",
      "Docker-isolated container runtime",
      "Node.js execution backend",
      "Deterministic stdout & stderr feedback",
      "Responsive multi-pane coding layout",
    ],
    architecture: [
      {
        layer: "01 / Editor Client",
        detail: "Syntax-highlighted workspace with language switching and submission controls.",
        stack: "Next.js · CodeMirror",
      },
      {
        layer: "02 / API Orchestrator",
        detail: "Receives source payloads, provisions runtime execution, and streams results.",
        stack: "Node.js",
      },
      {
        layer: "03 / Sandboxed Runtimes",
        detail: "Ephemeral isolated containers for Python, JS, Go, PHP, Rust, C++, and Swift.",
        stack: "Docker Containers",
      },
    ],
    highlights: [
      "Approach: Stateless Node.js orchestrator dispatching isolated Docker containers across 7 runtimes.",
      "Hardest part: Standardizing compile-and-execute feedback across both compiled and interpreted languages.",
      "Takeaway: Clear boundary isolation makes multi-language execution predictable and safe.",
    ],
  },
  "visitor-management": {
    slug: "visitor-management",
    index: "02",
    title: "Visitor Management System",
    category: "COMMUNITY OPERATIONS & AI",
    yearLabel: "RBAC + RLS + AI COPILOT",
    coverImage: "/images/vms-security.jpg",
    coverAlt: "Architectural 3D render symbolizing PostgreSQL Row Level Security rings and role boundaries for Visitor Management System",
    overview:
      "A MyGate-style community operations platform where residents pre-authorise visitors, guards manage gate check-in/out, and admins oversee operations with an immutable audit trail.",
    problem:
      "Gate operations break down when approvals rely on phone calls or loose UI checks—residents, guards, and admins need fast real-time coordination with strict data isolation and accountability.",
    solution:
      "Built on Supabase and PostgreSQL with Row Level Security (RLS), real-time approval workflows, an append-only audit trail, and a Gemini-powered AI Copilot restricted to validated command intents.",
    technicalDecisions: [
      "Enforced resident, guard, and admin boundaries directly at the PostgreSQL Row Level Security (RLS) layer instead of trusting client-side route guards alone.",
      "Recorded every approval, denial, and gate transition in an immutable audit table with no application-level update or delete policies.",
      "Constrained the Gemini API Copilot to structured, role-validated commands before touching database mutations.",
    ],
    hardestChallenge:
      "Designing RLS policies and AI Copilot command validation so natural-language requests feel effortless for residents and admins while remaining strictly impossible to abuse across role boundaries.",
    whatILearned:
      "Database-level security (RLS) simplifies application code once modeled cleanly, and LLM interfaces should always translate into typed, validated intents.",
    whyItMatters:
      "Demonstrates how everyday community gate workflows benefit from database-enforced RBAC, auditability, and guarded AI automation.",
    features: [
      "Resident, Guard & Admin RBAC",
      "Supabase Auth & PostgreSQL RLS",
      "Real-time visitor approvals & denials",
      "Natural-language AI Copilot",
      "Immutable administrative audit trail",
      "Gate check-in & check-out workflows",
    ],
    architecture: [
      {
        layer: "01 / Role-Scoped UI",
        detail: "Dedicated operational views for residents, gate guards, and administrators.",
        stack: "React · Vite",
      },
      {
        layer: "02 / Command & AI Layer",
        detail: "Validates natural-language instructions and orchestrates operational actions.",
        stack: "Node.js · Gemini API",
      },
      {
        layer: "03 / Security & Ledger",
        detail: "Enforces per-role data isolation and writes immutable audit records.",
        stack: "Supabase · PostgreSQL · RLS",
      },
    ],
    highlights: [
      "Approach: PostgreSQL Row Level Security (RLS) paired with an immutable operational audit log.",
      "Hardest part: Mapping natural-language Gemini AI Copilot prompts strictly to role-validated actions.",
      "Takeaway: Security boundaries belong in the database engine, not just React routes.",
    ],
  },
  "edit-sync": {
    slug: "edit-sync",
    index: "03",
    title: "Edit Sync",
    category: "COLLABORATIVE TOOLING",
    yearLabel: "CONFLICT-FREE DOCUMENT EDITOR",
    coverImage: "/images/edit-sync.jpg",
    coverAlt: "Architectural 3D render depicting synchronized dual document planes for Edit Sync",
    overview:
      "A collaborative text and Markdown editor designed for .md and .txt files with syntax highlighting, undo/redo history, and conflict-free editing.",
    problem:
      "Shared writing tools often introduce heavy UI chrome or drop cursor stability and undo/redo predictability when multiple edits happen concurrently across devices.",
    solution:
      "Engineered a TypeScript-first React workspace with shadcn/ui primitives that separates responsive local editor feedback from conflict-free document synchronization.",
    technicalDecisions: [
      "Built strictly typed document state transitions in TypeScript to keep .md and .txt buffers predictable.",
      "Decoupled immediate local typing ergonomics and syntax highlighting from conflict-free remote convergence.",
      "Used lightweight shadcn/ui primitives to preserve screen space for writing across desktop and mobile viewports.",
    ],
    hardestChallenge:
      "Preserving intuitive local undo/redo history and cursor focus while concurrent edits converge across clients without overwriting user intent.",
    whatILearned:
      "In collaborative interfaces, perceived latency and predictable local state matter just as much as the sync mechanism underneath.",
    whyItMatters:
      "Shows how clean React + TypeScript state modeling turns plain `.md` and `.txt` workflows into a low-friction collaborative tool.",
    features: [
      "Support for .md and .txt files",
      "Real-time conflict-free collaboration",
      "Syntax highlighting",
      "Deterministic undo and redo",
      "Low-latency state updates",
      "Responsive cross-device layout",
    ],
    architecture: [
      {
        layer: "01 / Interface Primitives",
        detail: "Accessible, distraction-free editor shell and file workspace controls.",
        stack: "React · TypeScript · shadcn/ui",
      },
      {
        layer: "02 / Document State",
        detail: "Tracks syntax highlighting, revision history, and undo/redo stacks.",
        stack: "TypeScript State Engine",
      },
      {
        layer: "03 / Sync Layer",
        detail: "Converges concurrent edits across collaborators without conflicts.",
        stack: "Conflict-Free Collaboration",
      },
    ],
    highlights: [
      "Approach: TypeScript-driven React workspace built with shadcn/ui for .md and .txt workflows.",
      "Hardest part: Keeping local undo/redo and syntax highlighting responsive during conflict-free sync.",
      "Takeaway: Separating local UI responsiveness from sync state prevents editor jank.",
    ],
  },
};

export const featuredOrder = [
  { title: "Online Compiler", slug: "online-compiler" },
  { title: "Visitor Management System", slug: "visitor-management" },
  { title: "Edit Sync", slug: "edit-sync" },
] as const;

export const workshopCategories: Record<string, { category: "Full Stack" | "AI" | "Frontend"; domain: string }> = {
  "Chat App": { category: "Full Stack", domain: "REAL-TIME MESSAGING" },
  "Ecommerce Scraper": { category: "AI", domain: "NLP & EXTRACTION" },
  "Weather App": { category: "Full Stack", domain: "API & CACHING" },
  "NOTES-APP": { category: "Full Stack", domain: "MERN APPLICATION" },
  "Portfolio Website": { category: "Frontend", domain: "INTERACTIVE DESIGN" },
};
