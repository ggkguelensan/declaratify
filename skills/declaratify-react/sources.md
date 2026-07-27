# Sources

This skill combines the responsibility boundaries defined by the root
`declaratify` skill with public React guidance.

## Sibling skill

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — intent-first, facet-routed
  review shape and cost-aware rewrite discipline.

## React references

- React, "Thinking in React" — component hierarchy, one-way data flow, minimal
  complete UI state, state ownership.
  https://react.dev/learn/thinking-in-react
- React, "You Might Not Need an Effect" — remove Effects used for derived render
  data or user-event work; Effects are escape hatches for synchronization.
  https://react.dev/learn/you-might-not-need-an-effect
- React, "Separating Events from Effects" — event handlers respond to specific
  interactions; Effects synchronize reactive external state.
  https://react.dev/learn/separating-events-from-effects
- React, "Keeping Components Pure" — components should return JSX from inputs;
  local render-time construction is acceptable, external mutation is not.
  https://react.dev/learn/keeping-components-pure
- React, "Rules of Hooks" — hooks run only at the top level of components or
  custom hooks; dependency pressure indicates a boundary problem.
  https://react.dev/reference/rules/rules-of-hooks
