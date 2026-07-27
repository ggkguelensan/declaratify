# Effector bridge

Use this file when TanStack cache primitives meet Effector app workflow.

## Split rule

TanStack owns cache contracts: query keys, options, client scope, hydration,
stale/gc, invalidation primitives. Effector owns app timing, external-system
orchestration, cross-domain reactions, Gate lifecycle, and event semantics.

## Bridge patterns

- Put QueryClient into Effector only at an infrastructure seam.
- Use `@effector-tanstack-query` when a model needs query/mutation observer
  lifecycle.
- Use Gate open/close to mount/unmount observers when component/route lifecycle is
  the owner.
- Use plain Effector effects when cache dedupe would hide events the workflow must
  observe.

## Anti-patterns

Do not mirror query data into stores by default. Do not make React coordinate a
checkout/payment/search workflow just because query hooks are available there.
