# Cache lifecycle

Use this file when cache behavior is implicit or scattered.

## QueryClient scope

Create QueryClient at the correct runtime scope: per app, per request, or per
router instance. SSR hydration/dehydration and Effector bridges must share the
same client intentionally.

## Loading choices

- `ensureQueryData` when cache data should exist and fresh-enough data may be
  reused; decide separately whether stale cached data should revalidate.
- `fetchQuery` when the route should fetch if data is missing or stale under the
  query's `staleTime`; it may still return fresh cached data.
- Force a network refresh only by making the data stale first, invalidating or
  refetching the query, or using an explicit `staleTime` override for that
  loader contract.
- `prefetchQuery` when warming cache for likely navigation.

## Invalidation precision

Use factory keys. Invalidate broad roots only when every child contract is stale.
Prefer intermediate keys for list/detail families.

## Lifecycle note

Report stale/gc policy, hydration behavior, observer mount/unmount, invalidation,
and preload intent only when they affect correctness or user-visible behavior.
