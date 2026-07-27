---
name: declaratify-form
description: >
  Use when reviewing or refactoring form code so the form aggregate stays
  declarative: React Hook Form owns form state, one zod validation schema is the
  validation truth, the standard-schema resolver preserves error code-tokens
  matched exhaustively to Lingui, and two decoupled submit gates stay
  independent. Trigger on React Hook Form, zod, resolver, field validation,
  form state, submit, field errors, or form refactors.
---

# declaratify-form

## Purpose

`declaratify-form` makes a form read as one declared aggregate instead of
scattered input wiring. In this architecture React Hook Form owns the form
aggregate, a single zod/mini schema is the validation truth, every validation
failure carries a stable code-token bridged to Lingui, and submittability and
error display are two independent gates. The skill steers form code toward that
stack and routes everything that is not the form aggregate out to the owning
sibling.

## Boundary

This skill owns the form-aggregate contract: React-Hook-Form-owned form state,
how the runtime schema is wired through the standard-schema resolver, the closed
field-error-code union matched exhaustively to Lingui, the two decoupled submit
gates, and the field-component/form-kit decomposition. It does not own the
schema's general input/output contract or validator choice, how a field renders,
generic language mechanics, the mutation that produces a server error, or
reactive app-model orchestration. Route to
[declaratify](../declaratify/SKILL.md) after naming the form seam.

- Runtime schema ownership, Zod Mini/Zod/Valibot/ArkType selection, input/output
  divergence, and Standard Schema interoperability route to
  [declaratify-schema](../declaratify-schema/SKILL.md). This skill owns when the
  form validates and how issues enter the form aggregate.
- Field JSX, component shape, the container/presenter split, and the raw input
  affordance route to [declaratify-react](../declaratify-react/SKILL.md); this
  skill owns validation policy, react owns how the field renders.
- The FieldErrorCode union type, the exhaustive switch with a never-guard, and
  errors-as-data mechanics route to [declaratify-ts](../declaratify-ts/SKILL.md)
  through the declaratify router.
- The mutation or query that produces a server error (order-create options,
  cache, keys) routes to [declaratify-tanstack](../declaratify-tanstack/SKILL.md);
  this skill owns only the error-to-token adapter.
- Submit-adjacent reactive orchestration that is genuinely app-model (analytics
  on submit, session context) routes to
  [declaratify-effector](../declaratify-effector/SKILL.md); the form state
  machine itself stays in React Hook Form and never moves to Effector.

## Core rule

Declare the form aggregate; let React Hook Form drive and Lingui speak.

- Own form state in React Hook Form with mode `onBlur` and reValidateMode
  `onChange`; never mirror it in Effector, zustand, or scattered useState.
- Keep one runtime schema as the validation truth, wired through the
  standard-schema resolver. When Zod is selected for client or isomorphic code,
  default to `zod/mini`.
- Attach a code-token to every validation issue via the options object; after the
  resolver the token is the only discriminant that survives.
- Match the field-error-code union exhaustively with a never-guard matcher into a
  Lingui descriptor; that is the only path from validation to i18n.
- Keep the two gates decoupled: submittability from eager whole-form safeParse,
  error display from per-field error presence.
- Route field render, language mechanics, server mutation, and app-model
  orchestration to the owning sibling.

## Workflow

1. **Name the form job.** Write the one-sentence contract the form expresses:
   the fields, when it may submit, and what each failure means.
2. **Locate the validation truth.** Confirm a single runtime schema wired
   through the standard-schema resolver; route its input/output and adapter
   decision to `declaratify-schema`, and collapse duplicate or imperative
   validation into the owned contract.
3. **Audit the error path.** Every issue must carry a code-token; the union must
   be closed and matched by an exhaustive never-guard matcher into Lingui. No
   user-facing text is baked into the schema.
4. **Split the two gates.** Derive submittability from eager safeParse of watched
   values; keep error display keyed to per-field error presence. Prove they are
   independent.
5. **Check the decomposition.** Field wiring (Gate 2) and submit wiring (Gate 1)
   live in bound components produced by the form-kit factory, not re-implemented
   per call site or collapsed into a config-driven AutoForm.
6. **Trace server errors.** A backend failure maps to a code-token and enters
   through form.setError on the same matcher pipeline, never a side-channel
   useState.
7. **Route the rest and report using the output shape.**

## Output shape

Report exactly:

1. **Form intent** — the aggregate sentence the form should express.
2. **Findings by facet** — each finding and routed file.
3. **Ownership decision** — schema / error-token / gate / form-kit /
   server-adapter / routed-out.
4. **Contract note** — only where resolver flattening, gate coupling,
   exhaustiveness, or locale reactivity affects the decision.

## Facet routing

| Facet | File | Consult when you see |
| --- | --- | --- |
| Schema contract | [schema-contract.md](schema-contract.md) | RHF ownership, zod/mini schema, standard-schema resolver, mode/reValidateMode, safeParse |
| Error token model | [error-token-model.md](error-token-model.md) | code-tokens, FieldErrorCode union, matchFieldError, never-guard, the Lingui bridge |
| Submit gates | [submit-gates.md](submit-gates.md) | isSubmittable/isPayable, aria-disabled, preventDefault + trigger, formState.isValid misuse |
| Field decomposition | [field-decomposition.md](field-decomposition.md) | TextField/SubmitButton, createFormKit factory, per-app UI atoms, config-driven AutoForm |
| Server errors | [server-errors.md](server-errors.md) | mapBackendError, form.setError, side-channel apiError state |
| Seam boundaries | [seam-boundaries.md](seam-boundaries.md) | field render shape, TS mechanics, server mutation/cache, or app-model orchestration crossing in |
| Ship review | [checklist.md](checklist.md) | before reporting or shipping the form refactor |
| Sources | [sources.md](sources.md) | provenance for the form doctrine |
