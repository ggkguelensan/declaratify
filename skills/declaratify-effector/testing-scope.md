# Testing and scope

Use this file when an Effector behavior needs proof without rendering React.

## Model tests

Prefer model/factory tests with `fork`, `allSettled`, handlers, and store reads.
Business workflow should be testable without mounting a component.

## Scope safety

Use scoped handlers and `scopeBind` for DOM/native callback bridges when a callback
can fire outside the immediate Effector call stack. Do not rely on global scope
unless the model is intentionally global.

## Assertions

Assert observable events/stores: started, completed, failed, cancelled, reset,
subscribed, unsubscribed, invalidated. Avoid tests that only prove wiring syntax.

## React tests

React tests are appropriate for UI rendering and adapter behavior. They are not
the primary proof for domain workflow or external integration orchestration.
