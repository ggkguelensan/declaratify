# Effector checklist

Use this as the final gate before shipping a declaratify-effector review or
refactor.

## Final gate

- App-model intent is written before changing units or wires.
- Business workflow lives in Effector model/effect/wire layers, not React hooks.
- External integrations have explicit start, stop, scope/client, result, and
  failure/cancellation events.
- Cross-model edges live in `.wire.model.ts` or assembly composition, with typed
  deps and clear `$$`/`$` naming.
- Effects do I/O; samples route effect results and status.
- Pure transforms are extracted and routed to `declaratify-ts` when mechanics or
  cost matter.
- React only binds: Gates, stores/events, contexts, visual state, and intent
  callbacks.
- TanStack cache/options responsibilities are not re-owned here; only the app
  orchestration and observer lifecycle are.
- Imperative unit calls are confined to UI/external callback boundaries and named
  as bridge code.
- Behavior is testable with `fork`/`allSettled` or an equivalent model-level seam.
- The report names the facet, ownership decision, and lifecycle note for each
  material finding.
