# Hooks

Use this file when logic is hidden in custom hooks, hook rules are under
pressure, or dependency arrays are doing design work.

## Hook contract

A custom hook is a React adapter. It may bind state, context, stores, queries,
subscriptions, and event commands to a component-friendly shape. It should not be
the only owner of domain policy.

Good hook output is a view model plus actions:

```ts
const { view, actions } = useEntityPanel(props);
```

The hook may call pure domain functions or services, but the business decision
should remain testable without rendering React.

## Rules pressure

If code wants to call a hook conditionally, in a loop, inside a callback, or after
a return, the component boundary is wrong. Move the condition inside the hook,
split the component, or pass data into a child that owns the hook at top level.
Do not silence the rule by hiding hooks behind non-hook functions.

## Dependencies

Dependency arrays are a truth contract, not a tuning knob.

- Include every reactive value read by the Effect or memo callback.
- If adding a dependency causes unwanted re-runs, move non-reactive work to an
  event handler, extract a stable command, or change the state owner.
- Do not use `useMemo` / `useCallback` as cargo-cult noise. Use them for measured
  expensive work, referential contracts with memoized children, or stable values
  required by a real dependency boundary.

## Refs

Use `useRef` for instance-like values that do not affect rendering: DOM nodes,
imperative handles, timers, previous measurements. Do not use refs as hidden UI
state to dodge renders; if the UI should change, state owns it.
