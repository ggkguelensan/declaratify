# Field decomposition

In this architecture React Hook Form owns the form aggregate, one runtime schema
owns validation truth, and two decoupled gates own submittability and error
display. The schema's input/output contract and adapter choice route to
`declaratify-schema`; this facet governs how form invariants get packaged into
components. The rule: the gates are enforced **by construction** inside bound
field and submit components, not re-implemented at every call site. Review for
hand-rolled repetition of gate wiring, and for the opposite failure — a
config-driven form interpreter that tries to erase the JSX.

## Bound field components

Look for the same four-part wiring copy-pasted per field: a `FormField`, a `FormItem`, a `FormControl`, an `Input`, a `FieldErrorText`, plus a `variant` ternary keyed off `fieldState.error`. That repetition is the smell. Collapse it: a bound TextField wires FormField -> FormItem -> FormControl -> Input -> FieldErrorText and sets variant={fieldState.error ? 'error' : 'primary'}, centralizing Gate 2 by construction. Gate 2 (a field shows its error via presence of `fieldState.error`, onBlur then eager once dirty) then lives in exactly one place; a call site cannot forget the ternary or wire the wrong variant.

Do the same for submit: a SubmitButton centralizes Gate 1 with aria-disabled and onClick preventDefault + trigger — it reads `isSubmittable` (the eager whole-form `schema.safeParse(useWatch({ control })).success`), renders `aria-disabled` rather than native `disabled`, and on a click while invalid runs `e.preventDefault()` + `form.trigger()` to reveal every error at once. Flag any button gated on `formState.isValid` (lazy under `mode:'onBlur'`, freezes grey) or any button using native `disabled` / `pointer-events:none` — those bypass the trigger-on-click reveal.

Keep the two gates decoupled: the button may be disabled while no field shows an error yet, and a field may show an error while the button is enabled. `TextField` owns Gate 2, `SubmitButton` owns Gate 1; neither reaches into the other.

## The form-kit factory

The bound components are not written once and imported everywhere — different applications may ship different `Input`, `Button`, and `FormItem` atoms. So the invariant wiring must be parameterized over the UI, not forked per application. `createFormKit` injects application-specific UI atoms so the invariant logic lives once and the UI stays local: a `createFormKit({ Input, Button, FormItem, ... })` factory in a shared forms module returns the application's bound `TextField` / `SubmitButton`, closing over those atoms while the gate logic stays single-sourced.

Review for drift here: two applications that each re-derive the Gate 1 `safeParse` guard or the Gate 2 variant ternary are a bug even if they currently agree. Route both through `createFormKit`. The application-agnostic pieces — the `FieldErrorCode` union, `matchFieldError`, `FieldErrorText`, and `useValidatedForm` — stay in the shared forms module unparameterized; only the visual atoms are injected. If you find gate logic living inside an application-specific UI package, that is the thing to lift back into the factory.

## Rejected: fields-as-data

A recurring temptation is to describe the form as data and let a generic renderer walk it. REJECTED: a config-driven AutoForm interpreting fields=[{name,type}]. Do not accept this refactor, and if you see it, unwind it. Three reasons, each fatal on its own:

- it breaks the Lingui macro because placeholders must evaluate in render scope — a `t\`\`` label or placeholder in a config array is evaluated outside the render tree, so the macro cannot extract it and it never re-translates on locale change.
- it loses Path<T> type-safety — a `name` string in a config object is not checked against the form's field paths, so renames and typos pass the compiler.
- it collapses on dynamic field arrays via `useFieldArray`, wizard steps, and mode-switch conditional fields — the hard forms are exactly the ones a flat `fields=[]` cannot express, and the interpreter grows special cases until it is worse than the JSX it replaced.

The affirmed direction is the inverse: field components stay JSX composition with a thin escape hatch back to raw FormField. Compose bound `TextField`s in real JSX for the common case; when a field needs bespoke layout or a non-standard control, drop to a raw `FormField` render-prop and wire it by hand. Keep the escape hatch thin — it is for the exceptional field, not a second way to build every form.
