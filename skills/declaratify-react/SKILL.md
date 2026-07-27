---
name: declaratify-react
description: >
  Use when reviewing or refactoring React/TSX so React stays a thin UI layer:
  components render UI, own only UI state, synchronize only real external systems,
  and delegate business logic to non-React modules. Trigger on React readability,
  thin UI layer, business logic in components, useEffect misuse, hook boundaries,
  JSX control flow, prop contracts, or React refactors.
---

# declaratify-react

## Purpose

declaratify-react makes React read as a thin UI projection instead of a business
workflow engine. Components should describe visual states, collect user intent,
and call outside decisions; domain rules, eligibility, permissions, validation,
workflow policy, and data shaping that is not UI-specific belong outside React.

## Boundary

This skill owns React-specific UI-layer judgment: component boundaries, state and
effect placement, hooks, JSX shape, and prop contracts. For general
TypeScript/JavaScript naming, mutation, types, errors-as-data, or comment
cleanup, route to [declaratify](../declaratify/SKILL.md) after identifying the
React seam.

Form-aggregate validation policy, the field error-token model, the two submit
gates, and the form-kit factory route to
[declaratify-form](../declaratify-form/SKILL.md); this skill keeps the field's
render shape and raw input affordance.

## Core rule

Keep React visual; move decisions out.

- State what UI state the component renders before rewriting.
- Separate domain decisions from UI projection and event intent.
- Keep only minimal UI state in React; derive everything else from props, cache,
  or domain outputs.
- Use Effects only to synchronize with systems outside React.
- Accept a rewrite only when readability, render cost, and React semantics are no
  worse.

## Workflow

1. **Name the screen or component job.** Write the UI sentence it should express.
2. **Inventory React findings.** Check business logic, state, effects, hooks,
   render control flow, props, comments, and memoization.
3. **Route each finding to the owning facet.** The facet owns the replace/keep
   rule.
4. **Extract domain logic before polishing JSX.** Move policies and calculations
   to pure modules, use cases, selectors, stores, or services; React consumes the
   result.
5. **Minimize React state.** Store only interaction memory React must own; derive
   render data during render or from the existing cache/store.
6. **Apply the effect gate.** Keep Effects for external synchronization; move
   interaction work to event handlers and derived state to render.
7. **Simplify render shape.** Make loading/error/empty/content states explicit;
   name predicates and extract components only when that lowers reader load.
8. **Report using the output shape.**

## Output shape

Report exactly:

1. **UI intent** — the screen/component sentence React should express.
2. **Findings by facet** — each finding and routed file.
3. **Boundary decision** — move out / keep in React / split component / split hook.
4. **React cost note** — only where render passes, allocations, memoization, or
   remount semantics affect the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| Business logic boundary | [business-logic.md](business-logic.md) | eligibility, permissions, validation, workflow policy, data shaping, API orchestration inside components |
| Component shape | [component-shape.md](component-shape.md) | god components, mixed container/presenter/layout concerns, unclear screen/component job |
| State and Effects | [state-effects.md](state-effects.md) | redundant state, derived state in Effects, event work in Effects, external synchronization |
| Hooks | [hooks.md](hooks.md) | custom hooks, dependency arrays, hook rule pressure, hidden stateful logic |
| Render shape | [render-shape.md](render-shape.md) | nested JSX branches, ternary soup, list rendering, loading/error/empty/content states |
| Props and contracts | [props-contracts.md](props-contracts.md) | broad domain props, unclear callbacks, context boundaries, controlled/uncontrolled inputs |
| Ship review | [checklist.md](checklist.md) | before reporting or shipping the React refactor |
| Sources | [sources.md](sources.md) | provenance for React-specific doctrine |
