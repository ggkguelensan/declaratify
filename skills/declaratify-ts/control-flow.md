# Control-flow review

Owner for non-local control flow (SKILL.md step 2). Same gate as mutation:
replace only when the declarative form is not worse; keep the imperative form
when genuinely clearer or cheaper.

## What to flag

`continue`, `break`, labeled `continue`/`break`, and a mid-loop early `return`
used as a skip or early loop-exit (not the function's result). A loop with
`continue` no longer reads as "for each x, produce f(x)" — which items run, and
why the loop stops, lives in the jump, not a name. Name the predicate now.

## Replacement (pick the cheapest that is not worse)

- **Pre-filter** when the skip depends only on the item: `for (const x of items.filter(isRelevant))`.
- **Name the skip predicate** when a pre-filter costs an extra pass/array: `if (!isRelevant(x)) continue;`.
- **map / filter / find / some** when the body is pure: `continue` -> `filter`, transform -> `map`, `break`/mid-loop `return` on first match -> `items.find(pred)`. Never `reduce` with an immutable spread per step — O(n²).
- **Guard-extract** the body into a named function with top-to-bottom guards.

## Keep the jump when the declarative form is worse

- **State-dependent skip** — reads state accumulated earlier in the same loop; cannot pre-filter without recomputing it.
- **Cost regression** — materializing an iterator into arrays, or spreading an accumulator each step, loses to the in-place loop. Keep the loop, name the predicate.
- **Nesting avoided** — an early `continue`/guard that flattens the body beats a three-level `if`-pyramid.

## Do not flag

- Top-of-function guard clauses (`if (!user) return null;`) — the declarative target.
- Early return on an error `Result` (`if (!r.ok) return handle(r.error);`) — the house idiom. See [errors-as-data.md](errors-as-data.md).
- A `return x` that already reads as `find`.

## Example — keep, but name the predicate

Keep a `continue` when it flattens a stateful loop or avoids extra allocation;
still name the skip predicate so the loop explains which items do work:

```ts
for (const item of items) {
  if (!isDrawable(item)) continue;
  consume(item);
}
```

**Verdict: keep the jump; name its predicate.** Enforcement is judgment, not lint.
