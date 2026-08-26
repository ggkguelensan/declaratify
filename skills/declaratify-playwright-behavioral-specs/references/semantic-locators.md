# Semantic locators

## Locate the interface a person perceives

Use the accessibility tree and visible language as the primary browser
interface. Prefer locators in this order when they fit the element:

1. `getByRole()` with an accessible name for interactive elements and
   landmarks;
2. `getByLabel()` for form controls;
3. named regions, headings, lists, rows, or dialogs as a scoping root;
4. `getByText()` for meaningful non-interactive content;
5. a test ID only when the UI has no honest human-facing semantic hook.

This is not a mechanical ranking. Select the locator that best represents how a
person identifies the control or content.

```ts
const dialog = page.getByRole('dialog', { name: 'Review changes' });
await dialog.getByRole('button', { name: 'Confirm' }).click();
await expect(dialog.getByText('Changes saved')).toBeVisible();
```

Scope from a stable landmark, dialog, list item, or row before using positional
selection. A repeated button name is usually a signal to identify its containing
record semantically, not to use `.nth()`.

## Treat locator difficulty as UI feedback

If a control is hard to locate semantically, inspect the interface:

- Does the interactive element have the right native role?
- Does an input have a programmatic label?
- Does a dialog have an accessible name?
- Are repeated regions distinguishable by headings?
- Is disabled, selected, expanded, checked, or current state expressed through
  accessible semantics?

Improving the UI often removes the need for a test-only attribute while helping
assistive technology and keyboard users. Generated element IDs are fine as an
internal accessibility implementation when they correctly connect labels and
descriptions; tests should locate the resulting semantic relationship rather
than the ID value.

## Use test IDs as an explicit last resort

Do not start with `data-testid`, CSS classes, XPath, DOM ancestry, framework
component names, or generated IDs. A test ID can be justified for a visual-only
surface, canvas content, third-party widget, or other element with no meaningful
accessible identity. Document why a semantic locator is unavailable.

A test ID is not automatically wrong, but a broad test-ID strategy can conceal
accessibility defects and couple tests to a second, test-only interface.

## Assert semantic state, not DOM structure

Prefer `toBeVisible`, `toBeEnabled`, `toBeChecked`, `toHaveAccessibleName`, and
role/state filters over class or attribute implementation checks. Assert exact
copy only when wording is a requirement; otherwise let an outcome-oriented POM
own stable product text.

For a modal flow, scope interaction to the dialog. If the background should be
inert or hidden from assistive technology, test the user-visible accessibility
behavior rather than reaching through the overlay to background DOM nodes.

## Avoid brittle selector fallbacks

- Do not use `.first()` or `.nth()` to silence ambiguity without identifying the
  human distinction.
- Do not chain long CSS selectors that encode layout.
- Do not wait for a class name when an observable heading, state, or action marks
  readiness.
- Do not expose locator objects from a POM simply so the spec can finish the
  assertion itself.
