# Mutation options

Use this file when writes are inline, duplicated, or mutate cache imprecisely.

## Factory shape

Use `<domain>MO` factories returning `mutationOptions`:

```ts
export const orderMO = {
  refund: () =>
    mutationOptions({
      mutationKey: ['order', 'refund'] as const,
      mutationFn: (variables: RefundOrderVariables) => api.orders.refund(variables),
    }),
};
```

## Variables

Prefer one typed variables object. It survives signature growth better than
positional arguments and keeps mutation calls self-describing.

## Invalidation

Invalidate with query key factories, not raw arrays. A mutation should name which
read contracts become stale and why. Workflow after mutation belongs to Effector
when it spans navigation, toasts, SDKs, stores, or multi-step app state.
