---
name: declaratify-schema
description: >
  Design and review runtime schema boundaries independently of the validation
  library. Use for Zod 4, Zod Mini, Valibot, ArkType, Standard Schema,
  parsing unknown input, input/output type divergence, schema ownership,
  client or isomorphic bundle cost, validation errors, schema migrations, or
  choosing a validator for forms, transport, storage, configuration, and
  public module interfaces.
---

# Declaratify Schema

## Purpose

Make a runtime schema express one trust-boundary contract: what enters, what
leaves, and how failure is represented. Choose the implementation only after
the boundary and its runtime constraints are explicit.

## Core rule

Own the contract at the trust boundary; treat the schema library as an adapter.

- Parse `unknown` once when it crosses from an untrusted source.
- Keep input and output types distinct when defaults, coercion, normalization,
  or transforms change the value.
- Keep domain decisions out of schemas. Validate structural and boundary
  invariants; route workflows and state transitions to business logic.
- Prefer a Standard Schema interface when a reusable consumer does not require
  vendor-specific features.
- Do not choose a library from syntax preference alone. Include runtime,
  bundle, interoperability, error-model, and team constraints.

## Zod policy

When Zod is selected:

- Default to Zod 4 Mini through `import * as z from "zod/mini"` when the schema
  ships to a browser or belongs to code shared by browser and server.
- Treat regular `zod` in a client or isomorphic bundle as an exception. Keep it
  only with an explicit compatibility, DX, or measured bundle justification.
- Allow regular Zod 4 for server-only application code when its method API
  materially improves maintainability and bundle cost is irrelevant.
- Build libraries that must support both Zod and Zod Mini against
  `zod/v4/core`; do not couple the public interface to either concrete flavor.
- Do not write Zod Classic method chains in Mini code. Use Mini's functional
  wrappers and checks.

Read [references/zod-mini.md](references/zod-mini.md) before proposing or
reviewing Zod in client or isomorphic code.

## Workflow

1. **Name the boundary.** Identify the untrusted producer, the trusted consumer,
   and the value crossing between them.
2. **Declare input and output.** Record coercion, defaults, normalization,
   transforms, unknown-key behavior, async checks, and whether input and output
   types differ.
3. **Assign ownership.** Put the schema beside the contract owner, not beside a
   convenient caller. Use [references/boundaries.md](references/boundaries.md).
4. **Select the adapter.** Compare Zod Mini, Zod, Valibot, and ArkType using
   [references/selection.md](references/selection.md).
5. **Apply the runtime gate.** For browser or isomorphic Zod code, select
   `zod/mini` by default and require evidence for an exception.
6. **Design failure as data.** Define stable issue paths and codes or tokens;
   localize and render outside the schema.
7. **Preserve interoperability.** When consumers should accept multiple schema
   vendors, expose Standard Schema rather than a vendor type. Read
   [references/standard-schema.md](references/standard-schema.md).
8. **Verify the contract.** Test valid input, each material failure class,
   transform/default behavior, async behavior, and the public consumer seam.
9. **Run the final gate.** Use [references/checklist.md](references/checklist.md).

## Responsibility routing

| Finding | Owner |
| --- | --- |
| Runtime input/output contract, parser choice, issue shape, schema composition | `declaratify-schema` |
| Form state, validation timing, field presentation, submit gates | `declaratify-form` |
| HTTP execution, headers, retries, serialization, status mapping | transport owner |
| Domain policy, authorization decision, state transition, workflow | business-logic owner |
| Names, narrowing, generic design, errors-as-data mechanics | `declaratify-ts` |

A Zod schema used by a form is still a schema contract. The form owns when and
how it runs; this skill owns what it accepts, returns, and reports.

## Output shape

Report exactly:

1. **Boundary intent** — untrusted producer, trusted consumer, and value.
2. **Contract** — input, output, transformations, unknown-key and async policy.
3. **Adapter decision** — selected library and rejected alternatives.
4. **Runtime/bundle note** — browser, isomorphic, server-only, or library.
5. **Failure contract** — stable issue representation and consumer mapping.
6. **Interoperability decision** — vendor-specific API or Standard Schema seam.

## References

- [Boundary ownership](references/boundaries.md)
- [Library selection](references/selection.md)
- [Zod 4 Mini policy](references/zod-mini.md)
- [Standard Schema seam](references/standard-schema.md)
- [Final checklist](references/checklist.md)
- [Primary sources](references/sources.md)
