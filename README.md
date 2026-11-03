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
an operation may continue, writes to Effector, and invalidates a query does not
have one "React problem." The findings belong to different owners:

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
| [`declaratify-playwright-behavioral-specs`](skills/declaratify-playwright-behavioral-specs/SKILL.md) | Declarative Playwright user journeys, deep POM composition, semantic locators, synthetic contracts, async behavior, responsive projects, and visual evidence |
| [`setup-declaratify-skills`](skills/setup-declaratify-skills/SKILL.md) | Safe installation, updates, legacy migration, host detection, and user/project scope selection |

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
Use setup-declaratify-skills to inspect this agent environment and safely
install or update the complete declaratify family.
```

```text
Use declaratify-ts to review mutation and error handling in this parser.
```

```text
Use declaratify-schema to design the input/output contract for this API
response and choose a client-safe validator.
```

```text
Use declaratify-navigation to design the URL contract, redirect behavior, and
router-independent lifecycle for this settings route.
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

```text
Use declaratify-playwright-behavioral-specs to make this Playwright journey read
top to bottom while hiding DOM, transport, timing, and responsive mechanics
behind reusable interfaces.
```

## TypeScript and JavaScript: `declaratify-ts`

Use [`declaratify-ts`](skills/declaratify-ts/SKILL.md) when you can follow the
syntax but still have to reconstruct what the code means. It reviews local
TS/JS decisions: how names describe the domain, how data moves, where state
changes, and how callers discover success or failure.

The starting point is a plain-language sentence such as “build route
registrations, then register them.” The resulting code should make that intent
visible:

```ts
const registrations = buildRouteRegistrations(config);
registerRoutes(router, registrations);
```

Here, the first function derives data; the second owns the side effect. The
skill can keep a loop, `push`, or `Map.set` inside the appropriate function
when that is the clearest and cheapest implementation.

| Area | What the review looks for |
| --- | --- |
| Names | Domain names, predicates such as `canPublish`, and commands that reveal their side effects |
| Mutation and control flow | Private construction, necessary state changes, named skip predicates, and clear guards |
| Failure | Recoverable outcomes visible in a type, early returns, and exception conversion at the IO boundary |
| Types | Explicit public and domain contracts, inferred local values, and alternatives to avoidable casts |
| Comments | Explanations of why, invariants, and legal requirements; removal of comments that merely restate code |
| Cost and compatibility | Time, memory, branches, allocations, runtime behavior, and support for newly introduced APIs |

A rewrite must be no worse on the expected path unless you explicitly accept
a tradeoff. For example, repeatedly spreading a growing accumulator can turn
linear construction into quadratic copying; a `filter().map()` chain may add
an intermediate array. Clear local mutation can be the better result.

Recoverable domain failures can use a small native `Result<T, E>` union and an
early return. Existing framework outcomes, such as `safeParse` results, are
consumed directly. Exceptions remain appropriate for programmer bugs and
broken invariants.

Try it with:

```text
Use declaratify-ts to review this function. State its domain intent, review
names, mutation, control flow, errors, types, and comments, and explain which
changes to rewrite, isolate, or keep. Include cost and runtime notes where
they affect the decision.
```

The report gives the intent, findings grouped by their owning facet, a
**rewrite / isolate / keep** decision with its reason, and relevant cost notes.
For problems spanning UI, business orchestration, schemas, or cache ownership,
start with the root `declaratify` skill so each finding reaches its owner.

## How a root review works

The root skill follows this sequence:

1. **Name the intent.** Describe the domain, UI, data, or workflow sentence the
   code should express.
2. **Classify each finding.** Route it to language mechanics, runtime schema,
   navigation/URL lifecycle, React UI, Effector app model, TanStack
   adapter/cache, form aggregate, or Playwright behavioral specification.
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
  → checks whether the operation may continue
  → starts an Effector effect
  → invalidates a TanStack Query key
  → navigates from an Effect after success
  → renders workflow state
