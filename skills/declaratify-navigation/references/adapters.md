# Router adapters

Reuse the existing router unless a material contract or lifecycle requirement
is unmet.

| Adapter | Prefer when | Verify |
| --- | --- | --- |
| TanStack Router | Typed route tree, typed path/search navigation, search schemas, route dependencies, and explicit client routing are central | Search input/output inference, `beforeLoad` versus `loader`, prefetch and cache interlock |
| React Router | Declarative, Data, or Framework mode matches the desired level of routing/data ownership | Mode-specific loader/action behavior, redirects, revalidation, SSR/SPA execution |
| Next.js App Router | File-system routing, React Server Components, layouts, server/client segment boundaries, and Next deployment semantics are desired | Server versus client navigation, prefetch, redirects, cache and rendering boundaries |
| Platform links/history | The application needs a small navigation surface without a full router | Matching, direct entry, history, scroll, accessibility, and server fallback behavior |

## TanStack Router

Keep search parameters typed and validated. Distinguish navigation input from
the parsed output used by route code. Use `beforeLoad` for route-context or
guard adaptation and `loader` for destination data dependencies; do not hide
domain policy or query-key construction in either.

## React Router

Identify the mode before proposing an API. Declarative mode provides basic
matching and navigation; Data and Framework modes add loaders, actions, pending
states, revalidation, and server-aware behavior. Prefer redirects from
loader/action decisions over component-level navigation when the decision
belongs to that lifecycle.

## Next.js App Router

Preserve server/client component and segment boundaries. Prefer links for
user-visible destinations. Treat route cache, prefetch, streaming, redirects,
and request-time APIs as framework lifecycle decisions, not generic SPA
assumptions.
