# Types

Use when the task touches type annotations, `as`, `satisfies`, `as const`, or
type names. Companion to [naming.md](naming.md): naming owns what a type is
*called*; this owns how it is *stated and inferred*.

## Annotate the edges, infer the middle

Explicit annotations earn their place at boundaries, not everywhere:

- **Function signatures** — parameters, and return types on exported/public functions (the caller's contract).
- **Edge / infrastructural types** — API responses, storage, `postMessage`, anything crossing a process/network boundary.
- **Domain / contract types** — the shapes defining the model (`BoundingBox`, `SeatStatus`, a discriminated union).

Everywhere else — locals, intermediate derivations, mapper params — let inference
work. An annotation on a `const` whose initializer already fixes its type is the
type-level form of a WHAT-comment: delete it.

```ts
const points: Point[] = parsePoints(input); // restates the initializer
const points = parsePoints(input);          // inference is exact
```

## Prefer inference; eliminate avoidable `as`

`as T` is an override, not typing. It (1) **widens/erases** — the precise inferred
type (literal keys/values, tuple length) collapses to `T`; and (2) **can lie** —
`as` only checks weak comparability, so it compiles even when the value does not satisfy `T`.

```ts
const box = { x: 0, y: 0 } as BoundingBox;        // compiles — width/height missing
const box = { x: 0, y: 0 } satisfies BoundingBox; // TS error — the check you wanted
```

`satisfies T` checks the value against `T` and leaves its inferred type intact.
Reach for the three type-level tools instead of a cast:

| Tool | Use for | Effect |
| --- | --- | --- |
| `as const` | a literal to freeze | `readonly` + narrowest literals (`'M'`, not `string`; tuples, not arrays) |
| `satisfies T` | a value checked against a contract but used precisely | assignability check, inferred type preserved |
| `as const satisfies T` | a frozen literal table that must match a contract | narrow readonly literals **and** conformance to `T` |

`as const satisfies T` is the idiom for config objects and lookup maps whose exact
key set is needed downstream:

```ts
const SEAT_STATUS = {
  free: { color: '#0a0', selectable: true },
  held: { color: '#fa0', selectable: false },
} as const satisfies Record<string, { color: string; selectable: boolean }>;
// keys stay 'free' | 'held'; each entry checked; SEAT_STATUS.sold is a compile error
```

## The casts that are correct

"Eliminate avoidable `as`" is not "ban `as`". Do not flag this honest set; treat
any `as` outside it as a rewrite candidate (replace with `satisfies`, fix the
shape, or narrow with a guard):

- **`as const`** — a narrowing/freezing directive, not an escape hatch.
- **`x as unknown as T`** at a genuinely untyped boundary — a value arriving as `unknown`/`any` from an untyped library, validated at runtime. The double cast is a deliberate, visible flag.
- **DOM / event casts** — `e.target as HTMLInputElement`, `getElementById(id) as HTMLCanvasElement`. The runtime guarantee lives outside TS's view.

## Do NOT apply when

- The annotation is on a signature / exported API / domain-contract / edge type — that is where explicit types belong.
- The cast is in "The casts that are correct" above.
- A widening annotation is **load-bearing** — callers index with a broader key than the literal table exposes; keep it until the indexing contract still type-checks.
- The `I`-prefixed type crosses into published / generated / external contract code — flag the rename, do not apply it blind.

## Lint backstops

Deterministic; make them rules, not review prose (check the repo's eslint config first):

- `@typescript-eslint/consistent-type-assertions` `{ objectLiteralTypeAssertions: 'never' }` — forbids `as T` on object literals. Syntactic; drop-in.
- `@typescript-eslint/naming-convention` — the no-`I` rule (see [naming.md](naming.md#type-names)). Syntactic; drop-in.
- `@typescript-eslint/no-unnecessary-type-assertion` — flags an `as` that changes nothing. Type-aware: needs `parserOptions.projectService`/`project`, not set here — enable first.
