---
title: Enforcing Role Boundaries with PostgreSQL Row Level Security
slug: postgres-row-level-security-rbac
date: 2026-01-28
category: Backend & Security
tags:
  - PostgreSQL
  - Supabase
  - RLS
  - Gemini API
summary: How Visitor Management System enforces resident, guard, and admin boundaries directly at the database layer alongside an immutable audit trail.
featured: false
coverPattern: lattice
projectRef: Visitor Management System
---

## Beyond Frontend Route Guards

In multi-role community platforms—where **residents** pre-authorise guests, **guards** manage gate check-in and check-out, and **admins** oversee operations—UI-level permission checks are never enough. If an API endpoint or client query is misconfigured, application-layer checks can be bypassed.

When building **Visitor Management System** on Supabase and PostgreSQL, enforcing role boundaries directly through **Row Level Security (RLS)** ensured that every query is filtered by the authenticated user's verified role at the database engine itself.

## Modeling Resident, Guard, and Admin Scopes

Each user profile maps to a strict role (`resident`, `guard`, `admin`), and policies are written explicitly per operation (`SELECT`, `INSERT`, `UPDATE`):

- **Residents** can create pre-authorisations and view or approve visitors linked strictly to their own unit.
- **Guards** can inspect active expected arrivals and transition check-in/check-out states at the gate.
- **Admins** hold read oversight across operational logs and immutable audit records.

```sql
create policy "Residents view own unit visitors"
on public.visitors
for select
using (
  auth.uid() = resident_id
  or exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('guard', 'admin')
  )
);
```

## Immutable Audit Trails

Every approval, denial, or gate transition writes an append-only audit entry recording the actor, action type, target visitor, and timestamp. Because audit rows have no `UPDATE` or `DELETE` policies granted to application roles, operational history remains tamper-resistant for administrators.

## Validating AI Copilot Commands

Integrating natural-language commands via the Gemini API introduces an important constraint: an LLM should never execute arbitrary database mutations directly.

```ts
type CopilotIntent =
  | { action: "APPROVE_VISITOR"; visitorId: string }
  | { action: "DENY_VISITOR"; visitorId: string }
  | { action: "LIST_PENDING" };

export function validateCopilotCommand(intent: CopilotIntent, role: string): boolean {
  if (intent.action !== "LIST_PENDING" && role !== "resident" && role !== "admin") {
    return false;
  }
  return true;
}
```

By parsing natural language into typed, schema-validated intents before hitting RLS-protected endpoints, the AI Copilot stays ergonomic without weakening security guarantees.
