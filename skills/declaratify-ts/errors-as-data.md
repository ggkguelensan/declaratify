# Errors as data

Use when the inventory finds failure expressed through control flow: a `throw`
for a recoverable case, a `try/catch` above the IO edge, a framework result
re-wrapped into a bespoke shape, or a combinator/`unwrap()` chain. Goal: an
outcome the reader **sees in the type** and branches with an early return.

## The shape — and nothing more

```ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
```

Construct with a plain object literal; consume by early return:

```ts
const r = doThing(input);
if (!r.ok) return handle(r.error);
use(r.value); // narrowed to the ok branch here
```

That is the whole API. Optional `ok(v)` / `err(e)` constructors are the only
acceptable sugar. No `map`, `andThen`, `mapErr`, `match`, or `unwrap` —
`unwrap()` re-throws, smuggling back the exception you just removed.

**No library** (`fp-ts`, `@praha/byethrow`, any Result/Either package): a library
paradigm becomes a hard-to-remove backbone; this is a two-line native primitive.

## try/catch is relocated, not banned

ES2020 cannot outlaw `try/catch` — `JSON.parse`, `fetch`, `localStorage` throw.
The rule is **location**: one `try/catch` converter at the IO edge normalizes a
throw into a `Result` (or tagged value); above that line nothing throws for control.

```ts
const parseJson = (raw: string): Result<unknown, 'invalid-json'> => {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return { ok: false, error: 'invalid-json' };
  }
};
```

## When a framework already caught it

If a framework already turned failure into a value, **that value is the Result** —
consume it, never re-wrap it in our union:

- zod `schema.safeParse(x)` -> `{ success: true; data } | { success: false; error }`
- effector `fx.failData` -> `sample` -> an error store
- react-query `QueryObserverResult` -> `isError` / `error` / `data`

```ts
const parsed = schema.safeParse(input);
if (!parsed.success) return handle(parsed.error);
use(parsed.data); // do not lift into a second Result
```

ES2020 has no native monadic syntax, so combinator chains usually hide the same
branching the rewrite was meant to expose.

## Decision table

| Situation | Model failure as | Not |
| --- | --- | --- |
| External/unknown shape to validate | zod `.safeParse` result, consumed directly | our `Result` wrapped around it |
| Domain op with a typed reason a caller must branch on | our `Result<T, E>` + early return | `throw`; boolean + out-param |
| IO that throws (`fetch` / `JSON.parse` / storage) | one `try/catch` converter -> `Result` / tagged value | `try/catch` spread above the edge |
| effector effect failure | `fx.failData` -> `sample` -> store | re-wrapping the store payload |
| react-query request | `QueryObserverResult` (`isError`/`error`/`data`) | mirroring it into a bespoke shape |
| A single absent value, no error detail | `T \| null` / `undefined` | a `Result` with an empty error |
| Fire-and-forget, no caller-observable failure | `void` | `Result<void, …>` |
| Programmer bug / invariant / exhaustiveness default | `throw` — fail fast | modeling a bug as recoverable data |

## Parser-style throw is a finding

A function that takes raw input and returns a parsed domain value, throwing on
invalid input, expresses a recoverable parse failure as control flow — flag it
**even when the rest of the function is small and well named**:

```ts
function parseThing(raw: string): Thing {
  const parsed = convert(raw);
  if (isInvalid(parsed)) throw new Error("bad thing");
  return parsed;
}
```

**Errors as data**: the `throw` under `isInvalid(parsed)` turns a normal parse
failure into an exception. Return an explicit outcome — `Result<Thing,
ParseThingError>` or `Thing | null` — so callers handle invalid input as data.
Do not swap this finding for unrelated speculation about broader validation
rules unless they are visible in the snippet.

Deterministic slices are eslint rules (`no-throw-literal`, no-swallowed-catch,
ban third-party Result/Either imports); this file is the judgment they cannot make.
