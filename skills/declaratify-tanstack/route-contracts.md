# Route contracts

Use this file after `declaratify-navigation` has defined the route and URL
contract and TanStack Router is the selected adapter.

## Route edge

Let `declaratify-schema` define path/search parsing and input/output types, then
wire that contract at the TanStack route edge with `validateSearch`, params, and
typed route context. Implement navigation-owned invalid and canonical outcomes
explicitly with `redirect`, `notFound`, or a typed fallback.

## Loader split

- `beforeLoad` adapts navigation guard results, canonical redirects, route
  context setup, and work descendants need before loader/render. The permission
  or canonicalization policy remains behind its owning interface.
- `loader` coordinates cache population and loader data through owned query or
  use-case interfaces.
- `head` may read already-cached data; it should not secretly trigger workflow.

## Route context

Route context should contain stable infrastructure or data needed by
descendants: `queryClient`, i18n/market context, flags, and already-validated
route data. App workflow belongs to Effector when it crosses cache, SDKs,
stores, navigation, or external integrations; navigation semantics remain with
`declaratify-navigation`.
