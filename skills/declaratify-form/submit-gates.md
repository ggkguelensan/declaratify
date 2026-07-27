# Submit gates

Use this file when reviewing a form's submit control and its field errors. In
this architecture react-hook-form owns the form aggregate, and a submit control
is driven by two separate derivations — not one. Keep them separate.

## Two decoupled gates

A form answers two different questions, from two different sources:

- Can this form be submitted right now? (whole-form, eager)
- Should this field show its error right now? (per-field, blur-then-eager)

Gate 1 and Gate 2 are decoupled. They read different state, fire at different
times, and must not be collapsed into one boolean. Look for code that answers
both from a single `formState.isValid` or a single `errors` object and gates the
button on the same signal that paints the field — that is the smell. Both shapes
are correct:
the button may be disabled while no error shows, and a field may show an error while the button is enabled.
A reviewer who "fixes" the mismatch is re-coupling the gates.

## Gate 1 submittability

Gate 1 decides whether the pay/submit button is enabled. Its truth is eager and
whole-form:
submittability comes from schema.safeParse(useWatch({ control })).success.
Derive it in `useValidatedForm` and name it descriptively — it is
named isSubmittable in core and isPayable in checkout
(a checkout alias over the same value). Do NOT gate on
not formState.isValid, which is lazy under onBlur and freezes the button grey:
under `mode:'onBlur'` a valid but untouched form never flips `isValid` true, so
the button stays dead.

What to look for:

- button `disabled={!formState.isValid}` or `disabled={!isDirty || ...}` — replace
  with the eager `safeParse` derivation.
- submittability recomputed inline in the component instead of coming from
  `useValidatedForm` — pull it into the hook.

Keep: the eager `useWatch` + `safeParse` read. It ignores touched/dirty by design.

## Gate 2 error display

Gate 2 decides whether a single field paints its error. Per field,
a field shows its error via presence of fieldState.error — nothing more. Under
`mode:'onBlur'` + `reValidateMode:'onChange'` RHF already schedules this: quiet
until blur, then eager once the field is dirty. Read `fieldState.error` and drive
`variant={fieldState.error ? 'error' : 'primary'}` plus the `FieldErrorText`. The
message is the code-token; `matchFieldError` bridges it to Lingui.

What to look for:

- a `useState` mirroring "show error for field X" — delete it; presence of
  `fieldState.error` is the state.
- error visibility keyed off form-level `isValid` or off submit count instead of
  the field's own `fieldState.error`.

A bound `TextField<T>` centralizes Gate 2 by construction; prefer routing new
fields through it rather than re-wiring `fieldState.error` at each call site.

## aria-disabled, not disabled

The submit control stays reachable:
the button is aria-disabled, not native disabled — no native `disabled`, no
`pointer-events:none`. A natively disabled button eats the click, so the user
gets no feedback about WHY they cannot pay. Instead, when submittable is false
the button is `aria-disabled` and still clickable;
clicking an invalid button calls e.preventDefault() and form.trigger()
to mark every field touched and reveal all errors at once. That is the moment
Gate 2 lights up across the form.

What to look for:

- `<Button disabled={!isSubmittable}>` — swap to `aria-disabled={!isSubmittable}`
  with an `onClick` that `preventDefault()` + `trigger()`s when not submittable,
  then proceeds to submit when it is.
- an `onClick` that early-returns silently on invalid input — it should
  `trigger()` so errors surface, not swallow the intent.

A `SubmitButton` from `createFormKit` centralizes this behavior; keep the
aria-disabled + preventDefault + trigger logic there, once, so every app inherits
it. Server errors set via `form.setError` after submit do NOT feed Gate 1's eager
`safeParse`, so a backend rejection never freezes the button.
