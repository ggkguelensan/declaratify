# Props and contracts

Use this file when props hide the UI contract or let domain policy leak into a
presenter.

## Props are the component's UI API

Presenter props should say what the UI needs, not expose every field the domain
object happens to have.

Prefer:

```ts
type EntityCardProps = {
  title: string;
  statusLabel: string;
  statusTone: 'neutral' | 'warning' | 'critical';
  onSelect: () => void;
};
```

Over passing a broad `entity`, `record`, or `resource` object when the presenter
uses only a few display fields. Broad props are acceptable in containers that own
adapter work, not deep presenters that should be visually reusable.

## Callback names

Name callbacks by user intent or UI event, not implementation:

| Weak | Better |
| --- | --- |
| `onClick` for a domain action | `onActionRequested` |
| `handleData` | `onFilterChanged` |
| `submit` | `onFormSubmitted` |

The callback should cross the boundary to a command owner; the component should
not decide whether the command is allowed unless that decision is already a prop.

## Controlled boundaries

Be explicit about controlled vs uncontrolled inputs:

- controlled input: `value` + `onChange` and parent owns the draft;
- local draft: component owns `useState` until submit/cancel;
- reset by identity: use a `key` boundary when a new entity should reset the
  subtree.

## Context

Use context for stable UI-wide dependencies: theme, locale, design-system config,
current route shell, or a narrow view-model provider. Do not create a context that
becomes a hidden business service locator. If the context decides business policy,
route to [business-logic.md](business-logic.md).
