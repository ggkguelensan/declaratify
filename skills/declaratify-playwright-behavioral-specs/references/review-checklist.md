# Behavioral Playwright review checklist

Use this for a complete audit. Route each failed item to the referenced guide.

## Behavioral intent

- [ ] The test name states one user-visible outcome.
- [ ] The body reads chronologically without opening helpers.
- [ ] Every mandatory user step is visible in the scenario.
- [ ] The journey ends where the durable result can be observed.
- [ ] Main and secondary behavior are separated by importance.

See [scenario-specs.md](scenario-specs.md) and
[coverage-and-visual-evidence.md](coverage-and-visual-evidence.md).

## Scenario surface

- [ ] Inputs and expected outcomes that define the case are explicit inline.
- [ ] Repeated scenario values were not extracted merely to remove duplication.
- [ ] The spec contains no calculations, loops, selector logic, route stubs, or
  project-name branches.
- [ ] Stable copy, formatting, URLs, waits, and mechanics are hidden in owners.

See [scenario-specs.md](scenario-specs.md).

## POM architecture

- [ ] UI modules are organized around stable pages and regions.
- [ ] Infrastructure modules own non-DOM browser mechanics.
- [ ] Scenario modules compose lower modules into human-oriented steps.
- [ ] Interfaces are small and hide substantial implementation.
- [ ] Locators are private.
- [ ] POMs do not depend on fixture IDs, order, or artificially narrow data.
- [ ] Responsive variants are hidden unless user behavior differs.

See [pom-design.md](pom-design.md).

## Human-oriented DOM access

- [ ] Interactive elements are located by role and accessible name where
  possible.
- [ ] Inputs have programmatic labels.
- [ ] Repeated content is scoped through semantic containers.
- [ ] Positional selectors and test IDs have not hidden an accessibility defect.
- [ ] Assertions describe perceivable state rather than DOM implementation.

See [semantic-locators.md](semantic-locators.md).

## Synthetic contracts and isolation

- [ ] Stubs are separate from specs and POMs.
- [ ] DTO schemas are split by endpoint with shared component schemas only where
  the transport contract reuses them.
- [ ] DTO symbols use uppercase `DTO` and filenames identify endpoints clearly.
- [ ] DTOs preserve the width of the real contract.
- [ ] Every fulfilled response is parsed against the current contract.
- [ ] Mutations update synthetic state instead of unlocking canned success.
- [ ] Unexpected application API requests fail fast.
- [ ] Every test owns fresh synthetic state.

See [synthetic-contracts.md](synthetic-contracts.md).

## Async behavior

- [ ] Assertions wait for observable UI outcomes.
- [ ] No fixed sleep is used as correctness proof.
- [ ] Delayed state begins relative to the actual pending behavior.
- [ ] Polling cadence and request counts are not assumed without a contract.
- [ ] The timeout budget covers configured delay plus poll/render latency.

See [async-behavior.md](async-behavior.md).

## Projects and evidence

- [ ] The project matrix reflects supported engines, viewports, and risk.
- [ ] Built-in device profiles are preferred over user-agent remapping.
- [ ] The same semantic main journey runs across projects where applicable.
- [ ] Every material visual claim has an asserted, labeled evidence checkpoint
  when screenshots are required.
- [ ] Evidence images open correctly and development overlays are absent.

See [responsive-projects.md](responsive-projects.md) and
[coverage-and-visual-evidence.md](coverage-and-visual-evidence.md).

## Final verification

- [ ] Main, secondary, type, lint, and contract checks pass as applicable.
- [ ] Tests pass independently and in parallel.
- [ ] No private domain examples or environment identifiers were copied into a
  reusable public rule set.
- [ ] Remaining implementation coupling is reported explicitly.
