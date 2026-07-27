# Zod 4 Mini policy

## Default

Use Zod 4 Mini when Zod-backed schemas ship to a browser or live in an
isomorphic module:

```ts
import * as z from "zod/mini";

export const CustomerSchema = z.object({
  email: z.email({ error: "err.email.invalid" }),
  name: z.string().check(z.minLength(1, { error: "err.name.required" })),
});

export type Customer = z.infer<typeof CustomerSchema>;
```

Install Zod 4 and use the public application import:

```text
zod@^4
zod/mini
```

Do not use a project-invented `zod/v4-mini` spelling. For library code that must
support both Zod Classic and Mini internals, use `zod/v4/core` instead.

## Functional API

Translate method-heavy Zod Classic expressions into Mini composition:

```ts
// Zod Classic
z.string().optional().nullable();

// Zod Mini
z.nullable(z.optional(z.string()));
```

Use `.check(...)` with top-level checks:

```ts
const SlugSchema = z.string().check(
  z.minLength(1),
  z.maxLength(80),
  z.regex(/^[a-z0-9-]+$/),
);
```

Do not re-create Classic's fluent API with wrappers. That hides the actual Mini
contract and can defeat the reason for choosing it.

## Exception rule

Keep regular Zod in browser or isomorphic code only when the decision records at
least one concrete reason:

- an integration requires Zod Classic rather than Standard Schema or Zod Core;
- migration risk outweighs the measured bundle benefit;
- the schema is proven absent from the client bundle;
- measured bundle impact is accepted for a material maintainability benefit.

"The chain API is familiar" is not sufficient by itself.

## Errors and localization

Zod Mini does not load an English locale by default. Do not make default prose
the application error contract. Prefer stable issue codes or application tokens,
then map them to localized presentation outside the schema.

## Verification

- Inspect the built client graph, not only source imports.
- Confirm unused checks are tree-shaken in the project's actual bundler.
- Test parse/safeParse behavior and async refinements.
- Compare input and output inference after defaults, coercion, or transforms.
- Re-run bundle analysis when a shared schema gains new imports.
