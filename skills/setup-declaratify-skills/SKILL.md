---
name: setup-declaratify-skills
description: >
  Inspect the active coding-agent environment and safely install, update, or
  migrate the complete declaratify skill family using the host's native plugin,
  extension, or Agent Skills mechanism. Use when setting up declaratify for
  Codex, ChatGPT, Claude Code, Cursor, Gemini CLI, or another skills-compatible
  agent; when an older single-skill checkout must be migrated; or when the
  correct user, project, or shared installation scope is uncertain.
---

# Setup declaratify skills

Install the family only after discovering how the current agent already loads
skills. Prefer a native plugin or extension for distribution, use the portable
`.agents/skills` convention when the host supports it, and use a client-specific
skill directory only when the current system confirms that location.

## Core rule

Explore, present, confirm, install, and verify.

- Do not guess the host, skill root, scope, or update mechanism.
- Do not overwrite an existing directory, symlink, plugin cache, or user-edited
  skill.
- Do not use `ln -sfn` against an existing directory; it can create a nested
  symlink instead of replacing the installation.
- Treat plugin-managed, symlinked, copied, and Git-checkout installations as
  different update paths.
- Install the complete family unless the user explicitly requests a focused
  subset.

## Workflow

### 1. Bootstrap the local source

If this `SKILL.md` was fetched directly and its sibling references are not
available, do not improvise from the partial file. Inspect whether
`https://github.com/ggkguelensan/declaratify` is already cloned. If not, propose
a neutral checkout location outside every agent's discovered skill directory,
confirm it with the user, clone the repository, and continue from the local
`skills/setup-declaratify-skills` directory.

Never clone the repository directly over an existing skill folder.

### 2. Explore the existing system

Run read-only checks first:

- identify the operating system and available agent CLIs;
- inspect current repository guidance such as `AGENTS.md`, `CLAUDE.md`, and
  client-specific configuration;
- inspect only plausible user and project skill roots;
- determine whether declaratify is already installed through a plugin manager,
  symlink, copy, or Git checkout;
- resolve each existing `declaratify*` target with `readlink`, file metadata, and
  Git status where applicable;
- detect whether the current host supports a native plugin/extension, the
  `.agents/skills` convention, a client-specific skill root, or an explicit
  configured path.

Read [references/host-adapters.md](references/host-adapters.md) for the host
decision table. Do not infer support for an unlisted host from directory names
alone. Use [references/sources.md](references/sources.md) when host behavior or
command syntax must be verified against primary documentation.

### 3. Present one installation plan

Summarize:

- detected host or hosts;
- recommended scope: user, project, or admin/shared;
- preferred native mechanism and portable fallback;
- checkout location;
- existing installations and conflicts;
- exact paths or plugin identifiers that would change;
- update and rollback behavior.

Ask for confirmation before the first write, clone, move, link, copy, plugin
install, or configuration change. If multiple hosts are present, ask which ones
the user wants configured; do not install into all of them automatically.

### 4. Install or update

Use the selected adapter:

- **Native plugin/extension:** use the host's manager. Never edit its cache
  directly.
- **Portable Agent Skills:** link each child directory under `skills/` into the
  confirmed `.agents/skills` root.
- **Client-specific skills:** link each child directory into the confirmed
  client root.
- **Project scope:** link or copy into the repository-owned skill root only
  after confirming that generated entries belong in version control.

For a Git checkout:

- if absent, clone into the confirmed neutral source location;
- if present and clean, update with a fast-forward-only pull;
- if present and dirty, stop and report the local changes;
- never replace a checkout with a symlink or vice versa without a migration
  plan.

Before creating a target link, require the target path to be absent. Handle an
existing target using [references/migration.md](references/migration.md).

### 5. Verify discovery

Verify both filesystem state and host discovery:

- every installed target resolves to a directory containing `SKILL.md`;
- no target contains a nested `declaratify/declaratify` link;
- the host lists the expected skill names;
- plugin installs report the expected plugin and version;
- the root `declaratify` skill and this setup skill are both discoverable;
- a reload, refresh, restart, or new thread is used when the host requires it.

Read [references/verification.md](references/verification.md) for host-specific
checks.

### 6. Report

Return:

1. detected host and selected installation mechanism;
2. installed scope and exact source/target locations;
3. migrated or backed-up legacy entries;
4. verification results;
5. the exact update command or native update action;
6. any host that was detected but intentionally left unchanged.

Do not claim completion when only links were created but the host has not
rediscovered them.
