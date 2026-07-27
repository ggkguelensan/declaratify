# Standard Schema seam

Use Standard Schema when a consumer needs validation and inferred input/output
types but should not depend on Zod, Valibot, ArkType, or another vendor.

## Consumer contract

Accept `StandardSchemaV1` and call its vendor-neutral validation interface:

```ts
import type { StandardSchemaV1 } from "@standard-schema/spec";

export async function parseWithSchema<TSchema extends StandardSchemaV1>(
  schema: TSchema,
  input: unknown,
) {
  const result = await schema["~standard"].validate(input);

  if (result.issues) {
    return { ok: false as const, issues: result.issues };
  }

  return { ok: true as const, value: result.value };
}
```

Treat validation as potentially asynchronous. Success has `value`; failure has a
readonly `issues` collection with messages and optional paths.

## Use Standard Schema when

- a form resolver, router, RPC layer, or reusable module accepts user schemas;
- callers should choose between Zod, Valibot, ArkType, and other implementations;
- the consumer needs validation and inferred input/output types only.

## Keep a vendor seam when

- the consumer requires vendor-specific transforms, metadata, registries,
  configuration, tree traversal, or issue details;
- the limitation is part of the public contract rather than an implementation
  convenience.

Do not inspect `~standard` beyond the published interface, and do not use
Standard Schema as if it were a schema-definition DSL. It standardizes
consumption; the concrete library still authors the schema.
