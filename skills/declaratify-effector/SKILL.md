---
name: declaratify-effector
description: >
  Use when reviewing or refactoring Effector reactive state management and app
  model code: model factories, stores/events/effects, Gates, sample/attach/combine
  graphs, .wire layers, contexts, and external-system orchestration. Trigger on
  Effector, reactive app model, business logic in hooks, model factories, Gates,
  sample graphs, .wire.model, or integration workflows.
---

# declaratify-effector

## Purpose

`declaratify-effector` makes reactive app state and integration workflows
self-describing. In this architecture Effector owns most non-UI orchestration:
when things happen, how domain/app state combines, how external systems connect,
and how lifecycle is represented.

## Boundary

This skill owns Effector units, factories, Gates, `.wire` layers, scopes, and
integration orchestration. It does not own React rendering, TanStack route/cache
contracts, or generic TS/JS mechanics.

- React binding and UI shape route to [declaratify-react](../declaratify-react/SKILL.md).
- Query/route/cache/options contracts route to [declaratify-tanstack](../declaratify-tanstack/SKILL.md).
- Names, mutation, control flow, types, comments, and cost route to
  [declaratify-ts](../declaratify-ts/SKILL.md).

## Core rule

Model decisions in Effector; let React bind and render.

- Use Effector for business workflow, app-model state, and most external-system
  orchestration.
- Use React hooks only as adapters: open Gates, read stores, dispatch events,
  provide model/service contexts, and render UI.
- Use TanStack for cache/route primitives; use Effector for app timing,
  cross-domain reactions, polling/event semantics, and integration lifecycle.
- Prefer declarative graphs over imperative unit calls except at unavoidable
  external callback boundaries.

## Workflow

1. **Name the app-model intent.** State what workflow, domain reaction, or
   integration lifecycle the graph should express.
2. **Classify the seam.** Decide whether the finding belongs to a model factory,
   Gate, `.wire` layer, external adapter, TanStack cache primitive, React adapter,
   or TS helper.
3. **Choose the smallest owner.** Keep leaf domain state in a model; put
   cross-model edges in `.wire`; keep pure transforms outside Effector units.
4. **Prefer sample-first routing.** Express cause, source, filter, transform, and
   target declaratively before adding imperative callbacks.
5. **Check lifecycle.** Gate open/close, subscription teardown, scope, SSR,
   QueryClient observer lifetime, and external callback boundaries must be
   explicit.
6. **Report using the output shape.** Include the owner, graph decision, and any
   lifecycle/cost note.

## Output shape

Report exactly:

1. **App-model intent** — the workflow or integration sentence the Effector graph
   should express.
2. **Findings by facet** — each finding and routed file.
3. **Ownership decision** — model / wire / Gate / external adapter / React adapter
   / TanStack primitive / TS helper.
4. **Lifecycle note** — only where scope, teardown, polling, cache observer,
   callback bridge, or SSR semantics affect the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| Model factory contract | [model-factory-contract.md](model-factory-contract.md) | `create*Model`, `$$model`, public stores/events/effects, dependency injection |
| Sample-first graph | [sample-first-graph.md](sample-first-graph.md) | imperative unit calls, complex `sample`, `attach`, `combine`, `splitMap`, derived routing |
| Wire layers | [wire-layers.md](wire-layers.md) | cross-model orchestration, `.wire.model.ts`, assembly-level model composition |
| External integrations | [external-integrations.md](external-integrations.md) | native/browser bridges, storage, analytics, timers, SSE/polling, SDK lifecycle |
| React adapter boundary | [react-adapter-boundary.md](react-adapter-boundary.md) | `useGate`, `useUnit`, contexts, custom hooks, logic hidden in React |
| TanStack interlock | [tanstack-interlock.md](tanstack-interlock.md) | QueryClient, `@effector-tanstack-query`, observer lifecycle, cache vs event semantics |
| Testing and scope | [testing-scope.md](testing-scope.md) | `fork`, `allSettled`, handlers, scopeBind, model tests without React |
| Ship review | [checklist.md](checklist.md) | before reporting or shipping an Effector refactor |
| Sources | [sources.md](sources.md) | local evidence and provenance |
