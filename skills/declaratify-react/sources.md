# Sources

This skill is Ticketon-owned guidance for React as a thin UI layer. It is shaped
by the local `declaratify` skill and these React references; claims are adapted,
not copied as product identity.

## Local sources

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — intent-first, facet-routed
  review shape and cost-aware rewrite discipline.
- Marketplace skill-author guidance — small hub, progressive disclosure, single
  ownership, validation before ship.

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
