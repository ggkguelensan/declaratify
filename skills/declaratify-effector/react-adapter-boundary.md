# React adapter boundary

Use this file when Effector logic appears in components, hooks, or contexts.

## Allowed in React

React may:

- `useGate` to pass mounted lifecycle and route/component inputs;
- `useUnit`, `useStoreMap`, or list adapters to read stores and dispatch events;
- provide a model/service instance through context;
- keep visual-only local state;
- call an intent event from a UI handler.

## Not allowed in React

React should not own business workflow, frequency gates, storage policy, SDK
callbacks, API sequencing, polling, analytics, or cross-domain reactions. A
custom hook is still React. If it owns those decisions, move them to an Effector
model/effect/wire and leave the hook as an adapter.

## Context rule

Context is acceptable for dependency/model/service injection. Context is suspect
when it becomes reactive business state management that Effector could model with
stores/events/effects.
