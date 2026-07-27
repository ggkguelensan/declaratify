# Sources

This skill combines the responsibility boundaries defined by the root
`declaratify` skill with public form, schema, resolver, and localization
references.

## Sibling skill

- [../declaratify/SKILL.md](../declaratify/SKILL.md) — intent-first, facet-routed
  review shape and cost-aware rewrite discipline.

## Library references

- React Hook Form — form state ownership, mode/reValidateMode, useWatch,
  form.setError, useFieldArray, and the resolver contract.
  https://react-hook-form.com
- Zod 4 Mini — the tree-shakeable schema API chosen for bundle size
  (`import * as z from 'zod/mini'`): non-chainable `.check(...)`, the
  `{ error }` options object on `z.email`/`z.length`, and `ctx.issues.push` for
  custom refinements (Zod Mini) rather than v3's `ctx.addIssue`.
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
