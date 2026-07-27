# declaratify

An agent skill family for reviewing and refactoring TypeScript/JavaScript
applications toward declarative, intent-revealing code.

The root `declaratify` skill names the intent and routes each finding to the
architectural layer that owns it. The focused skills then apply their own
runtime, compatibility, and boundary checks instead of treating declarativity as
a style ritual.

## Skill family

| Skill | Owns |
| --- | --- |
| [`declaratify`](skills/declaratify/SKILL.md) | Root orchestration and cross-layer routing |
| [`declaratify-ts`](skills/declaratify-ts/SKILL.md) | TypeScript/JavaScript names, control flow, errors, types, mutation, and cost-aware rewrites |
| [`declaratify-schema`](skills/declaratify-schema/SKILL.md) | Runtime validation boundaries, input/output contracts, validator selection, and Standard Schema interoperability |
| [`declaratify-react`](skills/declaratify-react/SKILL.md) | Thin React UI, component shape, hooks, props, state, and effects |
| [`declaratify-effector`](skills/declaratify-effector/SKILL.md) | Effector app models, factories, reactive graphs, wires, and external integrations |
| [`declaratify-tanstack`](skills/declaratify-tanstack/SKILL.md) | TanStack Router/Query route, search, options, mutation, and cache contracts |
| [`declaratify-form`](skills/declaratify-form/SKILL.md) | Form aggregates, validation schemas, error tokens, field seams, and submit gates |

Each directory is a self-contained skill rooted at `SKILL.md`. Supporting
checklists, facet guides, sources, and eval cases stay beside the skill that owns
them.

## Install

Clone the repository, then copy or symlink the directories under `skills/` into
the skills directory used by your agent host. Install the complete family so the
root orchestrator can route work to every focused skill.

For Claude Code:

```bash
git clone https://github.com/ggkguelensan/declaratify.git ~/.claude/declaratify
mkdir -p ~/.claude/skills
for skill in ~/.claude/declaratify/skills/declaratify*; do
  ln -sfn "$skill" ~/.claude/skills/"$(basename "$skill")"
done
```

Then ask the agent to `declaratify` a review or refactor. You can also invoke a
focused skill directly when the owning layer is already known.

## License

MIT — see [LICENSE](LICENSE).
