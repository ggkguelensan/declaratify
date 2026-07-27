---
name: declaratify
description: >
  Use as the root orchestrator for the declaratify skill family. Route a review
  or refactor across TypeScript/JavaScript mechanics, React UI seams, Effector
  reactive app-model orchestration, and TanStack route/cache/options contracts.
  Trigger on declaratify, self-describing code, declarative readability,
  confusing logic, cross-layer refactors, or deciding which declaratify-* skill
  should own a finding.
---

# declaratify

## Purpose

`declaratify` is the root workflow for self-describing code reviews. It does not
own every rule itself. It names the intent, identifies the architectural layer,
and routes each finding to the `declaratify-*` skill that owns that layer.

## Core rule

Name the intent first; route to the owning layer before rewriting.

- Do not solve a React, Effector, TanStack, or TypeScript finding in the wrong
  layer just because the code is nearby.
- Prefer one owning skill per material finding; use sibling skills only for the
  boundary they own.
- Keep the final report unified even when multiple `declaratify-*` skills are
  consulted.

## Workflow

1. **Name the user/domain intent.** Write what the code should express before
   choosing a rewrite.
2. **Classify the layer.** Decide whether each finding is TS/JS mechanics, React
   UI, Effector app model/integration orchestration, TanStack route/cache/options,
   or a cross-layer seam.
3. **Call the owning skill.** Read the routed `declaratify-*` skill and use its
   facet gates.
4. **Resolve seams explicitly.** If a finding crosses layers, assign the decision
   owner and adapter owner separately.
5. **Apply only accepted rewrites.** Keep cost, compatibility, render semantics,
   cache semantics, and reactive graph semantics visible.
6. **Report one decision table.** Include intent, routed skill/facet, decision,
   and cost or runtime note where relevant.

## Skill routing

| Finding | Owning skill | Owns |
| --- | --- | --- |
| TS/JS names, mutation, control flow, errors as data, types, comments, cost-aware language rewrites | [declaratify-ts](../declaratify-ts/SKILL.md) | Language mechanics and runtime compatibility |
| React components, hooks, Effects, JSX shape, props, UI state | [declaratify-react](../declaratify-react/SKILL.md) | Thin UI layer and adapter boundaries |
| Effector stores/events/effects, model factories, Gates, `.wire` layers, external-system orchestration | [declaratify-effector](../declaratify-effector/SKILL.md) | Reactive app model and integration workflows |
| TanStack Router/Query, URL/search contracts, QueryClient, query/mutation options factories, cache lifecycle | [declaratify-tanstack](../declaratify-tanstack/SKILL.md) | Route and server-cache contracts |
| Form aggregate: React-Hook-Form state, zod/v4-mini schema, standard-schema resolver, code-token error model, decoupled submit gates, form-kit factory | [declaratify-form](../declaratify-form/SKILL.md) | Form-aggregate validation, error tokens, and submit contracts |

## Cross-layer seam rules

- React renders and adapts; it does not own non-UI business logic.
- Effector owns most external-system orchestration in this architecture: native
  bridges, browser events, timers, SSE/polling, analytics, QueryClient-driven app
  effects, and lifecycle coordination.
- TanStack owns route contracts and server-cache primitives; Effector may own when
  those primitives are triggered, observed, or combined with app state.
- Forms own the aggregate: React Hook Form holds form state, one zod schema is the
  validation truth, and field errors are code-tokens matched to Lingui; the form
  never moves its state machine to Effector, and it hands field render to React,
  server mutations to TanStack, and language mechanics to TypeScript.
- TypeScript mechanics belong to `declaratify-ts` after the architectural owner is
  known.

## Output shape

Report exactly:

1. **Intent** — the domain/UI/app/cache sentence the code should express.
2. **Routing table** — finding, owning skill, facet/file, and why that layer owns
   it.
3. **Decision** — rewrite / move / keep / split seam, with the owner-specific
   reason.
4. **Cost/runtime note** — only where language cost, render semantics, reactive
   graph semantics, or cache lifecycle affects the decision.
