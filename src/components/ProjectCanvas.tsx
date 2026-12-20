import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Expand,
  Globe,
  ImageIcon,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { caseStudies } from "@/components/data/caseStudies";
import { projects } from "@/components/data/data";
import { pickSpring, usePortfolioPreferences, useReducedMotion } from "@/motion";
import ImageLightbox from "@/components/ImageLightbox";
import LiveWebsitePreview from "@/components/LiveWebsitePreview";

const RlsBoundaryProbe = lazy(() =>
  import("@/components/ProjectMiniChallenges").then((m) => ({ default: m.RlsBoundaryProbe })),
);
const SandboxIsolationProbe = lazy(() =>
  import("@/components/ProjectMiniChallenges").then((m) => ({ default: m.SandboxIsolationProbe })),
);

export type CanvasView = "visual" | "live" | "product" | "architecture";

interface ProjectCanvasProps {
  slug: string;
  defaultView?: CanvasView;
}

const compilerRuntimes = {
  python: {
    file: "main.py",
    label: "Python",
    code: [
      "def execute_sandbox(runtime: str):",
      '    return f"Isolated {runtime} container ready"',
      "",
      'print(execute_sandbox("Python 3.12"))',
    ],
    output: "Isolated Python 3.12 container ready",
  },
  go: {
    file: "main.go",
    label: "Go",
    code: [
      "package main",
      'import "fmt"',
      "func main() {",
      '    fmt.Println("Go container · exit 0")',
      "}",
    ],
    output: "Go container · exit 0",
  },
  rust: {
    file: "main.rs",
    label: "Rust",
    code: [
      "fn main() {",
      '    println!("Rust binary compiled cleanly");',
      "}",
    ],
    output: "Rust binary compiled cleanly",
  },
} as const;

const vmsRoles = {
  resident: {
    badge: "RESIDENT ROLE · RLS SCOPED",
    heading: "Pre-Authorised Visitors",
    rows: [
      { title: "Pre-authorise Guest Entry", detail: "Pass generated · Apartment unit scoped", status: "APPROVED" },
      { title: "Delivery Arrival Alert", detail: "Real-time approval toggle via Supabase", status: "PENDING" },
    ],
    copilot: 'Copilot › "Approve delivery arrival for today"',
  },
  guard: {
    badge: "GUARD GATE · CHECK-IN / OUT",
    heading: "Active Gate Queue",
    rows: [
      { title: "Guest Arrival Verification", detail: "Resident pre-authorised · Gate check-in", status: "CHECKED IN" },
      { title: "Visitor Exit Logging", detail: "Timestamp recorded to immutable ledger", status: "LOGGED OUT" },
    ],
    copilot: 'Copilot › "Mark verified visitor as checked in"',
  },
  admin: {
    badge: "ADMIN · IMMUTABLE AUDIT TRAIL",
    heading: "Operations & Audit Log",
    rows: [
      { title: "RLS Policy Enforcement", detail: "Strict role isolation across residents & guards", status: "VERIFIED" },
      { title: "Audit Event #409", detail: "Approval action signed with actor & timestamp", status: "IMMUTABLE" },
    ],
    copilot: 'Copilot › "Show pending gate requests"',
  },
} as const;

