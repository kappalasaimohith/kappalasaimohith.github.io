import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import { pickSpring, useReducedMotion } from "@/motion";
import { unlockAchievement } from "@/lib/achievementEvents";

interface RlsBoundaryProbeProps {
  onSolved?: () => void;
}

const RLS_CASES = [
  {
    id: "own-unit",
    actor: "Resident (Unit 304)",
    query: "SELECT * FROM visitors WHERE unit = '304';",
    expected: "ALLOW",
    reason: "auth.uid() matches resident's assigned unit.",
  },
  {
    id: "cross-unit",
    actor: "Resident (Unit 304)",
    query: "SELECT * FROM visitors WHERE unit = '402';",
    expected: "BLOCK",
    reason: "RLS rejects cross-tenant read at the Postgres policy gate.",
  },
  {
    id: "guard-gate",
    actor: "Guard Gate",
    query: "UPDATE checkins SET status = 'EXITED' WHERE pass_id = 88;",
    expected: "ALLOW",
    reason: "Guard role policy grants gate check-in/out updates only.",
  },
] as const;

export const RlsBoundaryProbe = ({ onSolved }: RlsBoundaryProbeProps) => {
  const [testedIds, setTestedIds] = useState<string[]>([]);
  const [lastOutcome, setLastOutcome] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const snappy = pickSpring("snappy", reduceMotion);

  const runProbe = (item: (typeof RLS_CASES)[number]) => {
    setLastOutcome(`${item.expected} — ${item.reason}`);
    setTestedIds((prev) => {
      if (prev.includes(item.id)) return prev;
      const next = [...prev, item.id];
      if (next.length === RLS_CASES.length) {
        unlockAchievement("rls_guardian");
        onSolved?.();
      }
      return next;
    });
  };

  const complete = testedIds.length === RLS_CASES.length;

  return (
    <div className="mini-probe-bar">
      <div className="mini-probe-head">
        <span>
          <Lock size={11} aria-hidden="true" />
          RLS POLICY PROBE ({testedIds.length}/{RLS_CASES.length})
        </span>
        {complete && (
          <span className="mini-probe-complete">
            <CheckCircle2 size={12} aria-hidden="true" /> BOUNDARY VERIFIED
          </span>
        )}
      </div>

      <div className="mini-probe-actions">
        {RLS_CASES.map((item) => {
          const tested = testedIds.includes(item.id);
          return (
            <motion.button
              key={item.id}
              type="button"
              className={`mini-probe-btn ${tested ? "is-tested" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={snappy}
              onClick={() => runProbe(item)}
              title={item.query}
            >
              {item.expected === "BLOCK" ? (
                <ShieldAlert size={11} aria-hidden="true" />
              ) : (
                <ShieldCheck size={11} aria-hidden="true" />
              )}
              <span>{item.actor}: {item.expected === "BLOCK" ? "Unit 402" : item.expected}</span>
            </motion.button>
          );
        })}
      </div>

      {lastOutcome && (
        <motion.p
          key={lastOutcome}
          className="mini-probe-result"
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={snappy}
        >
          {lastOutcome}
        </motion.p>
      )}
    </div>
  );
};

interface SandboxIsolationProbeProps {
  testedRuntimesCount: number;
}

const ISOLATION_CHECKS = [
  { id: "non-root", label: "Non-root UID", result: "uid=1001(sandbox) · dropped CAP_ALL" },
  { id: "net-none", label: "--network=none", result: "External sockets disabled · loopback isolated" },
  { id: "timeout", label: "CPU / RAM limit", result: "256MB cgroup cap · SIGKILL watchdog armed" },
] as const;

/**
 * Compact (< 45s) Docker isolation guard verifier tied to Online Compiler.
 * Unlocks "Runtime Isolation".
 */
export const SandboxIsolationProbe = ({ testedRuntimesCount }: SandboxIsolationProbeProps) => {
  const [checked, setChecked] = useState<string[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const snappy = pickSpring("snappy", reduceMotion);

  const runCheck = (item: (typeof ISOLATION_CHECKS)[number]) => {
    setStatusMsg(item.result);
    setChecked((prev) => {
      if (prev.includes(item.id)) return prev;
      const next = [...prev, item.id];
      if (next.length === ISOLATION_CHECKS.length || (next.length >= 2 && testedRuntimesCount >= 1)) {
        unlockAchievement("sandbox_runner");
      }
      return next;
    });
  };

  return (
    <div className="mini-probe-bar">
      <div className="mini-probe-head">
        <span>
          <Terminal size={11} aria-hidden="true" />
          CONTAINER GUARD ({checked.length}/{ISOLATION_CHECKS.length})
        </span>
        {checked.length >= 2 && (
          <span className="mini-probe-complete">
            <CheckCircle2 size={12} aria-hidden="true" /> SANDBOX ISOLATED
          </span>
        )}
      </div>

      <div className="mini-probe-actions">
        {ISOLATION_CHECKS.map((item) => {
          const done = checked.includes(item.id);
          return (
            <motion.button
              key={item.id}
              type="button"
              className={`mini-probe-btn ${done ? "is-tested" : ""}`}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={snappy}
              onClick={() => runCheck(item)}
            >
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </div>

      {statusMsg && (
        <motion.p
          key={statusMsg}
          className="mini-probe-result"
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={snappy}
        >
          {statusMsg}
        </motion.p>
      )}
    </div>
  );
};
