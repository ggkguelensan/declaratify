# Sources

This skill is Ticketon-owned guidance for Effector as the app-model and
integration orchestration layer. It is shaped by local Afisha code and sibling
`declaratify-*` boundaries; claims are adapted, not copied as product identity.

## Local source evidence

- `packages/widget/assemblies/general-assembly/src/create-general-assembly.ts` —
  factory-composed widget model graph and assembly-level wires.
- `packages/widget/core/wires/transport-to-state.wire.model.ts` — typed wire deps
  and cross-model transport/session routing.
- `packages/widget/core/wires/seat-interaction.wire.model.ts` — cross-model seat,
  cart, popover, viewport, and transport orchestration.
- `packages/widget/core/sources/data-transport/data-sources.domain.model.ts` —
  fetch/SSE/polling integration represented as model/effect lifecycle.
- `apps/mini-app/src/app/model/app-init.model.ts` and
  `apps/mini-app/src/stores/auth.model.ts` — native bridge and app init flows.
- `apps/web-2/src/entities/event-session/session-meta.model.ts` — Gate-driven
  TanStack query observer lifecycle.
- `apps/web-2/src/entities/checkout/model/confirm-checkout.model.ts` — polling
  modeled as events/effects when cache dedupe would lose semantics.

## Sibling skills

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — root routing workflow.
- [../declaratify-ts/SKILL.md](../declaratify-ts/SKILL.md) — language mechanics.
- [../declaratify-react/SKILL.md](../declaratify-react/SKILL.md) — React thin UI.
