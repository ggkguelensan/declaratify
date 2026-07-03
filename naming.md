# Naming review

Use this file when the task is about declarative naming, idiomatic names, or
intent analysis before a refactor.

## Intent-first pass

For each candidate name:

1. Read its callers and callees before judging the name.
2. Write the domain sentence the code appears to express.
3. Compare the current name with that sentence.
4. Rename only when the new name reduces translation work for the next reader.

Good names expose the reason a value exists, not just its representation.

| Mechanical name | Better direction |
| --- | --- |
| `data`, `item`, `result` | Name the domain entity or decision |
| `arr`, `obj`, `map` | Name the collection's meaning |
| `handle`, `process`, `doStuff` | Name the command or state transition |
| `flag`, `enabled`, `valid` | Name the predicate: `canRefund`, `hasSeatMap` |
| `tmp`, `next`, `newValue` | Name the stage: `normalizedPrice`, `selectedSessions` |

## Idiomaticity checks

- Predicates read as questions: `isReady`, `hasTickets`, `canPublish`.
- Commands use verbs: `registerRoute`, `persistDraft`, `applyDiscount`.
- Pure derivations use nouns or past participles: `availableSeats`,
  `normalizedSessions`, `groupedOrders`.
- Collections are plural or describe the index: `sessionsById`, `pricesByZone`.
- Functions that return arrays/objects avoid command names unless they mutate.
- Avoid names that lie about side effects: `getUser` should not register,
  persist, or emit.

## Composition readability

Declarative composition should read like a short explanation:

```text
orders
  -> paid orders
  -> grouped by event
  -> summarized into revenue rows
```

Code can express that as chained calls, a pipeline helper, or named intermediate
`const` values. Choose the form that makes each step inspectable without hiding
error handling or creating expensive intermediates.

## Rename safety

Before renaming exported symbols, use the language server for references. For
local names, inspect the whole scope. Do not rename just because the name is
short; short names are fine for tiny, conventional scopes such as `index`,
`key`, `value`, or a mapper parameter inside a one-line transform.
