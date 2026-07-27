# Route contracts

Use this file when a TanStack Router route owns URL, search, loader, or route
context behavior.

## Route edge

Validate path/search at the route edge with `validateSearch`, params, and typed
route context. Invalid or canonical cases should be explicit: `redirect`,
`notFound`, or a typed fallback.

## Loader split

- `beforeLoad` owns guards, canonical redirects, route context setup, and work
  that descendants need before loader/render.
- `loader` owns cache population and loader data.
- `head` may read already-cached data; it should not secretly trigger workflow.

## Route context

Route context should contain stable infrastructure or data needed by descendants:
`queryClient`, i18n/market context, flags, already-validated route data. App
workflow belongs to Effector when it crosses cache, SDKs, stores, navigation, or
external integrations.
