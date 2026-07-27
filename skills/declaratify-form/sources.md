# Sources

This skill is Ticketon-owned guidance for the afisha form aggregate. It is shaped
by the local `declaratify` skill, the afisha forms-unification initiative, and
these library references; claims are adapted, not copied as product identity.

## Local sources

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — intent-first, facet-routed
  review shape and cost-aware rewrite discipline.
- Marketplace skill-author guidance — small hub, progressive disclosure, single
  ownership, validation before ship.
- Forms-unification initiative FTP-4635 (epic FTP-4638) — unify every afisha form
  on React Hook Form + zod/v4-mini + the standard-schema resolver +
  code-token to matcher to Lingui; the two decoupled gates and the closed-token
  error model; the shared `@afisha/forms` package with useValidatedForm and the
  createFormKit per-app factory.

## Library references

- React Hook Form — form state ownership, mode/reValidateMode, useWatch,
  form.setError, useFieldArray, and the resolver contract.
  https://react-hook-form.com
- zod v4-mini — the tree-shakeable schema API chosen for bundle size
  (`import * as z from 'zod/v4-mini'`): non-chainable `.check(...)`, the
  `{ error }` options object on `z.email`/`z.length`, and `ctx.issues.push` for
  custom refinements (v4-mini) rather than v3's `ctx.addIssue`.
  https://zod.dev
- @hookform/resolvers, standard-schema — `standardSchemaResolver` binds a
  Standard Schema validator (zod-mini) to React Hook Form and flattens each issue
  to `{ message, type }`, dropping code, params, and origin — the reason the
  discriminant must ride inside the message as a code-token.
  https://github.com/react-hook-form/resolvers
- Standard Schema — the validation interface the resolver consumes.
  https://standardschema.dev
- Lingui — `t` / `Trans` macros and runtime-reactive catalogs that re-translate
  on locale change; the target of the code-token bridge.
  https://lingui.dev
