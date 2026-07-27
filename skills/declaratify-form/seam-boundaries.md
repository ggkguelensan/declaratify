# Seam boundaries

Use this file when a form finding smells like it belongs to another declaratify
sibling. State the non-overlap seams out loud so a form finding that is really a
render, a type, a query, or an app-model finding is **routed**, not re-owned
here. The rule of thumb: this skill owns the form *aggregate* — validation
policy, the token pipeline, the two gates, the RHF wiring — and nothing past its
edges.

In this architecture React Hook Form owns the form aggregate: mode `'onBlur'`
plus `reValidateMode: 'onChange'`, one runtime schema as validation truth, the
resolver binding, the `FieldErrorCode` token union with its `matchFieldError`
never-guard, and the two decoupled gates (`isSubmittable` safeParse, per-field
`fieldState.error`). When a finding touches something *adjacent* to that
aggregate but not the aggregate itself, route it.

## What routes out

Look for findings that are being re-owned here when they belong to a sibling.
Each must change owner, not be re-solved inside the form skill:

- **runtime schema contracts route to declaratify-schema** — accepted input,
  trusted output, transforms, issue shape, Zod Mini/Zod/Valibot/ArkType choice,
  and Standard Schema interoperability. This skill owns validation timing and
  how schema issues enter the form aggregate.

- **field render shape and the raw input affordance route to declaratify-react** —
  how a field renders, the container/presenter split, extraction of a
  `TextField<T>` into `FormField → FormItem → FormControl → Input →
  FieldErrorText`, placeholder markup, and the `Input`/`Button` atoms injected
  through `createFormKit`. This skill decides *variant on error* as validation
  policy; the JSX composition and the input affordance are React's.

- **the FieldErrorCode union, the never-guard, and errors-as-data mechanics route to declaratify-ts via the declaratify router** — the closed
  `'err.<field>.<reason>'` literal union, the exhaustive `switch` with a
  `never` default (never a `Record<>` lookup), and the type-level guarantee that
  every token maps. The form skill *uses* the union to gate i18n; the type
  machinery itself is a declaratify-ts concern, reached through the router.

- **the mutation or query that produces a server error routes to declaratify-tanstack** — server-write mutation options, the query cache, and
  the shape of the backend error payload. This skill owns only the
  `mapBackendError(err) → FieldErrorCode → form.setError(field, { message:
  TOKEN })` adapter that lands a server error in the *same*
  `matchFieldError → FieldErrorText` pipeline. Where that error is *produced* is
  not the form's boundary.

- **submit-adjacent app-model orchestration routes to declaratify-effector** —
  analytics fired on submit, session context, and genuinely reactive app-model
  wiring around the submit event. If it is a reactive effect that outlives the
  form, it is an Effector unit, synced via a Gate, not a form concern.

## What stays here

These are the aggregate. Do not route them out; if they leaked into a sibling,
pull them back:

- **the form state machine itself stays in React Hook Form and never moves to Effector** — the register/validate/dirty/touched lifecycle, resolver binding,
  and `form.trigger()` are RHF. Submit-adjacent app-model may be reactive; the
  form machine is not, and must never be reimplemented as Effector stores.

- **this skill owns form-validation policy; declaratify-schema owns the runtime
  contract** — when validation runs, how `{ error: TOKEN }` enters the form,
  the token→Lingui bridge, and the two gates (`isSubmittable` via eager
  whole-form safe parsing, per-field `fieldState.error` display) remain here.
  Accepted input, trusted output, and the validator adapter do not.

- the `mapBackendError → setError` adapter (the seam *into* the pipeline, not the
  mutation behind it), the `useValidatedForm(schema, opts)` binding, and
  `createFormKit`'s invariant logic (as distinct from the per-app UI atoms it
  injects) all stay in a shared forms module.

When in doubt, ask what the finding is *about*: the input the user sees →
declaratify-react; the runtime contract → declaratify-schema; the token type →
declaratify-ts; the server call → declaratify-tanstack; the reactive app-model →
declaratify-effector; validation timing and the form aggregate → here.
