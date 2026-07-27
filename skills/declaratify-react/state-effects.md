# State and Effects

Use this file when React state or Effects make the component harder to reason
about.

## Minimal UI state

A value belongs in React state only when all are true:

1. it changes over time;
2. React must remember it between renders;
3. it cannot be derived from props, cache/store data, URL, or another state value;
4. it is UI interaction memory, not domain truth.

Do not store filtered lists, computed totals, display names, derived booleans, or
view models in state just to keep them synchronized. Compute them during render;
use `useMemo` only when the calculation is measurably expensive or referential
stability is part of a real child contract.

## Effect gate

Effects are for synchronizing with systems outside React:

- browser APIs, DOM imperative widgets, timers, subscriptions;
- network/cache integration not already owned by the framework/query layer;
- external stores when the existing stack has no better adapter.

Effects are not for:

- deriving render data from props/state;
- responding to a specific click or submit interaction;
- resetting local state when a key/remount boundary expresses identity better;
- notifying business services about a user action that belongs in the handler.

## Event vs Effect

Ask why the code runs:

| Reason | Owner |
| --- | --- |
| A user performed this specific interaction | event handler |
| The component must stay synchronized while visible | Effect |
| The value is a pure result of current props/state | render calculation |
| A different entity should reset local UI memory | keyed remount or state owner boundary |

## State owner

Place UI state at the closest component that renders or changes it. Move it up
only when multiple children need the same interaction memory. Move it out of
React when the value is domain/cache truth.

## Keep local when

- draft form text is not committed domain data yet;
- open/closed, hover/focus, selected tab, and transient interaction state are only
  needed by this UI subtree;
- lifting would turn a presenter into a prop tunnel with no shared UI need.
