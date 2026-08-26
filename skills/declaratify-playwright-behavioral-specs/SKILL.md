---
name: declaratify-playwright-behavioral-specs
description: >
  Use when designing, reviewing, or refactoring Playwright tests as declarative
  user-behavior specifications. Covers linear scenario specs, deep and reusable
  page-object modules, human-oriented locators, synthetic contract-checked
  backends, asynchronous UI behavior, responsive projects, and visual evidence.
  Trigger on Playwright E2E user journeys, POM design, route stubs, accessibility
  locators, polling tests, screenshot coverage, flaky browser scenarios, or
  implementation-coupled specs. Do not use for isolated component tests that do
  not model a user journey.
---

# declaratify-playwright-behavioral-specs

## Purpose

Make a Playwright spec read as an executable account of what a person does and
observes. Hide DOM, transport, timing, responsive, and fixture mechanics behind
deep modules with small interfaces.

## Core rule

The spec owns behavioral meaning; supporting modules own implementation detail.

- Read every scenario strictly from top to bottom.
- Keep business-significant inputs and outcomes explicit, even when they repeat.
- Hide selectors, waiting, formatting, calculations, responsive branches, and
  transport mechanics behind the module that owns them.
- Assert what a person can perceive or accomplish; inspect implementation only
  when that implementation is itself the contract under test.
- Keep synthetic browser tests isolated from a real backend while validating
  their fixtures against the application's transport contracts.

## Workflow

1. State the user outcome in one sentence.
2. Read only the routed references needed for the finding.
3. Rewrite the spec before polishing helpers: the target scenario is the design
   constraint for every lower layer.
4. Deepen page-object and infrastructure modules until the spec contains only
   user actions, observable outcomes, and meaningful scenario data.
5. Check isolation, async behavior, project coverage, and visual evidence.
6. Run the repository's normal Playwright, type, lint, and contract checks.

## Progressive-disclosure routing

| Finding | Read |
| --- | --- |
| Scenario order, names, values, duplication, main versus secondary specs | [scenario-specs.md](references/scenario-specs.md) |
| Page-object seams, depth, decomposition, composition, reuse | [pom-design.md](references/pom-design.md) |
| Roles, accessible names, labels, text, test IDs, DOM coupling | [semantic-locators.md](references/semantic-locators.md) |
| Route interception, OpenAPI DTOs, Zod Mini, fixture width, backend isolation | [synthetic-contracts.md](references/synthetic-contracts.md) |
| Polling, delayed transitions, retries, clocks, observable waiting | [async-behavior.md](references/async-behavior.md) |
| Mobile/desktop projects, device profiles, responsive UI differences | [responsive-projects.md](references/responsive-projects.md) |
| Happy paths, secondary coverage, screenshots, annotations, devtools | [coverage-and-visual-evidence.md](references/coverage-and-visual-evidence.md) |
| Final audit before reporting or shipping | [review-checklist.md](references/review-checklist.md) |
| Doctrine and external documentation | [sources.md](references/sources.md) |

For a complete test-suite audit, read the checklist and every reference it
routes to. For a narrow finding, do not load unrelated references.

## Output shape

Report:

1. **Behavioral intent** — the user outcome the scenario specifies.
2. **Scenario reading** — the resulting top-to-bottom sequence.
3. **Seam decisions** — what remains in the spec and what moves behind which
   page-object or infrastructure interface.
4. **Coverage decision** — main path, secondary behavior, project matrix, and
   visual checkpoints.
5. **Verification** — checks run and any remaining implementation coupling.
