# Host adapters

Choose a mechanism from observed host capabilities, not preference.

| Host | Preferred distribution | Local/personal fallback | Refresh |
| --- | --- | --- | --- |
| Codex CLI or ChatGPT desktop Codex | Codex plugin from `.codex-plugin/plugin.json` and a configured marketplace | User skills under `$HOME/.agents/skills`; repository skills under `.agents/skills` | Start a new thread or force a skill-catalog refresh where available |
| Claude Code | Plugin from `.claude-plugin/marketplace.json` | User or project skills under `.claude/skills` | `/reload-plugins` for plugins; restart or continue after standalone skill discovery |
| Gemini CLI | Native `gemini skills` install/link flow | User skills under `$HOME/.agents/skills` or `~/.gemini/skills`; workspace equivalents | `/skills reload`, then `/skills list` |
| Cursor | Installed plugin when the current version exposes a compatible marketplace | `.agents/skills` or `.cursor/skills` only after confirming that the current installation scans it | Reload the agent window/session and inspect its skill catalog |
| Other Agent Skills client | Native plugin/extension manager when documented by the client | `.agents/skills` only when the client confirms that convention | Use the client's catalog/list/refresh command |
| Unknown or custom host | Ask for its documented skill root or configured extra path | None until confirmed | Use the host's documented discovery check |

## Selection rules

1. Prefer a native plugin/extension for a reusable public distribution.
2. Prefer `.agents/skills` when one user wants the same skill family available
   to multiple compatible clients.
3. Prefer a client-specific directory when the skill should be isolated to one
   host or the host does not scan `.agents/skills`.
4. Prefer repository scope when a team should receive the skills with that
   repository.
5. Never install the same skill name through both a plugin and a filesystem link
   for one host; duplicate catalogs create ambiguous activation.

## Native repository metadata

This repository provides:

- `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json` for Codex;
- `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` for Claude
  Code;
- `.cursor-plugin/plugin.json` for Cursor-compatible plugin packaging;
- portable Agent Skills under `skills/<name>/SKILL.md`.

If a host rejects repository metadata, report the exact error and use a
confirmed portable fallback. Do not mutate the manifest to satisfy one machine
without reviewing the effect on other hosts.

## Native command shapes

Substitute only paths and scopes discovered in the workflow.

### Codex

For this repository as a non-default local marketplace:

```bash
codex plugin marketplace add <checkout-path>
codex plugin add declaratify@declaratify
codex plugin list
```

Start a new thread after installation. Do not hand-edit the Codex plugin cache.

### Claude Code

For the public GitHub marketplace:

```text
/plugin marketplace add ggkguelensan/declaratify
/plugin install declaratify@declaratify
/reload-plugins
```

Use `/plugin` to confirm the installed scope and status.

### Gemini CLI

For a confirmed local checkout containing the complete family:

```text
/skills link <checkout-path>/skills --scope user
/skills reload
/skills list
```

Use `--scope workspace` for repository-owned discovery. `gemini skills install`
is also available for installing a skill from Git or a local directory, but do
not assume that a single install command selects every child in a multi-skill
repository; inspect its plan and resulting catalog.

### Cursor and other clients

Use the current client's documented UI or command. If no compatible marketplace
is exposed, use a filesystem fallback only after confirming the exact discovery
root and refresh procedure.
