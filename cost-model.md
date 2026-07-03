# Cost model

Use this file before accepting an immutable or more declarative rewrite.

## Compare original and candidate

For each rewrite candidate, record:

1. **Algorithmic cost.** Big-O for time and space. Watch for hidden O(n²) copies.
2. **Cyclomatic shape.** Count decisions the reader must track: `if`, `switch`,
   early returns, nested callbacks, exception branches, and loop exits.
3. **Allocation shape.** Count new arrays, objects, closures, iterators, maps,
   sets, strings, and spreads created on the hot path.
4. **Runtime shape.** Note whether V8 is likely to optimize the common case or
   whether the rewrite changes array shape, call polymorphism, or copy behavior.
5. **Target availability.** Confirm the method exists in the repo's target/lib or
   is already provided by the project.

The candidate must be no worse for the expected path unless the user explicitly
accepts a cost tradeoff for readability, safety, or correctness.

## V8-aware cautions

Use these as checks, not folklore:

- Array method chains are readable, but each stage can allocate an intermediate
  array and callback closure. Prefer a single `for...of` construction pass when
  allocation matters.
- Object or array spread inside a loop can repeatedly copy accumulated data and
  turn a linear construction into quadratic work.
- `sort()` and `reverse()` mutate. Copying first makes the operation immutable but
  adds O(n) memory before the O(n log n) sort.
- Newer immutable array APIs such as `toSorted()` and `toReversed()` are clean but
  require an ES2023-compatible target/lib/runtime.
- `Map` and `Set` mutation is often the correct representation for registries and
  membership indexes. Prefer constructor construction when entries are known, not
  when registration order or identity is the domain behavior.
- A small named helper can reduce cyclomatic cost even if it introduces one
  function call. Do not split so aggressively that data flow becomes harder to
  follow.

## Cost report template

```text
Original:
- Time:
- Space / allocations:
- Branches:
- Required mutation:

Candidate:
- Time:
- Space / allocations:
- Branches:
- Target support:

Decision:
- rewrite / isolate / keep
- reason:
```

## Acceptable outcomes

- **Rewrite.** Candidate is clearer and no more expensive.
- **Isolate.** Mutation is needed, but pure calculation can move behind a named
  helper and the side effect can move behind a named command.
- **Keep.** Mutation is essential or the immutable rewrite is more expensive,
  less compatible, or less readable.
