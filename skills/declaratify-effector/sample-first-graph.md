# Sample-first graph

Use this file when Effector logic becomes imperative, callback-heavy, or hard to
trace.

## Prefer graph routing

Reach first for `sample`, `combine`, `attach`, `splitMap`, `reset`, `readonly`,
and patronum helpers. A readable graph names:

- `clock` — what happened;
- `source` — what state is read;
- `filter` — why the route is allowed;
- `fn` — the small projection;
- `target` — what receives the result.

## Effects and results

Effects perform I/O. Route `doneData`, `failData`, and status into stores/events
with samples. Do not make `try/catch` inside React or a hook the workflow owner.

## Pure transforms

Move non-trivial projections to pure helpers and let `declaratify-ts` review
names, types, mutation, and cost. Effector should orchestrate pure functions, not
hide large algorithms inside `sample.fn`.

## Imperative exceptions

Calling an event directly is acceptable at an external callback boundary, UI
adapter edge, or test setup. Ordinary app flow should be visible in the graph.
