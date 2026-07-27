---
name: declaratify-navigation
description: >
  Design and review navigation responsibility independently of the router.
  Use for route trees, path and search parameters, URL state, links,
  programmatic navigation, redirects, guards, loaders, pending and error
  states, prefetching, history and scroll behavior, SSR/CSR route lifecycles,
  router migrations, or choosing between TanStack Router, React Router,
  Next.js App Router, and platform navigation APIs.
---

# Declaratify Navigation

## Purpose

Make navigation express destinations and URL contracts instead of framework
calls scattered across UI, loaders, and business workflows. Choose the router
adapter only after route identity, public URL state, lifecycle, and ownership
seams are explicit.

## Core rule

Own navigation intent and the public URL contract; route every non-navigation
decision to its actual owner.

- Treat the URL as a public, serializable interface: bookmarkable, shareable,
  reload-safe, and compatible with browser history.
- Name destinations and transitions in domain or product language before
  choosing `Link`, `navigate`, `redirect`, or router-specific APIs.
- Prefer declarative links for user-visible destinations. Use programmatic
  navigation for decisions that occur after an action or external event.
- Let schemas parse path and search input; navigation owns what those values
  mean for route identity and transitions.
- Let business logic decide permission and workflow outcomes; navigation adapts
  those outcomes into destinations or redirects.
- Let entity/cache and transport owners load data. A route loader coordinates
  navigation lifecycle; it must not become the application's business layer.

## Workflow

1. **Name the navigation intent.** State the origin, destination, trigger, and
   expected history behavior.
2. **Declare the URL contract.** Separate path identity, search state, hash
   location, and ephemeral history state. Use
   [references/url-contracts.md](references/url-contracts.md).
3. **Assign seams.** Route parsing to schema, permissions to business logic,
   data/cache to their owners, and rendering to UI. Use
   [references/ownership.md](references/ownership.md).
4. **Model the lifecycle.** Define matching, parsing, guard result, loading,
   pending/error UI, redirect, commit, scroll, and revalidation behavior. Read
   [references/lifecycle.md](references/lifecycle.md).
5. **Select the adapter.** Reuse the project's router when it satisfies the
   contract; otherwise compare adapters with
   [references/adapters.md](references/adapters.md).
6. **Choose link or command.** Prefer links for discoverable destinations and
   programmatic navigation only when a preceding decision requires it.
7. **Verify browser semantics.** Test direct entry, reload, back/forward,
   replace versus push, malformed URL input, SSR/hydration where applicable,
   and scroll/focus behavior.
8. **Run the final gate.** Use [references/checklist.md](references/checklist.md).

## Responsibility routing

| Finding | Owner |
| --- | --- |
| Route identity, URL state meaning, transition, redirect, history, navigation lifecycle | `declaratify-navigation` |
| Runtime parsing and input/output type of path/search values | `declaratify-schema` |
| Authorization, eligibility, workflow, and domain transition decisions | business-logic owner |
| Server-state identity, query keys, cache lifecycle, and invalidation | entity/cache owner |
| HTTP execution, serialization, retries, and transport errors | transport owner |
| Link/button rendering, focus, pending UI, and interaction affordance | UI owner |
| Router-specific mechanics after an adapter is selected | router adapter guidance |

## Adapter policy

- Treat TanStack Router, React Router, Next.js App Router, and the platform
  History API as adapters, not architectural owners.
- Do not migrate routers for syntax preference alone. Require a contract,
  lifecycle, deployment, type-safety, or maintainability reason.
- Preserve framework execution semantics. Loader placement, SSR/CSR boundaries,
  prefetching, redirects, revalidation, and navigation promises differ between
  adapters.
- Keep route modules thin enough that domain and data behavior remain testable
  without booting the router.

## Output shape

Report exactly:

1. **Navigation intent** — origin, destination, trigger, and history behavior.
2. **URL contract** — path, search, hash, state, defaults, and canonical form.
3. **Ownership table** — navigation-owned behavior and routed-out decisions.
4. **Lifecycle** — guard, load, pending/error, redirect, commit, and revalidate.
5. **Adapter decision** — selected router/tool and rejected alternatives.
6. **Browser/runtime note** — direct entry, back/forward, SSR/hydration,
   prefetch, scroll, or focus behavior where relevant.

## References

- [URL contracts](references/url-contracts.md)
- [Ownership seams](references/ownership.md)
- [Navigation lifecycle](references/lifecycle.md)
- [Router adapters](references/adapters.md)
- [Final checklist](references/checklist.md)
- [Primary sources](references/sources.md)
