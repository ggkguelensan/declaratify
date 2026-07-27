# TanStack interlock

Use this file when Effector meets TanStack Router or Query.

## Split ownership

TanStack owns route/search contracts, QueryClient infrastructure, query keys,
query/mutation options, cache lifetime, hydration, and invalidation primitives.
Effector owns app-model timing, cross-domain reactions, external integrations,
Gate-driven observer lifecycle, and event semantics.

## Bridge choices

Use `@effector-tanstack-query` or QueryClient injection when reactive graph code
must observe or trigger cache behavior. Use plain TanStack query/mutation options
when a component or route is only reading server cache.

## Event semantics beat cache semantics

If polling or a workflow needs every result as an event, Effector effects may be
better than a query observer whose cache dedupes or structurally shares data.
Name that reason in the lifecycle note.

## Avoid mirrors

Do not mirror query data into stores by default. Mirror only when the reactive
app graph needs derived events, cross-store coordination, or non-cache lifecycle.
