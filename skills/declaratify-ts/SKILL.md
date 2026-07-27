---
name: declaratify-ts
description: >
  Use when reviewing or refactoring TypeScript/JavaScript so code reads as
  self-describing intent: clear names, simple data flow, local side effects,
  explicit outcomes, type boundaries, useful comments, and cost-aware language
  rewrites. Trigger on declaratify-ts, TypeScript declarativity, TS readability,
  idiomatic TypeScript, avoidable mutation/control flow, or confusing TS/JS
  mechanics.
---

# declaratify-ts

## Purpose

Make TS/JS read as intent, not mechanics. Never trade readability for worse
cost, branches, allocations, or runtime compatibility.

## Core rule

Make intent explicit; keep mechanics local. State the domain intent before
rewriting, route each finding to the owning facet, and rewrite only when the
facet gate says the candidate is no worse.

## Workflow

1. **Name the intent** — the domain sentence the code should express.
2. **Inventory findings** — names, mutation, control flow, failure, types, comments.
3. **Check target/runtime only for runtime APIs** (pure renames, type-only changes, comment removal skip this).
4. **Route each finding to its owning facet** — that file owns the replace/keep rule.
5. **Apply the facet gate** — cost + compatibility before accepting a rewrite.
6. **Rewrite accepted candidates; isolate mechanics that must stay.**
7. **Strip WHAT-comments; keep why/invariant/legal.**
8. **Report using the output shape.**

## Output shape

1. **Intent** — the domain sentence the code should express.
2. **Findings by facet** — each finding and its routed file.
3. **Decision** — rewrite / isolate / keep, with the facet-owned reason.
4. **Cost note** — only where cost affects the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| Names — values, functions, types | [naming.md](naming.md) | A name hides intent, or a type is `I`-prefixed |
| Mutation | [immutability.md](immutability.md) | `let` / reassignment / writes / array-Map-Set mutators |
| Control flow | [control-flow.md](control-flow.md) | `continue` / `break` / labels / throw-for-control |
| Errors as data | [errors-as-data.md](errors-as-data.md) | A throw or `try` used for control, or plumbing an outcome |
| Idiomatic types | [types.md](types.md) | Avoidable `as`, or an annotation the compiler could infer |
| Cost gate | [cost-model.md](cost-model.md) | Before accepting any rewrite |
| Ship review | [checklist.md](checklist.md) | Before reporting |
| Attribution | [sources.md](sources.md) | Provenance of the doctrine |
