# External integrations

Use this file when code talks to systems outside the reactive model.

## Ownership rule

In this architecture Effector owns most external-system orchestration:

- native bridge callbacks;
- browser and DOM event trackers;
- storage/cookies where the value affects app workflow;
- timers, intervals, polling, SSE, websocket lifecycle;
- analytics and SDK lifecycle;
- QueryClient-driven app effects;
- app initialization and teardown.

React may mount an adapter or open a Gate. It should not own the workflow.

## Bridge shape

Represent external APIs as effects, injected services, Gates, or explicit bridge
adapters with teardown. If an external callback API forces imperative calls, keep
that zone small and document the boundary.

## Lifecycle gate

Every integration should answer:

1. what starts it;
2. what stops it;
3. what scope/client it uses;
4. what event represents success/failure/cancellation;
5. which model consumes the result.

## Red flags

Move the logic out of React when a hook or component writes storage, registers
SDK callbacks, polls, sequences API calls, fires analytics, or combines several
app states before deciding what to do.
