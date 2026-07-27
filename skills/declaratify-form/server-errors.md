# Server errors

Use this file when a form surfaces a failure that came back from the backend — a
mutation rejection, a 4xx with a field-level reason, or a resource-update conflict.

In this architecture react-hook-form owns the form aggregate and the closed
`FieldErrorCode` union is the single discriminant between validation and i18n. A
server error is not a second error system bolted onto the side of the form; it is
one more `FieldErrorCode` that happens to originate on the wire. Review server-error
handling against that invariant, not against whatever ad-hoc rendering the code grew.

## Map backend errors to tokens

A backend failure arrives as an untyped transport shape (status, code, params). It
is not renderable and it is not a token yet. Require an adapter:
`mapBackendError(err) returns a FieldErrorCode token` — the same `'err.<field>.<reason>'`
string-literal that the zod/mini schema attaches via `{ error: TOKEN }`.

What to look for:

- a `switch` / mapping that narrows the transport error to a member of the closed
  `FieldErrorCode` union — never a free-form string, never the backend's own message
  passed straight through;
- an unmapped case that falls to a generic token (e.g. `'err.form.unknown'`), not to
  a raw `err.message` leaking English/Russian server prose into the UI;
- the mapping living in the form adapter layer, not inside the mutation. The
  mutation/query that PRODUCES the error is declaratify-tanstack's concern;
  declaratify-form owns only the `error -> token` adapter and everything downstream.

If `mapBackendError` returns anything other than a `FieldErrorCode`, the error has
escaped the union and `matchFieldError`'s exhaustive switch can no longer see it.

## Inject through setError

Once mapped, the token must re-enter the form the same way a validation error does.
The token is `injected into RHF via form.setError(field, { message: TOKEN })`, so
`fieldState.error.message === TOKEN` exactly as it would after the resolver. From
there it `flows the same matchFieldError -> FieldErrorText pipeline` — the bound
`TextField<T>` reads `fieldState.error`, flips `variant` to `'error'`, and renders the
Lingui descriptor. No new rendering path, no second matcher, no bespoke error banner.

What to look for:

- `form.setError(field, { message: token })` with `field` a typed `Path<T>`, so the
  error lands on the actual field and Gate 2 lights up by construction;
- a form-level fallback (`setError('root', …)` or an equivalent root key) for errors
  that belong to no single field — still a token, still through `setError`;
- the message being the raw token, NOT a pre-translated `t\`\`` string. Translation
  stays in `matchFieldError` so it re-translates reactively on locale change.

## Not a side-channel

The failure mode this facet exists to kill: a parallel error store. Reject
`not a side-channel useState(apiError)` — and reject its cousins (a zustand slice, an
effector `$apiError`, a prop threaded down beside `fieldState`). A side channel
forks the render path, duplicates the token->Lingui bridge, and drifts out of sync
with RHF's own error state.

It also matters *when* the server error exists relative to the gates. A server error
is set AFTER submit and does NOT participate in Gate 1's eager
`schema.safeParse(useWatch(...))`. Because
it is set after submit and does not participate in Gate-1's eager safeParse, so a server error never freezes the button —
the pay/submit control stays enabled after a rejection, letting the user correct and
resubmit. A side-channel `apiError` wired into the disabled predicate would do the
opposite: reject once, grey the button, dead form.

What must change:

- delete any `useState`/store holding API errors; route through `setError`;
- confirm the Gate-1 predicate reads only `schema.safeParse` of watched values —
  never the server-error state;
- confirm the server error clears on the next edit (RHF clears a field's error on
  successful re-validation under `reValidateMode:'onChange'`), so a fixed field drops
  its stale server token without manual bookkeeping.

What to keep:

- `mapBackendError` as the one seam from transport to token;
- one union, one `matchFieldError`, one `FieldErrorText` — server and client errors
  indistinguishable downstream.
