# Navigation checklist

- Origin, destination, trigger, and push/replace behavior are named.
- The route is safe for direct entry, reload, bookmark, and sharing where
  expected.
- Path identity, search state, hash, and ephemeral history state are separated.
- Malformed input, defaults, unknown keys, and canonicalization are explicit.
- Runtime parsing routes to `declaratify-schema`.
- Authorization and workflow decisions are not implemented inside router
  callbacks.
- Loaders call owned data/use-case interfaces instead of defining transport,
  cache, and domain policy inline.
- User-visible destinations use links unless a preceding decision requires
  programmatic navigation.
- Pending, error, not-found, redirect, revalidation, scroll, and focus behavior
  are assigned.
- Adapter-specific SSR/CSR, prefetch, and history semantics are verified.
- Direct entry, back/forward, malformed URL, and redirect-loop cases are tested.