```

A declaratify review should produce a routing decision similar to:

| Finding | Owner | Decision |
| --- | --- | --- |
| Unknown response is trusted without parsing | `declaratify-schema` | Introduce one runtime schema at the transport trust boundary |
| Operation eligibility is calculated in JSX | app-model/business owner | Move the domain decision behind an explicit interface |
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
focused owner. The recommended method is the adaptive setup skill: it detects
the active agent host, available native managers, existing installations, and
user/project scope before proposing any writes.

### Adaptive installation

Paste this prompt into the agent you want to configure:

```text
Fetch and follow the setup skill at:
https://raw.githubusercontent.com/ggkguelensan/declaratify/main/skills/setup-declaratify-skills/SKILL.md

Inspect my current agent environment, existing declaratify installations, and
available user/project scopes. Show the exact installation or migration plan
and ask for confirmation before changing files, installing a plugin, cloning,
moving, copying, or linking anything.
```

The setup skill prefers a host-native plugin or extension, uses the portable
Agent Skills convention when the host supports it, and falls back to a
confirmed client-specific skills directory. It never force-links over an
existing directory and never edits a plugin cache directly.

### Native and portable options

| Host | Preferred mechanism | Portable fallback |
| --- | --- | --- |
| Codex CLI / Codex app | Repository marketplace plus `.codex-plugin/plugin.json` | User `$HOME/.agents/skills` or repository `.agents/skills` |
| Claude Code | GitHub marketplace plus `.claude-plugin/marketplace.json` | User or project `.claude/skills` |
| Gemini CLI | Native skills link/install flow | User `$HOME/.agents/skills` or workspace `.agents/skills` |
| Cursor | Compatible plugin marketplace when available | Confirmed `.agents/skills` or `.cursor/skills` discovery |
| Other Agent Skills clients | Documented native manager | Confirmed `.agents/skills` discovery |

Claude Code can install the repository directly:

```text
/plugin marketplace add ggkguelensan/declaratify
/plugin install declaratify@declaratify
/reload-plugins
```

For a local Codex checkout:

```bash
codex plugin marketplace add <checkout-path>
codex plugin add declaratify@declaratify
```

For Gemini CLI after cloning the repository:

```text
/skills link <checkout-path>/skills --scope user
/skills reload
/skills list
```

Use `--scope workspace` instead when the installation should belong to the
current repository. The adaptive setup skill verifies both the filesystem and
the host's discovered catalog after installation.

### Updates and legacy installs

Update a clean source checkout with `git pull --ff-only`, or use the selected
host's plugin/extension update mechanism. If the checkout has local changes,
the setup skill stops and reports them.

Older installations may have cloned the repository directly into one
`declaratify` skill directory. Migrate those installations before updating:
the current family stores every skill under `skills/<name>/SKILL.md`. Do not
use `ln -sfn` against the old directory; on common systems that can create a
nested `declaratify/declaratify` link instead of replacing it.

See the complete [adaptive setup workflow](skills/setup-declaratify-skills/SKILL.md)
for discovery, confirmation, migration, rollback, and verification rules.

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

## Validate the repository

The repository validation suite has no package dependencies:

```bash
npm test
```

It checks the published family, skill frontmatter, local Markdown links, plugin
metadata, bilingual README coverage, and the installer's safety contract.

## Repository layout

```text
.
├── .agents/plugins/marketplace.json
├── .claude-plugin/
├── .codex-plugin/plugin.json
├── .cursor-plugin/plugin.json
├── README.md
├── README.ru.md
├── LICENSE
├── package.json
├── tests/
└── skills/
    ├── declaratify/
    ├── declaratify-ts/
    ├── declaratify-schema/
    ├── declaratify-navigation/
    ├── declaratify-react/
    ├── declaratify-effector/
    ├── declaratify-tanstack/
    ├── declaratify-form/
    ├── declaratify-playwright-behavioral-specs/
    └── setup-declaratify-skills/
```

## License

MIT — see [LICENSE](LICENSE).
