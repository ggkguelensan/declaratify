# Ownership seams

## Navigation owns

- route tree and route identity;
- public path/search/hash meaning;
- link destinations and transition semantics;
- push versus replace;
- redirect and not-found destinations;
- navigation pending/error boundaries;
- scroll, focus, and history behavior;
- router-specific lifecycle adaptation.

## Route out

| Concern | Route to |
| --- | --- |
| Parsing path/search values and validation issues | `declaratify-schema` |
| Whether the user is permitted or eligible | business-logic owner |
| Query keys, server-state cache, freshness, invalidation | entity/cache owner |
| HTTP client, headers, serialization, retry | transport owner |
| Presentation and interaction affordance | UI owner |
| Local TypeScript mechanics | `declaratify-ts` |

## Guard rule

A navigation guard may ask for a decision and adapt the result:

```text
business decision -> allow | deny(reason) -> stay | redirect(destination)
```

Do not implement the permission policy inside the router callback. This keeps
the decision testable without router state and makes alternate entry points use
the same rule.

## Loader rule

A loader may coordinate data required by a destination. It should call an
owned query/use-case interface rather than define transport, cache keys, domain
policy, and error mapping inline.

If deleting the router would make the behavior disappear, it is probably
navigation. If the behavior would need to reappear in another entry point, it
belongs behind another module interface.
