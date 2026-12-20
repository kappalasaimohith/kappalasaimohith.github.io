---
title: Isolating Untrusted Code Execution with Node.js & Docker
slug: docker-isolated-code-execution
date: 2026-02-14
category: Systems & DevOps
tags:
  - Docker
  - Node.js
  - Next.js
  - CodeMirror
summary: Architectural notes from building Online Compiler—supporting real-time execution across seven languages inside isolated container environments.
featured: false
coverPattern: matrix
projectRef: Online Compiler
---

## Why Isolation Matters

Executing user-submitted code directly on a host machine introduces immediate security, stability, and reproducibility risks. A single infinite loop, filesystem mutation, or runaway memory allocation can degrade the entire service for every other user.

In **Online Compiler**, the goal was to support seven distinct runtimes—Python, JavaScript, Go, PHP, Rust, C++, and Swift—through a single responsive Next.js and CodeMirror interface without asking users to configure anything locally.

## The Three-Layer Execution Pipeline

Rather than maintaining fragile language sandboxes in-process, the backend separates editor ergonomics from runtime execution:

1. **Syntax-Aware Client (Next.js + CodeMirror):** Captures source buffers, language selection, and execution triggers with minimal latency.
2. **Execution Orchestrator (Node.js):** Validates incoming payloads, maps the requested runtime to a deterministic container image, and enforces execution timeouts.
3. **Isolated Container Runtime (Docker):** Compiles and runs each submission inside an ephemeral container boundary, capturing `stdout` and `stderr` cleanly.

```ts
interface ExecutionRequest {
  language: "python" | "javascript" | "go" | "php" | "rust" | "cpp" | "swift";
  source: string;
}

export function buildContainerArgs(req: ExecutionRequest): string[] {
  return [
    "run",
    "--rm",
    "--network=none",
    "--memory=256m",
    "--cpus=0.5",
    `compiler-runtime-${req.language}`,
  ];
}
```

## Handling Compiled vs. Interpreted Runtimes

Supporting both interpreted languages (Python, JavaScript, PHP) and compiled languages (Go, Rust, C++, Swift) requires a uniform execution contract:

- **Interpreted runtimes** stream the entry file directly to the interpreter binary inside the container.
- **Compiled runtimes** run a two-step compile-and-execute command inside the same isolated container so compilation diagnostics surface clearly if the build fails.

```bash
# Example container entrypoint pattern for compiled languages
rustc main.rs -o /tmp/program && /tmp/program
```

## Designing Predictable Feedback

From a developer-experience standpoint, execution speed only feels fast when feedback is unambiguous. Returning structured status alongside raw terminal output lets the frontend distinguish syntax/compile failures from runtime output cleanly.

> Separating orchestration (Node.js) from sandboxing (Docker) keeps the API server stateless while ensuring every supported language runs in a predictable, isolated environment.
