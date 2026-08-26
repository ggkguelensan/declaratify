# Scenario specs

## The spec is the behavioral document

A reader should understand the journey without knowing the DOM, URLs, request
shape, fixture identifiers, or responsive implementation. The test name states
one user-visible claim; the body proves it in chronological order.

Prefer this shape:

```ts
test('eligible user completes the primary journey and sees the result', async ({
  page,
}) => {
  const journey = await SyntheticJourney.eligibleUser(page, {
    itemCount: 1,
  });

  await journey.openWorkspaceFromHome();
  await journey.learnAboutTheAvailableAction();
  await journey.findAnEligibleItem();
  await journey.startTheActionWithoutInterruption();
  await journey.continueToDetails();
  await journey.enterValueAndReviewOutcome({
    inputValue: 80,
    adjustmentRate: 25,
    resultingValue: 60,
  });
  await journey.confirmAndExpectSuccess();
  await journey.openHistoryAndExpectResult({ value: 80 });
});
```

The nouns are deliberately generic. Replace them with the application's public
language when applying the skill; do not expose private domain vocabulary in a
reusable rule set.

## Read strictly top to bottom

- Arrange each call in the order a person acts or observes.
- Let one call express one meaningful step or one tightly coupled
  action-and-outcome.
- Do not require a reader to jump to constants, hooks, nested callbacks, or a
  fixture builder to understand the scenario.
- Do not hide a skipped user step inside setup merely to shorten the test.
- Complete the journey at a meaningful destination. A success message may be an
  intermediate state; the durable result often proves more.

## Explicit values are scenario data

Values that distinguish the behavior belong inline in the scenario:

- entered values;
- quantities and eligibility inputs;
- expected fees, totals, ranges, states, and statuses;
- configured delay when elapsed time is part of the behavior.

Duplication is acceptable and often desirable in specs. A repeated literal can
make each scenario self-contained. Do not extract `VALUE`, calculate expected
totals in the spec, or build a generic expectation object merely to remove
repetition.

Keep calculations in the implementation layer. The scenario declares both the
input and the expected result:

```ts
await journey.enterValueAndReviewOutcome({
  inputValue: 80,
  adjustmentRate: 25,
  resultingValue: 60,
});
```

This reads as a test vector. It does not repeat production arithmetic inside the
test.

## Keep stable mechanics out of the scenario

Hide facts that every call of a step must know and that do not define a variant:

- stable headings, labels, explanatory copy, and formatting expressions;
- URL shapes and identifiers;
- selector composition;
- repeated waits and navigation checks;
- internal request names and payload assembly;
- device-specific UI branches.

Expose a parameter only when changing it creates a meaningful scenario variant.
If every caller passes the same paragraph of UI copy, that copy belongs inside
the outcome method. If exact wording is itself the requirement, name a dedicated
step that makes that content claim explicit.

## Keep programming mechanics out of the scenario

Avoid loops, branching, conditional expectations, arithmetic, date formatting,
regular-expression construction, selector access, and route interception in a
`.spec.ts` file. If discovery requires visiting several records, expose the
human action:

```ts
await journey.findAnEligibleItem();
```

The page-object implementation may inspect candidates sequentially and return
when the UI reveals an eligible one. The spec should not know fixture IDs or
array positions.

## One test, one claim

- Name the outcome rather than the page or function.
- Keep the simplest full happy path as the first main scenario.
- Move interruptions, alternatives, and failures into independent secondary
  tests.
- Give every test complete setup. Tests must not depend on order or artifacts
  created by another test.
- Avoid branching one test by project name. Run the same semantic scenario in a
  project matrix unless the person actually follows a different journey.
