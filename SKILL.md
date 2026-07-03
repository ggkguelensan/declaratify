---
name: declaratify
description: >
  Use when reviewing or refactoring TypeScript/JavaScript code to make it more
  declarative with language-native constructs: intent-revealing names,
  idiomatic naming, immutability, mutation isolation, const/map/flatMap/for-of,
  Object.fromEntries, Map/Set constructors, iterator pipelines, V8-aware cost
  checks, and tsconfig target compatibility. Trigger when the user asks to
  declaratify code, remove avoidable mutation, analyze var/let/push/set/sort or
  assignments, improve declarative readability, or make logic read like text.
---

# declaratify

Use this skill to increase declarativity without turning performance judgment
into style ritual. The goal is code whose names expose intent, whose pure parts
compose as readable text, and whose required mutation is isolated behind a small
named boundary.

Declarative code is not automatically "more array methods". Prefer the shape
that makes the domain intent obvious while preserving or improving algorithmic
cost, cyclomatic cost, memory behavior, and runtime compatibility.

## Core rule

Make intent explicit and mutation local.

- Rename around the business intent, not around mechanics.
- Replace avoidable mutation only when the replacement is no more expensive in
  Big-O, branches, or allocations for the expected path.
- Keep necessary mutation when identity, protocol, registry behavior, or a hot
  construction path requires it; hide it behind a declarative abstraction.
- Check the TypeScript compilation target before proposing language features.
- Prefer small named pure functions over unreadable nested expressions.

## Workflow

1. **Name the intent.** Read the surrounding code and write down what the block
   means in domain terms before renaming or rewriting it. Use [naming.md](naming.md).
2. **Check language availability.** Inspect `tsconfig.json` target/lib and the
   repo's runtime/transpilation path. Do not introduce APIs outside that target
   unless the repo already provides a compatibility layer.
3. **Inventory mutation.** Find mutation markers: `var`, `let`, reassignment,
   compound assignment, increments/decrements, property/index writes, array
   mutators, `Map`/`Set` mutators, object merging into existing targets, and
   escaping mutable references. Use [immutability.md](immutability.md).
4. **Classify each mutation.** Decide whether mutation is essential, local
   construction detail, decomposable side effect, or avoidable mechanics.
5. **Model cost before rewriting.** For the original and candidate rewrite,
   compare algorithmic cost, cyclomatic cost, allocation count, and likely V8
   optimization behavior. Use [cost-model.md](cost-model.md).
6. **Rewrite only the safe candidates.** Use `const`, `map`, `flatMap`, `for...of`,
   `Object.fromEntries`, constructors, iterators, chaining, and small helper
   functions only when they keep the code readable and target-compatible.
7. **Isolate necessary mutation.** If a construct decomposes into pure derivation
   plus mutation, extract the pure derivation and keep the mutation in a named
   command such as `registerRoutes`, `applyPatch`, or `commitSelection`.
8. **Review the result.** Use [checklist.md](checklist.md) before shipping.

## Decision table

| Finding | Preferred action | Keep mutation when |
| --- | --- | --- |
| Mechanical temporary variable | Inline, extract pure helper, or convert to `const` | It improves debugger clarity in complex error handling |
| Array accumulation | `map`, `flatMap`, `filter`, or `for...of` into a local result | Chaining creates extra passes/allocations or hides branching |
| Registry/cache mutation | Name and isolate the registry operation | Stable identity is the point of the object |
| In-place sort/reverse | Copy first or use target-supported immutable API | Caller owns the array exclusively and copy cost is material |
| Property/index writes | Build a new object/array or isolate patch application | The write targets external state by design |
| `Map`/`Set` construction | `new Map(entries)` / `new Set(values)` | Incremental registration is the domain model |

## Output shape

When reporting, use this structure:

1. **Intent/naming findings** — names that hide or reveal domain intent.
2. **Mutation inventory** — each mutable construct, its role, and whether it must
   remain mutable.
3. **Rewrite candidates** — original shape, declarative candidate, and why it is
   target-compatible.
4. **Cost comparison** — original vs candidate Big-O, branch/cyclomatic shape,
   allocations, and V8 considerations.
5. **Decision** — rewrite, isolate behind abstraction, or keep as necessary
   mutation.

## Reference

- [naming.md](naming.md) — intent and idiomatic naming review
- [immutability.md](immutability.md) — mutation inventory and rewrite patterns
- [cost-model.md](cost-model.md) — algorithmic, cyclomatic, allocation, and V8 checks
- [checklist.md](checklist.md) — shipping checklist
- [sources.md](sources.md) — reference material and attribution