const ProjectCanvas = ({ slug, defaultView = "visual" }: ProjectCanvasProps) => {
  const [view, setView] = useState<CanvasView>(defaultView);
  const [lang, setLang] = useState<keyof typeof compilerRuntimes>("python");
  const [runCount, setRunCount] = useState(0);
  const [vmsRole, setVmsRole] = useState<keyof typeof vmsRoles>("resident");
  const [editorMode, setEditorMode] = useState<"split" | "source">("split");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { simpleView } = usePortfolioPreferences();
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const snappySpring = pickSpring("snappy", reduceMotion);

  const study = caseStudies[slug];
  const project = study ? projects.find((p) => p.title === study.title) : undefined;

  return (
    <>
      <div className="project-canvas" data-cursor="INTERACT">
        <div className="canvas-topbar">
          <div className="canvas-window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div
            className="canvas-mode-switch"
            role="tablist"
            aria-label={`${study?.title ?? slug} preview mode`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "visual"}
              className={view === "visual" ? "is-active" : ""}
              onClick={() => setView("visual")}
            >
              <ImageIcon size={12} aria-hidden="true" />
              <span>Visual</span>
            </button>
            {project?.demo && (
              <button
                type="button"
                role="tab"
                aria-selected={view === "live"}
                className={view === "live" ? "is-active" : ""}
                onClick={() => setView("live")}
              >
                <Globe size={12} aria-hidden="true" />
                <span>Live Site</span>
              </button>
            )}
            <button
              type="button"
              role="tab"
              aria-selected={view === "product"}
              className={view === "product" ? "is-active" : ""}
              onClick={() => setView("product")}
            >
              <Terminal size={12} aria-hidden="true" />
              <span>Interactive UI</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "architecture"}
              className={view === "architecture" ? "is-active" : ""}
              onClick={() => setView("architecture")}
            >
              <Layers size={12} aria-hidden="true" />
              <span>Architecture</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "visual" && study ? (
            <motion.div
              key="visual"
              className="canvas-visual-pane"
              initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={smoothSpring}
            >
              <div className="canvas-visual-frame">
                <img
                  src={study.coverImage}
                  alt={study.coverAlt}
                  width={1344}
                  height={756}
                  loading="lazy"
                  decoding="async"
                  className="canvas-visual-img"
                />
                <div className="canvas-visual-overlay">
                  <span className="canvas-visual-tag">CONCEPT RENDER · {study.yearLabel}</span>
                  <div className="canvas-visual-actions">
                    {project?.demo && (
                      <button
                        type="button"
                        className="canvas-zoom-btn"
                        onClick={() => setView("live")}
                        aria-label={`Preview ${study.title} live website inline`}
                        data-cursor="PREVIEW"
                      >
                        <Globe size={13} aria-hidden="true" />
                        <span>Live Preview</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className="canvas-zoom-btn"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Expand ${study.title} visual in fullscreen`}
                      data-cursor="ZOOM"
                    >
                      <Expand size={13} aria-hidden="true" />
                      <span>Zoom</span>
                    </button>
                    {project?.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="canvas-demo-pill"
                        data-cursor="LIVE"
                      >
                        <span>Open App</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : view === "live" && study && project?.demo ? (
            <motion.div
              key="live"
              className="canvas-live-pane"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={snappySpring}
            >
              <LiveWebsitePreview
                title={study.title}
                url={project.demo}
                embeddable={project.embeddable}
                isSelf={project.isSelf}
                fallbackImage={study.coverImage}
                onFallbackInteractive={() => setView("product")}
              />
            </motion.div>
          ) : view === "architecture" && study ? (
            <motion.div
              key="architecture"
              className="canvas-arch"
              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={smoothSpring}
            >
              <div className="canvas-arch-header">
                <span>SYSTEM TOPOLOGY</span>
                <span>{study.yearLabel}</span>
              </div>
              <div className="canvas-arch-flow">
                {study.architecture.map((node, index) => (
                  <motion.div
                    key={node.layer}
                    className="canvas-arch-node"
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...snappySpring, delay: index * 0.04 }}
                  >
                    <div className="arch-node-top">
                      <span className="arch-node-layer">{node.layer}</span>
                      <span className="arch-node-stack">{node.stack}</span>
                    </div>
                    <p>{node.detail}</p>
                    {index < study.architecture.length - 1 && (
                      <span className="arch-connector" aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : slug === "online-compiler" ? (
            <motion.div
              key="compiler"
              className="canvas-compiler"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div className="compiler-bar">
                <div className="compiler-tabs" role="group" aria-label="Select sample compiler runtime">
                  {(Object.keys(compilerRuntimes) as Array<keyof typeof compilerRuntimes>).map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={lang === key}
                      className={lang === key ? "is-active" : ""}
                      onClick={() => setLang(key)}
                    >
                      {compilerRuntimes[key].file}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="compiler-run-btn"
                  aria-label={`Replay sample output for ${compilerRuntimes[lang].label}`}
                  onClick={() => setRunCount((c) => c + 1)}
                >
                  <Play size={11} aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>

              <div className="compiler-body">
                <div className="compiler-code">
                  {compilerRuntimes[lang].code.map((line, idx) => (
                    <div key={idx} className="code-row">
                      <span className="code-ln">{String(idx + 1).padStart(2, "0")}</span>
                      <code>{line || "\u00A0"}</code>
                    </div>
                  ))}
                </div>

                <div className="compiler-stdout">
                  <div className="stdout-label">
                    <Terminal size={12} aria-hidden="true" />
                    <span>SAMPLE OUTPUT · {compilerRuntimes[lang].label.toUpperCase()}</span>
                  </div>
                  <motion.p
                    key={`${lang}-${runCount}`}
                    initial={{ opacity: 0.4, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {compilerRuntimes[lang].output}
                  </motion.p>
                  <small>
                    7 supported runtimes: Python, JS, Go, PHP, Rust, C++, Swift
                  </small>
                </div>

                {!simpleView && (
                  <Suspense fallback={null}>
                    <SandboxIsolationProbe testedRuntimesCount={runCount + 1} />
                  </Suspense>
                )}
              </div>
            </motion.div>
          ) : slug === "visitor-management" ? (
            <motion.div
              key="vms"
              className="canvas-vms"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div className="vms-role-bar">
                <span className="vms-rls-tag">
                  <ShieldCheck size={12} aria-hidden="true" />
                  <span>{vmsRoles[vmsRole].badge}</span>
                </span>
                <div className="vms-role-pills" role="group" aria-label="Preview user role">
                  {(["resident", "guard", "admin"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      aria-pressed={vmsRole === role}
                      className={vmsRole === role ? "is-active" : ""}
                      onClick={() => setVmsRole(role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vms-panel">
                <div className="vms-panel-title">{vmsRoles[vmsRole].heading}</div>
                <div className="vms-rows">
                  {vmsRoles[vmsRole].rows.map((row) => (
                    <div key={row.title} className="vms-row">
                      <div>
                        <strong>{row.title}</strong>
                        <small>{row.detail}</small>
                      </div>
                      <span className={`vms-status ${row.status === "PENDING" ? "is-pending" : ""}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="vms-copilot">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{vmsRoles[vmsRole].copilot}</span>
                </div>

                {!simpleView && (
                  <Suspense fallback={null}>
                    <RlsBoundaryProbe />
                  </Suspense>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edit-sync"
              className="canvas-editsync"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div className="editsync-bar">
                <div className="editsync-files">
                  <span className="is-active">architecture-notes.md</span>
                  <span>changelog.txt</span>
                </div>
                <div className="editsync-controls">
                  <span className="collab-avatars" aria-hidden="true">
                    <b>SM</b>
                    <b>AK</b>
                  </span>
                  <button
                    type="button"
                    className={editorMode === "split" ? "is-active" : ""}
                    aria-label="Toggle rendered preview"
                    aria-pressed={editorMode === "split"}
                    onClick={() => setEditorMode(editorMode === "split" ? "source" : "split")}
                  >
                    {editorMode === "split" ? "Split View" : "Markdown"}
                  </button>
                </div>
              </div>

              <div className={`editsync-workspace ${editorMode === "source" ? "is-single" : ""}`}>
                <div className="editsync-source">
                  <small>MARKDOWN SOURCE</small>
                  <pre>
                    {`# Edit Sync\n\nReal-time **.md** and **.txt**\ncollaboration without merge conflicts.\n\n- Syntax highlighting\n- Deterministic undo / redo`}
                  </pre>
                </div>
                {editorMode === "split" && (
                  <div className="editsync-rendered">
                    <small>SYNCED PREVIEW</small>
                    <h4>Edit Sync</h4>
                    <p>
                      Real-time <strong>.md</strong> and <strong>.txt</strong> collaboration without
                      merge conflicts.
                    </p>
                    <span className="live-caret-tag">Collaborator editing · conflict-free</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {study && (
        <ImageLightbox
          open={lightboxOpen}
          src={study.coverImage}
          alt={study.coverAlt}
          caption={`${study.title} — ${study.yearLabel} (Architectural Concept Artwork)`}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
};

export default ProjectCanvas;
