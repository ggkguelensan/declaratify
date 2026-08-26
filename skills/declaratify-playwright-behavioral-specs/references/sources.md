# Sources

Consult these when a recommendation needs provenance or framework-specific
detail. The skill's ownership and progressive-disclosure structure are local
design guidance; the linked documents provide underlying browser-testing and
accessibility mechanics.

## Playwright

- [Best practices](https://playwright.dev/docs/best-practices) — user-visible
  behavior, test isolation, and resilient testing guidance.
- [Locators](https://playwright.dev/docs/locators) — role, label, text, test ID,
  filtering, and locator strictness.
- [Auto-waiting](https://playwright.dev/docs/actionability) — actionability
  checks and retry behavior.
- [Assertions](https://playwright.dev/docs/test-assertions) — web-first
  assertions and timeout behavior.
- [Emulation](https://playwright.dev/docs/emulation) — device descriptors,
  viewport, input, and browser context emulation.
- [Clock](https://playwright.dev/docs/clock) — controlling browser time for
  deterministic time-dependent tests.
- [Visual comparisons](https://playwright.dev/docs/test-snapshots) — screenshot
  baselines and stability considerations.

## Accessibility-oriented selectors

- [Test IDs are an accessibility smell](https://tkdodo.eu/blog/test-ids-are-an-a11y-smell)
  — why difficult semantic selection can reveal missing accessible structure.
- [Accessible Name and Description Computation](https://www.w3.org/TR/accname-1.2/)
  — the standard behind accessible names used by role-based locators.

## Transport contracts

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — the
  source contract for endpoint request and response models.
- [Zod Mini](https://zod.dev/packages/mini) — tree-shakable Zod 4 functional
  interface for runtime schema validation.
