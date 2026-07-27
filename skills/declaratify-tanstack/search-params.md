# Search params

Use this file when URL state, route search, or query keys drift.

## URL state

`declaratify-navigation` owns what search state means in the public URL, and
`declaratify-schema` owns its runtime input/output parser. This facet implements
those decisions with TanStack Router. Components should consume typed search,
not parse URL strings.

## loaderDeps and keys

Every search value that changes loader/query data belongs in `loaderDeps` and in
the query key. Values that are purely visual may stay in UI state if they do not
change route data or cache identity.

## Canonical redirects

Canonical URL decisions belong to the navigation contract. Implement them with
TanStack route guards/helpers and preserve or drop search values intentionally.

## Effector seam

If URL search starts an app workflow, navigation owns URL meaning,
`declaratify-schema` owns parsing, TanStack adapts the typed route input, and
Effector owns the workflow triggered by it.
