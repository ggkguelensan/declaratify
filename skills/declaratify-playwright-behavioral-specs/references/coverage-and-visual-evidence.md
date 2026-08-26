# Coverage and visual evidence

## Put the happy path first

The main spec should begin with the simplest complete successful journey. It is
the strongest smoke test because it crosses the product's mandatory user steps
without optional interruptions.

Do not stop at the first success page if the behavior promises a durable result.
Continue to the destination where the person can observe that result in normal
use.

Keep main scenarios together in one primary spec file. Move alternative,
interrupted, validation, eligibility, and terminal-failure behavior into a
secondary spec file. The split communicates priority; it must not create shared
state or ordering dependencies.

## Design a behavioral portfolio

Cover distinct decisions, not combinations for their own sake:

- primary successful journey;
- discovery or education that is required before the action;
- eligibility and unavailable actions;
- single-item versus partial/multiple-item behavior when the person sees a
  different flow;
- missing prerequisites and recoverable interruptions;
- delayed terminal success and each materially different terminal failure;
- alternate actor journeys when they begin, decide, and finish differently.

One test should prove one named outcome. Avoid one mega-test that branches
through every alternative, but keep one coherent full journey when that is the
meaningful smoke contract.

## Capture screenshots as evidence, not as assertions by implication

Semantic assertions remain the source of truth. When a merge request, test
report, or review requires visual evidence, capture one checkpoint for every
material visual claim in the scenario.

For each checkpoint:

1. perform the action;
2. wait for and semantically assert the expected UI;
3. visually mark the region or element that demonstrates the claim;
4. capture a stable screenshot;
5. label the artifact with project, scenario, step, and checked outcome.

Do not use one screenshot to imply several states that were never asserted. Do
not capture every decorative transition; capture the states a reviewer must see
to verify the behavioral sequence.

## Separate evidence images from visual regression snapshots

Annotated screenshots are useful review artifacts. Pixel-comparison snapshots
are executable regression baselines. Keep their pipelines separate: annotations
must not contaminate visual-regression baselines.

For stable images:

- wait for fonts, images, and relevant loading states;
- use deterministic fixture data and time;
- disable animations where appropriate;
- mask only volatile content that is outside the claim;
- use stable project viewports;
- verify every generated image opens correctly before linking it.

## Keep development overlays out

Browser projects and the application command used by Playwright must disable
query inspectors, debug panels, development toolbars, and similar overlays.
Control them through an explicit E2E application mode or environment flag; do
not hide them afterward with screenshot-only CSS.

The clean application mode is part of the harness contract. It prevents
overlays from covering controls, changing focus behavior, or corrupting evidence
and visual baselines.
