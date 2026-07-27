# Sources

This skill is Ticketon-owned guidance for TanStack Router/Query contracts. It is
shaped by local Afisha code, local API guidance, and sibling `declaratify-*`
boundaries.

## Local source evidence

- `apps/mini-app/src/main.tsx` — QueryClient in router context and Effector bridge.
- `apps/web-2/src/router.tsx` — QueryClient, router context, SSR query integration,
  hydration/dehydration, and Effector TanStack bridge.
- `apps/web-2/src/routes/{-$locale}/(common)/cms.{$slug}.tsx` — loader plus cached
  `head` data.
- `apps/web-2/src/routes/{-$locale}/(common)/{-$cityOrCategory}/event.{$eventSlug}/index.tsx`
  — validateSearch, beforeLoad, canonical redirect/notFound, loader context.
- `apps/web-2/src/pages/event/model/ensure-event-route-data.ts` — route data loader
  helper that explicitly avoids URL/canonical decision ownership.
- `apps/mini-app/src/shared/api/queries/event.ts` and `order.ts` — local QO/key
  factory conventions.
- `apps/web-2/src/entities/order/queries/orderQO.ts` and `orderMO.ts` — read/write
  options factory split.
- `apps/web-2/src/entities/event-session/session-meta.model.ts` — Effector/TanStack
  Gate-driven observer lifecycle.

## Sibling skills

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — root routing workflow.
- [../declaratify-navigation/SKILL.md](../declaratify-navigation/SKILL.md) —
  router-independent URL and navigation contracts.
- [../declaratify-schema/SKILL.md](../declaratify-schema/SKILL.md) — path/search
  runtime parsing and input/output types.
- [../declaratify-ts/SKILL.md](../declaratify-ts/SKILL.md) — language mechanics.
- [../declaratify-react/SKILL.md](../declaratify-react/SKILL.md) — React thin UI.
- [../declaratify-effector/SKILL.md](../declaratify-effector/SKILL.md) — app model
  and external-system orchestration.
