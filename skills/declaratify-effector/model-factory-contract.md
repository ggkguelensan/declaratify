# Model factory contract

Use this file when app state is created, exported, injected, or hidden behind a
singleton.

## Factory shape

Prefer reusable factories that return one explicit model object:

```ts
function createEntityModel(deps: EntityDeps) {
  const loaded = createEvent<Entity>();
  const loadFx = createEffect(deps.load);
  const $entity = createStore<Entity | null>(null);

  sample({ clock: loaded, target: $entity });

  return { loaded, loadFx, $entity };
}

export const $$entity = createEntityModel(deps);
```

## Naming contract

- `$name` is a store.
- `$$name` is a model instance.
- `nameFx` is an effect.
- Events name domain facts or user/app intents, not React handlers.
- Public stores are readonly when mutation should stay internal.

## Dependency contract

Inject external services, callbacks, sibling model units, and QueryClient access
when reuse, scope, or testability matters. Direct singleton imports are acceptable
only for application-level singletons that intentionally share one lifetime.

## Keep out

Do not create a model inside render unless it is intentionally scoped by a
provider boundary. Do not hide business workflow in a custom hook because the hook
has an ergonomic API.
