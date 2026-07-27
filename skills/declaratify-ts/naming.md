# Naming review

Use for declarative naming, idiomatic names, or intent analysis before a refactor.

## Intent-first pass

For each candidate name: (1) read its callers/callees; (2) write the domain
sentence the code appears to express; (3) compare the current name with it;
(4) rename only when the new name reduces translation work for the next reader.
Good names expose *why* a value exists, not just its representation.

| Mechanical name | Better direction |
| --- | --- |
| `data`, `item`, `result` | Name the domain entity or decision |
| `arr`, `obj`, `map` | Name the collection's meaning |
| `handle`, `process`, `doStuff` | Name the command or state transition |
| `flag`, `enabled`, `valid` | Name the predicate: `canPublish`, `hasPermission` |
| `tmp`, `next`, `newValue` | Name the stage: `normalizedInput`, `selectedItems` |

## Idiomaticity checks

- Predicates read as questions: `isReady`, `hasChanges`, `canPublish`.
- Commands use verbs: `registerRoute`, `persistDraft`, `applyUpdate`.
- Pure derivations use nouns/past participles: `availableItems`, `normalizedEntries`.
- Collections are plural or describe the index: `entriesById`, `valuesByGroup`.
- Functions returning arrays/objects avoid command names unless they mutate.
- Names must not lie about side effects: `getUser` should not register/persist/emit.

## Type names

Same intent-first pass; types read as nouns (`ResourceStatus`, `ValidatedCommand`) — say
what the thing *is* in the domain, not how it is stored.

**Never prefix a type with `I`.** `IPoint` encodes "this is an interface" — a
mechanical fact the reader does not need, and a lie the moment it becomes a type
alias. Drop the prefix; let the domain word stand.

| Hungarian name | Domain name |
| --- | --- |
| `IPoint` | `Point` |
| `IBoundingBox` | `BoundingBox` |
| `IPen` | `Pen` |
| `ICommandOutput` | `CommandOutput` |

Rename an exported `I`-prefixed type through the language server. Backstop:
`@typescript-eslint/naming-convention`, `typeLike` selector, `custom: { regex: '^I[A-Z]', match: false }`.

## Composition & rename safety

Declarative composition should read like a short explanation (chained calls, a
pipeline helper, or named intermediate `const`s), keeping each step inspectable
without hiding error handling or expensive intermediates. Before renaming
exported symbols use the language server; for locals inspect the whole scope.
**Do not rename just for being short** — short names are fine in tiny,
conventional scopes (`index`, `key`, `value`, a one-line mapper parameter).
