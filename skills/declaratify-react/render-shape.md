# Render shape

Use this file when JSX branches, list rendering, or inline expressions make the
UI state hard to see.

## Render states first

Name the major visual states before editing JSX:

```text
loading -> error -> empty -> content
```

Use early returns for whole-screen states when that makes the state machine clear.
Use inline conditionals only for local decorations.

## Branches

Prefer named booleans or small presenter components over nested ternaries:

```tsx
const showsEmptyState = !isLoading && items.length === 0;
```

A branch should explain a UI state. If it explains business policy, route to
[business-logic.md](business-logic.md).

## Lists

- Use stable domain keys; avoid indexes unless the list is static and never
  reordered, inserted, or removed.
- Name row/item presenters when the row has its own visual states.
- Keep local construction of JSX arrays when grouping or interleaving rows is
  clearer and cheaper than a clever chain.

## JSX expressions

Move expressions out of JSX when they contain:

- more than one business or UI decision;
- nested ternaries;
- non-trivial data shaping;
- object/array creation repeated across many child props without a reason.

Do not extract harmless literals or one-line labels just to make JSX look empty.
The target is readable UI state, not ceremony.

## Comments

Remove comments that narrate markup. Keep comments for UI constraints that code
cannot express: accessibility compromises, browser quirks, animation timing,
third-party widget contracts, or design-system exceptions.
