# Declarativity checklist

Use this before shipping a declaratify review or refactor.

## Intent and names

- The code's domain intent is written down before renaming.
- Names describe business meaning, predicates, commands, or derived values.
- Names do not claim purity when the function mutates or performs I/O.
- Exported renames have language-server reference coverage.

## Mutation inventory

- `var`, `let`, reassignment, compound assignment, increments/decrements, property
  writes, index writes, array mutators, `Map`/`Set` mutators, and object mutation
  were checked.
- Each mutable construct is classified as essential, local construction,
  decomposable, or avoidable.
- Essential mutation is named as a command or state owner.
- Decomposable mutation has pure derivation separated from the side effect.

## Compatibility

- `tsconfig.json` target/lib and runtime path were checked.
- No method outside the target was introduced without an existing repo
  compatibility layer.
- `Object.fromEntries`, `flatMap`, `toSorted`, `Object.groupBy`, and similar APIs
  were checked against target support before use.

## Cost and readability

- Original and candidate both have time and space costs recorded.
- The immutable candidate does not add extra passes, quadratic copies, or hot-path
  allocations without an explicit accepted tradeoff.
- Private construction mutation is allowed when it is cheaper and does not escape.
- Helper functions reduce cognitive load; they do not hide important branches or
  side effects.
- The final composition reads as intent: pure values first, named side effects
  last.
