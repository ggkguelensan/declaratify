# Asynchronous behavior

## Assert eventual user outcomes

Playwright already retries web-first assertions. Use observable states as the
wait condition:

```ts
await expect(page.getByRole('dialog', { name: 'Action required' })).toBeVisible();
```

Do not use `waitForTimeout()` as proof that the application had enough time.
Avoid waiting on an internal request, selector class, or store state when a
person-visible outcome marks completion.

## Model delayed server transitions relative to behavior

For polling flows, define a small synthetic state machine:

```text
initial → pending → terminal-success | terminal-failure
```

Start the transition clock when the application first observes or creates the
pending state, not when fixture setup happens. Configure the synthetic server to
change state after the scenario's delay. Continue returning the pending contract
until that deadline, then return the terminal contract.

This models a server that changes independently while the browser polls. It does
not assume the exact polling interval, request count, timer implementation, or
state-management library.

## Specify what the person experiences

A delayed-outcome scenario should normally prove:

1. the action enters a pending experience;
2. no terminal message appears prematurely;
3. after the synthetic server changes, the matching terminal UI appears;
4. an unrelated terminal outcome does not appear;
5. the person has an appropriate next action.

If stopping polling after a terminal result is an explicit resource or protocol
contract, verify it in infrastructure diagnostics. Do not make exact request
counts the primary user scenario unless cadence itself is a product requirement.

## Keep time mechanics below the spec

The spec may declare a meaningful delay, but the infrastructure module owns:

- timestamps and monotonic time;
- virtual-clock installation when compatible with the application;
- response switching;
- request observation and diagnostics;
- cleanup after a terminal state.

Prefer a virtual clock when it accurately controls the timers involved and
meaningfully reduces runtime. Use real elapsed time when the polling path crosses
clock domains that cannot be controlled reliably. In both cases, wait for the UI
outcome rather than sleeping for the delay.

## Give assertions a realistic budget

An assertion timeout must exceed the configured server delay plus expected
polling and rendering latency. Keep that budget close to the async module or
outcome assertion. Do not inflate the whole suite's timeout to hide a flaky wait.
