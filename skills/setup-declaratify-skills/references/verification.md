# Verification

Verify the selected mechanism after installation.

## Filesystem installs

- Enumerate installed `declaratify*` targets.
- Resolve every symlink and confirm the destination stays inside the selected
  checkout's `skills/` directory.
- Confirm every destination contains `SKILL.md`.
- Confirm frontmatter `name` matches the destination directory name.
- Search for nested links created inside an existing skill directory.

## Codex

- For local skills, confirm the selected user or repository `.agents/skills`
  path is one Codex scans.
- For plugins, use the plugin list/details surface to confirm `declaratify` is
  installed from the intended marketplace.
- Start a new thread or refresh the catalog, then confirm the root and focused
  skills appear.

## Claude Code

- For plugins, run `/reload-plugins`, inspect `/plugin`, and confirm the
  `declaratify` plugin is enabled in the intended scope.
- For standalone skills, confirm the chosen `.claude/skills` scope and inspect
  the available skill commands/catalog.

## Gemini CLI

- Run `/skills reload`.
- Run `/skills list` and confirm the expected family appears once.
- If the family was linked through the portable alias, confirm Gemini reports
  the `.agents/skills` source rather than a duplicate native entry.

## Other clients

Use the client's documented list and refresh commands. Filesystem presence
alone is insufficient evidence that the host loaded a skill.

## Expected family

At minimum, verify:

- `declaratify`
- `declaratify-ts`
- `declaratify-schema`
- `declaratify-navigation`
- `declaratify-react`
- `declaratify-effector`
- `declaratify-tanstack`
- `declaratify-form`
- `setup-declaratify-skills`
