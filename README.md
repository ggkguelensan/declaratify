# declaratify

[English](README.md) · [Русский](README.ru.md)

`declaratify` is a family of agent skills for reviewing and refactoring
TypeScript/JavaScript applications toward self-describing code with explicit
responsibility boundaries.

The family does not apply a universal style recipe. It first states what the
code is trying to express, routes each finding to the layer that owns the
decision, and only then selects a rewrite or concrete tool.

## Core idea

```text
intent
  → responsibility owner
  → interface and seam
  → implementation/tool decision
  → cost and runtime checks
```

For example, a React component that validates an API response, decides whether
checkout may continue, writes to Effector, and invalidates a query does not have
one "React problem." The findings belong to different owners:

- the runtime input contract belongs to `declaratify-schema`;
- route identity, URL state, and transition behavior belong to
  `declaratify-navigation`;
- the business workflow belongs to the app-model owner;
- cache lifecycle belongs to `declaratify-tanstack`;
- rendering and event adaptation belong to `declaratify-react`;
- local language mechanics belong to `declaratify-ts`.

The root skill keeps the final review unified after routing those findings.

## Included skills

| Skill | Use it for |
| --- | --- |
| [`declaratify`](skills/declaratify/SKILL.md) | Root orchestration, intent discovery, cross-layer routing, and one unified decision report |
| [`declaratify-ts`](skills/declaratify-ts/SKILL.md) | Names, types, control flow, errors as data, mutation, comments, and cost-aware TS/JS rewrites |
| [`declaratify-schema`](skills/declaratify-schema/SKILL.md) | Runtime trust boundaries, input/output contracts, Zod Mini/Zod/Valibot/ArkType selection, and Standard Schema interoperability |
| [`declaratify-navigation`](skills/declaratify-navigation/SKILL.md) | Route identity, public URL state, links, redirects, guards, navigation lifecycle, history, and router selection |
| [`declaratify-react`](skills/declaratify-react/SKILL.md) | Thin React UI, component and JSX shape, hooks, effects, props, and adapter boundaries |
| [`declaratify-effector`](skills/declaratify-effector/SKILL.md) | Effector app models, factories, reactive graphs, wires, Gates, and external-system orchestration |
| [`declaratify-tanstack`](skills/declaratify-tanstack/SKILL.md) | TanStack Router/Query adapter mechanics, options factories, query keys, mutations, and cache lifecycle |
| [`declaratify-form`](skills/declaratify-form/SKILL.md) | Form aggregates, React Hook Form lifecycle, schema integration, stable error tokens, field seams, and submit gates |

Each directory is a self-contained skill rooted at `SKILL.md`. Supporting facet
guides, checklists, primary sources, and eval cases live beside the skill that
owns them.

## Which skill should I use?

Use the root `declaratify` skill when:

- the request crosses more than one architectural layer;
- the code is confusing but the owner of the problem is not yet clear;
- a refactor may move responsibility between modules;
- you want one review instead of separate framework-specific reports.

Use a focused skill directly when the owner is already known:

```text
Use declaratify-ts to review mutation and error handling in this parser.
```

```text
Use declaratify-schema to design the input/output contract for this API
response and choose a client-safe validator.
```

```text
Use declaratify-navigation to design the URL contract, redirect behavior, and
router-independent lifecycle for this checkout route.
```

```text
Use declaratify-react to remove business decisions from this component while
preserving render behavior.
```

```text
Use declaratify-effector to review this model factory and external integration
graph.
```

```text
Use declaratify-tanstack to review query keys, options factories, and
invalidation.
```

```text
Use declaratify-form to separate form submittability from field-error display.
```

## How a root review works

The root skill follows this sequence:

1. **Name the intent.** Describe the domain, UI, data, or workflow sentence the
   code should express.
2. **Classify each finding.** Route it to language mechanics, runtime schema,
   navigation/URL lifecycle, React UI, Effector app model, TanStack
   adapter/cache, or form aggregate.
