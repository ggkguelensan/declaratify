# Immutability review

Use this file when the task is to find mutable constructs, decide whether they
must remain mutable, and design target-compatible immutable equivalents.

## Mutation inventory

Search for these shapes and classify each occurrence:

- declarations: `var`, `let`;
- reassignment: `name = value`, destructuring reassignment;
- compound assignment: `+=`, `-=`, `*=`, `/=`, `??=`, `||=`, `&&=`;
- increments/decrements: `++`, `--`;
- writes: `object.field = value`, `array[index] = value`;
- array mutators: `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`,
  `fill`, `copyWithin`;
- collection mutators: `map.set`, `set.add`, `delete`, `clear`;
- object mutation: `Object.assign(existingTarget, source)`, `delete object.key`;
- escaping mutable state: returning or storing a mutable object that later code
  can mutate unexpectedly.

## Classification

| Class | Meaning | Action |
| --- | --- | --- |
| Essential mutation | Stable identity or external side effect is the behavior | Keep it, name it, and isolate it |
| Local construction | Mutation is private to building a value | Keep if cheaper/readable, or replace with constructor/fromEntries |
| Decomposable mutation | Pure decision and side effect are mixed | Extract pure decision, wrap side effect in named command |
| Avoidable mechanics | Mutation only simulates mapping/filtering/grouping | Prefer immutable equivalent after cost check |

Essential mutation examples: registries, caches, subscription lists, event
emitters, DOM/process state, SDK/ORM objects, builders with documented identity,
and hot loops where allocation would dominate.

## Target-compatible rewrite patterns

Check `tsconfig.json` target and `lib` first.

- `const value = derive(input)` instead of `let value; value = ...` when there is
  one logical assignment.
- `array.map(toRow)` for one-to-one transforms.
- `array.flatMap(toRows)` for zero/one/many transforms only when ES2019 or a repo
  compatibility layer is available.
- `array.filter(predicate).map(project)` when two passes and one intermediate are
  acceptable; prefer `for...of` into a local result when that cost is not
  acceptable.
- `Object.fromEntries(entries)` for object construction only when ES2019 or a
  compatibility layer is available.
- `new Map(entries)` and `new Set(values)` for construction from known entries.
- `for...of` with `const result = []` and a local `result.push(...)` is still a
  good declarative boundary when it avoids worse allocation or makes branching
  explicit. The mutation is private construction detail.

## Isolation pattern

When mutation is necessary, split it:

```text
pure derivation -> named mutation command
```

Example shape:

```ts
const registrations = buildRouteRegistrations(config);
registerRoutes(router, registrations);
```

`buildRouteRegistrations` is pure and testable. `registerRoutes` owns the side
effect and is named as a command. The composition reads as intent without hiding
that mutation occurs.

## Avoid false improvements

Do not replace:

- one `for...of` pass with `filter().map().flatMap()` if it increases passes or
  intermediate arrays without a readability win;
- private construction mutation with object spread inside a loop when it creates
  repeated copies;
- target-compatible code with `toSorted`, `toReversed`, `Object.groupBy`, or other
  newer APIs unless the target/lib supports them;
- a clear state transition with a clever expression that makes the side effect
  harder to locate.
