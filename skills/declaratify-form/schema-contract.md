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

Validation truth is a single zod/v4-mini schema — one schema per form, chosen
for bundle size. a single zod/v4-mini schema is the validation truth: if
validation logic is scattered across inline `if`s, per-field validators, or a
second schema, that is a finding. Converge it into the one schema.

Import it as `import * as z from 'zod/v4-mini'`. A `import { z } from 'zod'` or
a full-`zod` import in a form module is drift — flag it.

Bake no i18n into the schema. No `t\`\`` inside the schema (that string is
non-reactive and will not re-translate on locale change). The schema carries
code-tokens only; Lingui renders text downstream.

## Resolver wiring

Wire the schema into RHF with standardSchemaResolver from @hookform/resolvers/standard-schema, not zodResolver. `zodResolver` is
incompatible with v4-mini — seeing it paired with a v4-mini schema is a
guaranteed finding, replace it.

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

## v4-mini is not chainable

zod/v4-mini is not chainable. This is the API trap that separates v4-mini from
v3 and from full v4. Do not review a v4-mini schema as if `.email()`,
`.min()`, `.refine()` chain off a builder — they do not.

What correct v4-mini looks like:

- `z.email({ error: TOKEN })` — the validator is a standalone factory taking the
  options object, not `z.string().email(...)`.
- inside `.check(...)`: `z.length(12, { error: TOKEN })` — length and kindred
  checks are passed to `.check()`, not chained.
- a custom refinement pushes ctx.issues.push, not v3's ctx.addIssue —
  `ctx.issues.push({ code: 'custom', message: TOKEN, path })`. Any
  `ctx.addIssue(...)` in a v4-mini schema is a v3 carry-over and a finding.

Flag these v3 carry-overs when you see them in a v4-mini schema: chained methods
that no longer exist, `ctx.addIssue` calls, `zodResolver`, and messages passed as
bare strings instead of `{ error: TOKEN }`. Each is a finding; the fix keeps the
token values and the field shapes intact.