3. **Assign the seam.** Separate the decision owner from the adapter that
   connects it to another layer.
4. **Consult focused guidance.** Load only the facet files relevant to the
   finding.
5. **Evaluate the rewrite.** Preserve compatibility, runtime behavior,
   allocation cost, render semantics, reactive semantics, and cache semantics.
6. **Produce one report.** Return intent, routing, decisions, and relevant
   cost/runtime notes.

Typical root prompt:

```text
Use declaratify to review this feature end to end. Name the intent, route each
finding to its owning skill, identify misplaced responsibilities, and propose
only rewrites that preserve runtime behavior.
```

## Example

Given this shape:

```text
React component
  → parses an unknown response
  → checks whether the user may purchase
  → starts an Effector effect
  → invalidates a TanStack Query key
  → navigates from an Effect after success
  → renders checkout state
```

A declaratify review should produce a routing decision similar to:

| Finding | Owner | Decision |
| --- | --- | --- |
| Unknown response is trusted without parsing | `declaratify-schema` | Introduce one runtime schema at the transport trust boundary |
| Purchase permission is calculated in JSX | app-model/business owner | Move the domain decision behind an explicit interface |
| Component starts and coordinates the whole workflow | `declaratify-effector` | Let the model own orchestration; keep React as an event adapter |
| Query key is assembled inline | `declaratify-tanstack` | Move it into the query-options/key contract |
| An Effect watches success and navigates | `declaratify-navigation` | Trigger one explicit transition from the successful command outcome |
| JSX has nested mechanical branching | `declaratify-react` + `declaratify-ts` | Extract a named presentation decision after ownership is fixed |

## Schema policy

`declaratify-schema` is library-agnostic at the responsibility level. Zod,
Valibot, and ArkType are implementation adapters.

When Zod is selected:

- use Zod 4 Mini via `import * as z from "zod/mini"` by default in browser or
  isomorphic modules;
- require an explicit compatibility, migration, DX, or measured bundle reason
  to keep regular Zod in a client bundle;
- allow regular Zod 4 in server-only application code when bundle cost is
  immaterial;
- use `zod/v4/core` in libraries that must support both Zod Classic and Mini;
- prefer a `StandardSchemaV1` interface when a consumer should accept different
  schema vendors.

The form owns when validation runs and how issues are displayed.
`declaratify-schema` owns what the schema accepts, returns, and reports.

## Install

Install the complete family so the root skill can route findings to every
focused owner.

For an agent host that discovers skill folders containing `SKILL.md`, clone the
repository and link each skill directory into the host's skills directory.

Claude Code example:

```bash
git clone https://github.com/ggkguelensan/declaratify.git ~/.claude/declaratify
mkdir -p ~/.claude/skills

for skill in ~/.claude/declaratify/skills/declaratify*; do
  ln -sfn "$skill" ~/.claude/skills/"$(basename "$skill")"
done
```

To update:

```bash
git -C ~/.claude/declaratify pull --ff-only
```

Restart or reload the agent host if it does not discover updated skills
automatically.

## Recommended working pattern

1. Install the full family.
2. Start with `declaratify` for unfamiliar or cross-layer code.
3. Invoke a focused skill directly for a narrow follow-up.
4. Read the proposed ownership decision before accepting code changes.
5. Require a concrete runtime or cost note when a rewrite affects bundles,
   rendering, reactive graphs, or cache lifecycle.
6. Apply only accepted rewrites and verify them through the repository's normal
   tests and type checks.

The skills provide review and refactoring judgment. They do not replace project
tests, runtime measurements, framework documentation, or domain-owner approval.

## Repository layout

```text
.
├── README.md
├── README.ru.md
├── LICENSE
└── skills/
    ├── declaratify/
    ├── declaratify-ts/
    ├── declaratify-schema/
    ├── declaratify-navigation/
    ├── declaratify-react/
    ├── declaratify-effector/
    ├── declaratify-tanstack/
    └── declaratify-form/
```

## License

MIT — see [LICENSE](LICENSE).
