# declaratify

A Claude Code / agent skill for reviewing and refactoring TypeScript and
JavaScript toward **declarative, intent-revealing code** — without turning
performance judgment into style ritual.

The goal is code whose names expose intent, whose pure parts compose as readable
text, and whose required mutation is isolated behind a small named boundary.
Declarative does not mean "more array methods": every rewrite is checked against
algorithmic cost, cyclomatic cost, allocation behavior, V8 optimization, and the
project's `tsconfig` target before it's accepted.

## What's in here

| File | Purpose |
| --- | --- |
| [`SKILL.md`](SKILL.md) | Entry point: core rule, workflow, decision table, output shape |
| [`naming.md`](naming.md) | Intent-first and idiomatic naming review |
| [`immutability.md`](immutability.md) | Mutation inventory, classification, and target-compatible rewrite patterns |
| [`cost-model.md`](cost-model.md) | Algorithmic, cyclomatic, allocation, and V8-aware cost checks |
| [`checklist.md`](checklist.md) | Pre-ship checklist |
| [`sources.md`](sources.md) | Reference material and attribution |

## Install as a Claude Code skill

Clone (or copy) this repo into your skills directory so the folder is named
`declaratify` and contains `SKILL.md`:

```bash
git clone https://github.com/ggkguelensan/declaratify.git ~/.claude/skills/declaratify
```

Then trigger it by asking Claude to "declaratify" some code, remove avoidable
mutation, or make logic read more declaratively.

## License

MIT — see [LICENSE](LICENSE).
