# Page-object module design

## Treat each POM as a deep module

A page-object module earns its place when a small interface hides substantial
DOM, timing, navigation, accessibility, or responsive knowledge. Its interface
is the surface used by specs and higher-level modules; its implementation owns
the locators and mechanics.

Apply the deletion test: if deleting the module spreads selectors, waits,
formatting, and branching across many tests, it is deep. If deletion merely
inlines a one-line pass-through at one call site, reconsider the seam.

## Build from stable UI and infrastructure seams

Use three compositional levels:

1. **UI page/region modules** own a stable screen, landmark, dialog, form, list,
   card, or navigation region. They know semantic locators, observable state,
   and interactions within that surface.
2. **Browser infrastructure modules** own transport interception, contract
   validation, clock behavior, authentication state, downloads, or other
   non-DOM mechanics. They do not expose those mechanics to the spec.
3. **Scenario modules** compose UI and infrastructure modules into methods named
   after user actions and outcomes. They provide the declarative interface used
   by `.spec.ts`.

Keep these levels separately replaceable. A UI module should work against a real
environment or a different fixture set. A synthetic environment should not need
to know which accessible locator a page object uses.

## Compose; do not create a POM per test

Prefer reusable modules around persistent surfaces:

```text
ScenarioJourney
  ├─ HomePage
  ├─ AccountNavigation
  ├─ RecordListPage
  ├─ RecordDetailsPage
  ├─ ActionFormPage
  ├─ ConfirmationPage
  └─ HistoryPage
```

The scenario module coordinates these modules. It may offer
`findAnEligibleItem()` or `confirmAndExpectSuccess()` while the lower modules
remain useful in other journeys.

Do not make one giant object with every selector in the product. Do not create a
thin object whose public methods mirror individual clicks and text assertions
without hiding any complexity.

## Design the public interface in human language

Good public methods express intent or an observable outcome:

- `openAccountFromHome()`;
- `findAnEligibleItem()`;
- `expectRecommendedRange({ start, end })`;
- `confirmAndExpectSuccess()`.

Implementation-shaped methods leak the DOM:

- `clickThirdCard()`;
- `getSubmitButton()`;
- `waitForResponseByUrl()`;
- `selectCheckboxById()`;
- `expectNthRowText()`.

Keep locator properties private. Return another page/region module only when the
transition itself creates a useful compositional seam; otherwise complete the
step behind one outcome-oriented method.

## Keep fixture knowledge out of POMs

A reusable POM must not depend on a synthetic fixture's IDs, array order, exact
record names, or artificially narrow types. Discover state through the UI as a
person would.

If the transport contract says `itemCount: number`, keep that width in DTOs and
POM inputs. A fixture factory may choose `1` or `2` for a scenario; the module
must not declare `itemCount: 1 | 2` merely because current tests use two cases.

## Hide responsive implementation

When desktop and mobile expose the same action through different controls, keep
the branch inside the owning UI module. The scenario should still say
`openAccountFromHome()`. Split scenario methods only when the user-visible
sequence or meaning genuinely differs.

## Put assertions at the owning seam

Page and region modules may assert observable UI outcomes. Scenario modules may
combine an action with the immediate proof required by its contract. Avoid
assertions against private classes, component names, store state, or request
counts unless that mechanism is the explicit contract being tested.

Deep modules improve locality: a label, responsive control, or waiting strategy
changes once inside its owner instead of across every spec.
