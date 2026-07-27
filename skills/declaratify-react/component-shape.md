# Component shape

Use this file when a component mixes too many reasons to change or its name does
not describe the UI it renders.

## Component jobs

Classify the component before splitting it:

| Job | Owns | Does not own |
| --- | --- | --- |
| Screen/container | data binding, route params, store/query connection, composition | domain policy hidden in render |
| Presenter | markup for a supplied view model | fetching, mutation, workflow decisions |
| Control/field | user input affordance and accessibility | form/business validation policy |
| Layout | spatial composition and responsive structure | business branch selection |

## Split when

- one component owns route/query/store wiring, business decisions, and large JSX;
- props for unrelated subtrees travel through the same component;
- a branch names a different UI state that deserves a presenter;
- a repeated visual block has a stable UI concept, not just repeated syntax;
- extracting a presenter lets the container become a short data-binding shell.

## Do not split when

- the new component would be a one-line wrapper with no UI concept;
- extracting hides a local branch that is easier to read in place;
- the only benefit is reducing file length while increasing prop plumbing;
- the component is already a clear presenter and the issue belongs in props,
  render shape, or business extraction.

## Preferred shape

```tsx
function EntityScreen() {
  const view = useEntityViewModel();
  return <EntityView view={view} onAction={view.requestAction} />;
}

function EntityView({ view, onAction }: Props) {
  return <EntitySummary view={view} onAction={onAction} />;
}
```

The screen binds data; the view renders. If `useEntityViewModel` contains
business policy, move that policy behind the hook into a non-React owner.
