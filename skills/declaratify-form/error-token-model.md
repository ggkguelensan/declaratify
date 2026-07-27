# Error token model

Use this file when reviewing how an afisha form carries validation failure from a
zod/v4-mini schema to rendered, translated field text. In this architecture the
form aggregate is owned by react-hook-form and validation truth is a single
`zod/v4-mini` schema read through `standardSchemaResolver`. That resolver is
lossy, and the loss is load-bearing: it dictates the entire error shape below.

## Why tokens

The resolver is not a passthrough. It collapses zod's rich issue objects on the
way into RHF:
the standard-schema resolver flattens each issue to { message, type: '' } and drops code, params, and origin.
Only `message` survives to `fieldState.error`.

What to look for in review:

- any code that reads `error.code`, `error.params`, or `error.type` after the
  resolver — it reads a field the resolver already erased, and is silently dead;
- any assumption that zod's `issue.code` (`'too_small'`, `'invalid_type'`) is
  observable in the component — it is not.

What must change: because `message` is the only channel,
the discriminant must live as a string-literal code-token in the schema message, attached via the options object { error: TOKEN }.
That is the sole surviving carrier of "which failure was this". Do not encode the
reason in prose, in the field name, or in a parallel `useState` — encode it in
the token.

## Token format

Tokens are namespaced string literals, not free text and not sentences. The
token format 'err.<field>.<reason>' — for example `'err.email.required'`,
`'err.password.mismatch'`. The reason segment names the failure, not the UI copy.

Attach the token through zod/v4-mini's options object, since v4-mini is not
chainable:

- built-ins: `z.email({ error: 'err.email.invalid' })`,
  `.check(z.length(12, { error: 'err.iin.length' }))`;
- custom refinements: `ctx.issues.push({ code: 'custom', message: 'err.password.mismatch', path })`
  (v4-mini `ctx.issues.push`, never v3's `ctx.addIssue`).

The invariant a reviewer verifies:
after the resolver, fieldState.error.message === TOKEN.
If `message` holds a human sentence, the schema is baking copy where it should be
emitting a token — flag it.

## Closed union

The set of tokens is not open. FieldErrorCode is a closed union — a
`type FieldErrorCode = 'err.email.required' | 'err.email.invalid' | ...`
enumerating every reason any schema can emit. Every `{ error: TOKEN }` and every
`mapBackendError` output must land inside this union.

What to look for:

- a token string that appears in a schema but not in `FieldErrorCode` — add it
  to the union, do not widen the union to `string`;
- `mapBackendError(err)` returning a bare `string` — its return type is
  `FieldErrorCode`, so a server error injected via
  `form.setError(field, { message: TOKEN })` flows the same pipeline as a client
  error and cannot smuggle an unknown token.

The union is the contract that makes the matcher total. It lives in
`@afisha/forms`; the union-type mechanics themselves route to declaratify-ts.

## Exhaustive matcher

The form-level invariant here is single-bridge: rendering a token is a total
function over the closed union, and exactly one matchFieldError -> Lingui bridge
exists — no token reaches i18n by any other path. That single-bridge policy is
what declaratify-form owns and enforces.

The mechanic that makes the function total — an exhaustive matchFieldError switch with a never-guard default, not a Record lookup — is declaratify-ts's errors-as-data rule, reached through the declaratify router. This facet cedes that mechanic rather than re-prescribing it; the sample below only illustrates the ceded shape, and declaratify-ts owns the rule:

```ts
// Shape owned by declaratify-ts (exhaustive switch + never guard); shown for reference only.
function matchFieldError(code: FieldErrorCode): MessageDescriptor {
  switch (code) {
    case 'err.email.required': return msg`Email is required`;
    case 'err.password.mismatch': return msg`Passwords do not match`;
    // ...every member...
    default: {
      const _never: never = code;
      return _never;
    }
  }
}
```

Whether a `Record<FieldErrorCode, ...>` lookup or a `default: return code`
fallthrough counts as a finding is declaratify-ts's call — route that mechanic
there, do not re-adjudicate it in the form skill. What declaratify-form asserts
is only that the one bridge exists and every rendered token flows through it.

## Lingui is the only i18n path

The matcher returns a Lingui descriptor (a `msg`/`MessageDescriptor`), not a
finished string —
this token-to-Lingui bridge is the only path from validation to i18n.
`FieldErrorText` reads `fieldState.error.message`, runs it through
`matchFieldError`, and renders the descriptor with `t`/`Trans`, so the text
re-translates reactively on locale change.

Two rules a reviewer enforces:

- no t`` is baked into the schema, because that is non-reactive — a macro
  evaluated at module load freezes the string in the locale that was active when
  the schema was constructed, and it never re-translates. The schema emits a
  token; only the matcher and `FieldErrorText` touch Lingui.
- there is no second i18n path. Anything that turns a token into visible text
  goes through `matchFieldError`. A component that maps `error.message` to copy
  inline, or a per-locale `Record` beside the matcher, is a competing bridge —
  collapse it back into the one exhaustive matcher.

Keep: the token in the schema, the closed union, the `never`-guarded switch (its
mechanic owned by declaratify-ts), and `FieldErrorText` as the single consumer.
Everything rendered stays Lingui and re-translates on locale change.
