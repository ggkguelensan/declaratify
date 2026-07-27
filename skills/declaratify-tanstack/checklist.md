# TanStack checklist

Use this as the final gate before shipping a declaratify-tanstack review or
refactor.

## Final gate

- Generic URL/navigation ownership is routed to `declaratify-navigation`.
- Path/search parsing is routed to `declaratify-schema` and wired at the
  TanStack route edge.
- Navigation-owned canonical redirects and not-found cases are implemented
  explicitly.
- Loader/preload behavior uses QO factories through `ensureQueryData`,
  `fetchQuery`, or `prefetchQuery` for a named reason.
- Query keys are hierarchical, `as const`, include every data dependency, and use
  factory roots/intermediate keys for invalidation.
- QO/MO factories are colocated with the domain owner and reusable from routes,
  models, and components.
- Infinite queries name page params and pagination boundaries.
- `staleTime`/`gcTime` match volatility; `Infinity` is justified.
- QueryClient scope and SSR hydration/dehydration are intentional.
- Mutations use one variables object and factory-derived invalidation.
- Effector owns app workflow, external integrations, Gate observer lifecycle, and
  event semantics when behavior crosses cache/store/SDK boundaries.
- React components/hooks are adapters only and do not duplicate cache truth.
- Router-independent URL meaning, redirects, history, and navigation lifecycle
  are not re-owned by TanStack-specific guidance.
- TS mechanics are routed to `declaratify-ts`.
- The report names the facet, ownership decision, and cache lifecycle note for
  each material finding.
