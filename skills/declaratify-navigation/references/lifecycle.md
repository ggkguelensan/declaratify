# Navigation lifecycle

Model the lifecycle before selecting router callbacks:

```text
intent
  -> match destination
  -> parse path/search
  -> ask guard/business decisions
  -> resolve required data
  -> pending or redirect/error
  -> commit history entry
  -> render
  -> restore scroll/focus
```

## Required decisions

- Does malformed URL input fail, fall back, or canonicalize?
- Does denial stay on the current route, replace it, or push a new entry?
- Which data blocks navigation and which may load after rendering?
- Who owns pending, not-found, and error presentation?
- What revalidates when path/search dependencies change?
- What happens on direct server entry versus client transition?
- Which state survives reload, back/forward, and sharing?

## Links versus programmatic navigation

Prefer a link when the user can understand and choose a destination. Links
preserve browser affordances such as opening in another tab, copying the URL,
and accessibility semantics.

Use programmatic navigation when a destination is the result of:

- a completed command or form submission;
- a guard or redirect decision;
- an external event;
- a workflow transition with no meaningful destination link beforehand.

Do not use an Effect to watch state and navigate when the initiating event can
make the transition explicitly.

## Redirects

Specify whether a redirect replaces or pushes history. Authentication
canonicalization commonly replaces; a user-selected destination commonly
pushes. Test loops and preserve intended search/hash values explicitly.
