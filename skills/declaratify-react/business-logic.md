# Business logic boundary

Use this file when a React component or hook makes a decision that is not purely
about UI presentation or user interaction wiring.

## What React may own

React may own:

- visual state: open/closed, selected tab, focused item, draft input text;
- UI projections: labels, disabled state, visual variant, empty/loading/error
  display selected from already-decided data;
- event intent: `onSubmit`, `onRetry`, `onActionRequested`, not the business
  policy behind the action;
- adapter code that binds domain outputs to component props.

## What must move out

Move these out of components and React hooks unless the code is only a visual
mapping:

- prioritization, eligibility, limits, or policy rules;
- permission, role, access, or feature availability decisions;
- workflow, availability, approval, synchronization, or lifecycle policy;
- validation that defines domain correctness instead of UI field affordance;
- API orchestration that decides business sequence rather than syncs view data;
- data shaping reused outside the current visual component.

## Extraction targets

Pick the smallest target that gives the decision an owner:

| Finding | Move to |
| --- | --- |
| Pure domain calculation | `domain/`, `model/`, selector, or pure helper outside React |
| User command policy | use case / service / store action with a typed input |
| Server/cache data mapping | query/select layer or adapter before component props |
| UI-only projection | local view-model helper or presenter component |

## Handler shape

Handlers collect user intent and call an outside command. They should not
re-derive policy inline:

```tsx
function ActionButton({ canRequestAction, requestAction }: Props) {
  return (
    <Button disabled={!canRequestAction} onClick={requestAction}>
      Continue
    </Button>
  );
}
```

`canRequestAction` and `requestAction` come from the owner of action policy. The
component expresses the UI consequence.

## Keep in React when

- the branch is a visual state only: loading, empty, selected, disabled, expanded;
- the calculation exists solely to choose markup, aria text, CSS class, or local
  layout;
- moving it out would hide the UI intent or create a fake abstraction with one
  caller and no domain meaning.
