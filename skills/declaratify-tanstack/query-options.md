# Query options

Use this file when server read contracts are inline, duplicated, or hard to
invalidate.

## Factory shape

Prefer one `<domain>QO` object per domain:

```ts
export const resourceQO = {
  all: () => ['resource'] as const,
  list: (params: ResourceListParams) =>
    queryOptions({
      queryKey: [...resourceQO.all(), 'list', params] as const,
      queryFn: ({ signal }) => api.resources.list(params, { signal }),
      staleTime: 60_000,
    }),
};
```

## Key rules

- Keys are hierarchical, `as const`, and include every data dependency.
- Use factory roots/intermediate keys for invalidation.
- Include `signal` where the API supports cancellation.
- Infinite queries name `initialPageParam` and `getNextPageParam`.
- `staleTime` and `gcTime` reflect data volatility; `Infinity` needs a reason.

## Overrides

Factories should expose the stable contract. Prefer call-site spreading for rare
overrides instead of an arbitrary `options` parameter that hides dependencies.
