# Form aggregate checklist

Use this as the final gate before shipping a declaratify-form review or refactor.

## Final gate

- The form intent is written before any rewrite: the fields, the submit
  condition, and the meaning of each failure.
- Form state is owned by React Hook Form with mode `onBlur` and reValidateMode
  `onChange`; it is not mirrored in Effector, zustand, or scattered useState.
- Validation truth is one runtime schema; its input/output contract and adapter
  decision are routed to `declaratify-schema`.
- Client or isomorphic Zod forms default to `zod/mini`, and vendor-neutral form
  bindings prefer the Standard Schema resolver.
- Every validation issue carries a code-token via the options object, because the
  resolver flattens issues and drops code, params, and origin.
- The field-error-code union is closed and matched by an exhaustive matcher with a
  never-guard default, not a Record lookup, and returns a Lingui descriptor.
- No user-facing text is baked into the schema; all messages are Lingui and
  re-translate on locale change.
- Submittability comes from eager whole-form safeParse of watched values, not
  formState.isValid, and the submit control is aria-disabled rather than natively
  disabled.
- The two gates are decoupled: the submit control may be disabled while no error
  shows, and a field may show an error while the control is enabled.
- Field and submit invariants live in bound components from the form-kit factory,
  not re-wired per call site or collapsed into a config-driven AutoForm.
- Server errors map to a code-token and enter through form.setError on the same
  matcher pipeline, never a side-channel useState, and never feed Gate-1
  safeParse.
- General TypeScript, field render, server-mutation, and app-model findings are
  routed to the owning sibling instead of re-owned here.
- A rewrite is accepted only for a contract reason: resolver flattening, gate
  coupling, exhaustiveness, or locale reactivity.
- The report names the facet, ownership decision, and contract note for each
  material finding.
