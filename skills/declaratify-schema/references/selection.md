# Library selection

Choose from the contract and runtime, not from familiar syntax.

| Adapter | Prefer when | Watch for |
| --- | --- | --- |
| Zod 4 Mini | Zod ecosystem plus browser/isomorphic delivery; tree-shaking and bundle discipline matter | Functional API, less method autocomplete, no default locale |
| Zod 4 | Server-only application code or an existing method-heavy Zod codebase where DX wins and bundle cost is immaterial | Method API is less tree-shakable; require an exception in client/isomorphic code |
| Valibot | A modular functional API, small bundles, explicit pipelines, or broad JavaScript runtime portability are primary | Different mental model and issue APIs from Zod |
| ArkType | TypeScript-like definitions, rich type-level feedback, set-theoretic composition, or ArkType-native integrations are primary | ESM/TypeScript constraints and team familiarity |
| Standard Schema | A consumer should accept any compatible validator | It is an interoperability interface, not a schema-authoring library |

## Decision order

1. Reuse the repository's supported adapter when it satisfies the boundary.
2. For Zod in browser or isomorphic code, default to `zod/mini`.
3. Prefer Standard Schema at reusable consumer interfaces unless vendor
   features are part of the contract.
4. Compare issue shape, async validation, input/output inference, transforms,
   JSON Schema needs, bundle behavior, and team maintenance.
5. Avoid adding a second validator for superficial syntax preference.

## Migration gate

Do not perform a library migration as a mechanical rename. Prove parity for:

- accepted and rejected values;
- unknown-key behavior;
- defaults, coercion, transforms, and async refinements;
- input and output inference;
- issue paths and consumer error mapping;
- generated JSON Schema or metadata when used;
- client bundle impact.
