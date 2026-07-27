# Safe migration

Classify every existing target before changing it.

| Existing target | Action |
| --- | --- |
| Symlink to the selected checkout and skill | Keep it; verify the source and update the checkout |
| Broken symlink | Offer to remove and recreate it after showing the resolved target |
| Symlink to another source | Stop and ask whether that source should remain authoritative |
| Plain copied skill directory | Compare it with the selected source; offer a timestamped backup before replacement |
| Git checkout containing the old root `SKILL.md` | Treat it as the legacy single-skill layout; preserve or move the checkout before linking the new child skill |
| Plugin-managed cache | Update through the plugin manager; never edit, move, or link inside the cache |
| Dirty Git checkout | Stop; report local changes and ask how they should be handled |
| Unknown filesystem object | Stop and request direction |

## Legacy single-skill layout

Older installations may have cloned the entire repository directly into a
target such as a user skill named `declaratify`. The current repository stores
the root skill at `skills/declaratify/SKILL.md`, so pulling the new tree into the
old target removes the target-level `SKILL.md`.

Migration must:

1. resolve the old checkout and confirm it is the expected repository;
2. inspect Git status and stop if it is dirty;
3. choose a neutral checkout location outside the skill root;
4. move or clone the repository there;
5. preserve the old target as a backup when the user requests one;
6. create the new target only after the old path is absent;
7. link every `skills/*` directory containing `SKILL.md`;
8. verify no nested `declaratify/declaratify` entry exists.

Never use a force-link command as a migration strategy.

## Rollback

Before a material migration, state how to roll back:

- restore the backed-up directory;
- remove only links created by this installation;
- re-enable the prior plugin version through the host manager;
- leave the neutral Git checkout intact unless the user explicitly asks to
  remove it.
