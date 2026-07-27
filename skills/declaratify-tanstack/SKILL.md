---
name: declaratify-tanstack
description: >
  Review or refactor TanStack Router/Query as concrete navigation and
  server-state adapters: router context, loaders/preloads, typed path/search
  integration, QueryClient setup, SSR hydration, queryOptions,
  infiniteQueryOptions, mutationOptions, query keys, cache lifecycle, and
  invalidation. Use after generic URL/navigation ownership has been routed to
  declaratify-navigation, or whenever TanStack-specific mechanics are the
  finding.
---

# declaratify-tanstack

## Purpose

`declaratify-tanstack` makes TanStack adapter and server-cache contracts
explicit. Router-independent navigation intent and URL meaning belong to
`declaratify-navigation`; this skill owns how the selected TanStack adapter
implements typed path/search integration, route context, loader/preload
behavior, QueryClient infrastructure, options factories, cache lifetime,
hydration, and invalidation primitives.

## Boundary

This skill owns TanStack-specific Router/Query mechanics. It does not own the
generic navigation contract, runtime schema contract, React UI, Effector
app-model orchestration, or generic TS mechanics.

- Route identity, URL state meaning, links, redirects, guards, history, and
  router selection route to
  [declaratify-navigation](../declaratify-navigation/SKILL.md).
- Runtime parsing and input/output types for path/search values route to
  [declaratify-schema](../declaratify-schema/SKILL.md).
- React binding and presentation route to [declaratify-react](../declaratify-react/SKILL.md).
- Reactive app workflow and most external integrations route to
  [declaratify-effector](../declaratify-effector/SKILL.md).
- Names, types, mutation, comments, and cost route to
  [declaratify-ts](../declaratify-ts/SKILL.md).

## Core rule

Make TanStack adapter and server-cache contracts explicit; let navigation own
router-independent URL semantics, Effector orchestrate app workflows and
integrations, and React remain adapter-only.

- Prefer reusable `<domain>QO` and `<domain>MO` factories over inline query or
  mutation objects when the contract is shared by routes, models, or components.
- Keep route loaders focused on adapting the owned navigation contract and
  coordinating cache population.
- Keep Effector responsible for app timing, cross-domain reactions, polling/event
  semantics, and external-system orchestration.
- Keep React as a consumer of route/search/query/model outputs and user intent.

## Workflow

1. **Name the adapter/cache contract.** Identify the already-owned navigation
   contract, params/search adapter, route context, loader data, query key, cache
   lifetime, invalidation, and hydration behavior.
2. **Classify ownership.** Route generic navigation to
   `declaratify-navigation`, parsing to `declaratify-schema`, TanStack mechanics
   and cache primitives here, app workflow to Effector, UI work to React, and
   language mechanics to `declaratify-ts`.
3. **Extract factories.** Prefer query/mutation/infinite options factories with
   stable hierarchical keys and one variables object.
4. **Check cache lifecycle.** QueryClient scope, SSR hydration, preload/ensure/fetch
   choice, stale/gc policy, observer lifecycle, and invalidation precision must be
   explicit.
5. **Resolve bridge seams.** If TanStack meets Effector, decide which layer owns
   cache primitives and which owns event timing/orchestration.
6. **Report using the output shape.** Include contract, owner, decision, and cache
   lifecycle note.

## Output shape

Report exactly:

1. **Adapter/cache intent** — the TanStack implementation, loader, query,
   mutation, or cache contract.
2. **Findings by facet** — each finding and routed file.
3. **Ownership decision** — route / query options / mutation options / cache
   lifecycle / Effector bridge / React adapter / TS helper.
4. **Cache lifecycle note** — only where staleness, gc, hydration, invalidation,
   observer lifetime, preload, or QueryClient scope affects the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| TanStack route adapter | [route-contracts.md](route-contracts.md) | implementing an owned navigation contract with `createFileRoute`, `beforeLoad`, `loader`, route context, redirects/notFound |
| Query options | [query-options.md](query-options.md) | `queryOptions`, `infiniteQueryOptions`, query keys, `signal`, stale/gc, pagination |
| Mutation options | [mutation-options.md](mutation-options.md) | `mutationOptions`, mutation variables, mutation keys, invalidation after mutation |
| Cache lifecycle | [cache-lifecycle.md](cache-lifecycle.md) | QueryClient, SSR/hydration, ensure/fetch/prefetch, invalidation, defaults |
| Effector bridge | [effector-bridge.md](effector-bridge.md) | QueryClient in models, `@effector-tanstack-query`, Gates, cache observer lifecycle |
| React adapters | [react-adapters.md](react-adapters.md) | `useQuery`, `useMutation`, route hooks, custom hooks as adapters |
| TanStack search adapter | [search-params.md](search-params.md) | typed search integration, `loaderDeps`, canonicalization mechanics, key inclusion |
| Ship review | [checklist.md](checklist.md) | before reporting or shipping a TanStack refactor |
| Sources | [sources.md](sources.md) | local evidence and provenance |
