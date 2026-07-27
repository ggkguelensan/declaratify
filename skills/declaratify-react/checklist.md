# React thin-UI checklist

Use this as the final gate before shipping a declaratify-react review or refactor.

## Final gate

- The UI intent of the screen/component is written before any rewrite.
- Business decisions are moved out of React or explicitly proven to be UI-only.
- General TypeScript/JavaScript findings are routed to `declaratify` instead of
  being re-owned here.
- React state is minimal: no derived render data, duplicate cache truth, or domain
  truth is stored as component state.
- Each Effect synchronizes with an external system; event work lives in handlers
  and render derivations live in render.
- Hooks are top-level, dependency arrays are honest, and custom hooks are adapters
  rather than hidden business-policy owners.
- Render states are explicit: loading, error, empty, content, and disabled states
  are named or structurally clear.
- Props describe a UI contract; broad domain objects do not leak into deep
  presenters without a reason.
- Memoization, component extraction, and object/array props have a React cost
  reason: render passes, identity contract, remount semantics, or measured cost.
- Markup comments that restate JSX are removed; accessibility, browser,
  animation, third-party, or design-system constraint comments remain.
- The report names the facet, boundary decision, and React cost note for each
  material finding.
