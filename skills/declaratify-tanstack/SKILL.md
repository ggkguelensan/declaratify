---
name: declaratify-tanstack
description: >
  Use when reviewing or refactoring TanStack Router/Query layers: route contracts,
  URL/search params, router context, loaders/preloads, QueryClient setup, SSR
  hydration, queryOptions/infiniteQueryOptions factories, mutationOptions
  factories, query keys, cache lifecycle, and invalidation. Trigger on TanStack,
  Router, Query, query options, mutation options, query keys, loaders, route
  context, or cache invalidation.
---

# declaratify-tanstack

## Purpose

`declaratify-tanstack` makes route and server-cache contracts explicit. TanStack
owns URL/search contracts, route context, loader/preload behavior, QueryClient
infrastructure, query/mutation options factories, cache lifetime, hydration, and
invalidation primitives.

## Boundary

This skill owns TanStack Router/Query contracts. It does not own React UI,
Effector app-model orchestration, or generic TS mechanics.

- React binding and presentation route to [declaratify-react](../declaratify-react/SKILL.md).
- Reactive app workflow and most external integrations route to
  [declaratify-effector](../declaratify-effector/SKILL.md).
- Names, types, mutation, comments, and cost route to
  [declaratify-ts](../declaratify-ts/SKILL.md).

## Core rule

Make route and server-cache contracts explicit; let Effector orchestrate app
workflows and integrations; keep React adapter-only.

- Prefer reusable `<domain>QO` and `<domain>MO` factories over inline query or
  mutation objects when the contract is shared by routes, models, or components.
- Keep route loaders focused on URL/search contract and cache population.
- Keep Effector responsible for app timing, cross-domain reactions, polling/event
  semantics, and external-system orchestration.
- Keep React as a consumer of route/search/query/model outputs and user intent.

## Workflow

1. **Name the route/cache contract.** Identify params, search, route context,
   loader data, query key, cache lifetime, invalidation, and hydration behavior.
2. **Classify ownership.** Route URL/cache primitives to TanStack, app workflow to
   Effector, UI adapter work to React, and TS mechanics to `declaratify-ts`.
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

1. **Route/cache intent** — the URL, loader, query, mutation, or cache contract.
2. **Findings by facet** — each finding and routed file.
3. **Ownership decision** — route / query options / mutation options / cache
   lifecycle / Effector bridge / React adapter / TS helper.
4. **Cache lifecycle note** — only where staleness, gc, hydration, invalidation,
   observer lifetime, preload, or QueryClient scope affects the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| Route contracts | [route-contracts.md](route-contracts.md) | `createFileRoute`, `validateSearch`, `beforeLoad`, `loader`, route context, redirects/notFound |
| Query options | [query-options.md](query-options.md) | `queryOptions`, `infiniteQueryOptions`, query keys, `signal`, stale/gc, pagination |
| Mutation options | [mutation-options.md](mutation-options.md) | `mutationOptions`, mutation variables, mutation keys, invalidation after mutation |
| Cache lifecycle | [cache-lifecycle.md](cache-lifecycle.md) | QueryClient, SSR/hydration, ensure/fetch/prefetch, invalidation, defaults |
| Effector bridge | [effector-bridge.md](effector-bridge.md) | QueryClient in models, `@effector-tanstack-query`, Gates, cache observer lifecycle |
| React adapters | [react-adapters.md](react-adapters.md) | `useQuery`, `useMutation`, route hooks, custom hooks as adapters |
| Search params | [search-params.md](search-params.md) | URL state, schemas, `loaderDeps`, canonical redirects, key inclusion |
| Ship review | [checklist.md](checklist.md) | before reporting or shipping a TanStack refactor |
| Sources | [sources.md](sources.md) | local evidence and provenance |
