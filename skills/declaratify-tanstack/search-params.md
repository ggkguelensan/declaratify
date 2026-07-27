# Search params

Use this file when URL state, route search, or query keys drift.

## URL state

Search params are route-owned state. Parse and normalize them at the route edge
with schemas or typed validators. Components should consume typed search, not
parse URL strings.

## loaderDeps and keys

Every search value that changes loader/query data belongs in `loaderDeps` and in
the query key. Values that are purely visual may stay in UI state if they do not
change route data or cache identity.

## Canonical redirects

Canonical URL decisions belong to route guards/helpers. Preserve or drop search
params intentionally; never by accident.

## Effector seam

If URL search starts an app workflow, TanStack owns parsing and canonicalization;
Effector owns the workflow triggered by the typed route input.
