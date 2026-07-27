# Schema contract

Use this file when reviewing or refactoring an afisha form. Confirm one owner
holds form state and one schema holds validation truth. Every rule below is
grounded in the afisha form stack — treat drift from it as a finding.

## State ownership

React Hook Form owns the form aggregate. The form's values, dirtiness,
touched-ness, and submit lifecycle are RHF's, not a parallel copy.

Look for:

- RHF running mode `onBlur` and reValidateMode `onChange` — validate on blur,
  then re-validate eagerly on change once a field is dirty. A form missing these
  modes is a finding: fix the config, do not paper over it with manual
  `trigger()` calls.
- No shadow copy of the aggregate: never mirror form state in Effector, zustand, or scattered useState — a field value duplicated into a store or a
  `useState` is the defect. Delete the mirror; read from RHF (`useWatch`,
  `getValues`, `fieldState`).

Keep in RHF: the form state machine itself. Submit-adjacent orchestration that
is genuinely reactive app-model (analytics on submit, session context) belongs
to declaratify-effector — but the values, validation, and submit gating stay
RHF. Never migrate the form aggregate into an Effector store.

## One schema

Validation truth is a single runtime schema. When Zod is selected for a client
or isomorphic form, default to Zod 4 Mini through `zod/mini`. If
validation logic is scattered across inline `if`s, per-field validators, or a
second schema, that is a finding. Converge it into the one schema.

Import it as `import * as z from 'zod/mini'`. A `import { z } from 'zod'` or
a full-`zod` import in a client or isomorphic form module requires an explicit
exception under `declaratify-schema`.

Bake no i18n into the schema. No `t\`\`` inside the schema (that string is
non-reactive and will not re-translate on locale change). The schema carries
code-tokens only; Lingui renders text downstream.

## Resolver wiring

Prefer `standardSchemaResolver` from `@hookform/resolvers/standard-schema` when
the form contract should remain portable across Zod, Valibot, ArkType, and other
Standard Schema implementations. Current `zodResolver` supports Zod 4 Mini; use
it only when Zod-specific resolver behavior is intentionally part of the seam.

Prefer the shared `useValidatedForm(schema, opts)` binding, which fixes the
resolver, the `onBlur` / `onChange` modes, and derives `isSubmittable` in one
place. A form hand-wiring `useForm({ resolver: ... })` inline should converge
onto it.

Remember the resolver flattens each issue to `{ message, type: '' }` and drops
`code`/`params`/`origin`. The discriminant therefore must ride in the message as
a string-literal token attached via the options object `{ error: TOKEN }`
(format `'err.<field>.<reason>'`). After the resolver,
`fieldState.error.message === TOKEN`. The token-to-Lingui bridge and the
exhaustive `matchFieldError` switch live in declaratify-ts — this facet only
asserts the tokens originate in the schema, never in `t\`\``.

## Zod Mini uses functional checks

Zod Mini does not expose the full method-heavy Zod Classic API. Do not review a
Mini schema as if `.email()`, `.min()`, or `.refine()` should chain from every
builder.

What correct Zod Mini looks like:

- `z.email({ error: TOKEN })` — the validator is a standalone factory taking the
  options object, not `z.string().email(...)`.
- inside `.check(...)`: `z.length(12, { error: TOKEN })` — length and kindred
  checks are passed to `.check()`, not chained.
- a custom refinement pushes ctx.issues.push, not v3's ctx.addIssue —
  `ctx.issues.push({ code: 'custom', message: TOKEN, path })`. Any
  `ctx.addIssue(...)` in a Zod Mini schema is a v3 carry-over and a finding.

Flag these v3 carry-overs when you see them in a Zod Mini schema: chained
methods that do not exist and `ctx.addIssue` calls. Prefer the options object
`{ error: TOKEN }` as the local stable-token convention. Keep token values and
field shapes intact.
