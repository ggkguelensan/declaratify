# Synthetic backend contracts

## Define the test boundary correctly

A synthetic Playwright E2E test verifies the browser application end to end
against controlled transport behavior. It should not depend on a live backend,
shared data, or external identity/payment systems. Real-environment system tests
belong to a separate QA layer.

Synthetic does not mean arbitrary. Responses and behavior must remain valid for
the contracts the real application consumes.

## Keep layers separate

Use distinct files and responsibilities:

```text
e2e/
  fixtures/
    example-flow.stubs.ts
    example-flow-dto/
      components.dto.ts
      get-records.dto.ts
      get-record-details.dto.ts
      post-action.dto.ts
  pom/
  specs/
```

- `.spec.ts` selects a scenario state; it does not intercept routes.
- `.pom.ts` drives and observes browser behavior; it does not create fixture
  responses.
- `.stubs.ts` owns request matching, state transitions, response creation, and
  unknown-request handling.
- Each endpoint DTO file owns that endpoint's request, response, and parameters.
- `components.dto.ts` owns only genuinely reused schema components.

Use uppercase `DTO` in TypeScript symbol suffixes. Use endpoint-oriented kebab
case for filenames, such as `user-info.dto.ts`, rather than concatenated endpoint
words.

## Validate fixtures at the transport seam

Derive endpoint schemas from the project's current OpenAPI description. With
Zod 4 Mini in browser or isomorphic test code, prefer:

```ts
import * as z from 'zod/mini';
```

Parse every response before fulfilling the route. Parse request path/query/body
when the scenario depends on the application sending that contract correctly.
Schema failures should fail the test with endpoint context instead of quietly
serving invalid data.

Do not copy one enormous generated schema into every fixture. Keep per-endpoint
DTO modules and import shared component schemas where the OpenAPI model actually
reuses them.

## Preserve the width of the real DTO

Transport schemas describe the API's accepted state space, not only values used
by today's examples.

```ts
// Contract width
const recordSummaryDTO = z.object({
  itemCount: z.number(),
});

// A scenario-specific fixture value
const recordSummary = createRecordSummary({ itemCount: 2 });
```

Do not encode `1 | 2`, one known status, one fixture ID, or one array length into
the DTO just because the current suite uses those cases. Narrow values in the
fixture factory or scenario configuration, never in the transport contract.

## Model state, not a sequence of canned responses

When requests mutate server state, let the synthetic backend own an in-memory
state model. A successful command changes the subsequent query result. A delayed
process moves from an initial state to a terminal state according to the
configured behavior.

This prevents a happy path from succeeding merely because the next response was
prewritten as successful. The UI must send a contract-valid command before the
synthetic state changes.

Keep this validation proportional: the goal is confidence in UI behavior at the
transport contract, not reimplementation of backend business logic.

## Prove backend isolation

- Install interceptors before navigation.
- Fail fast on an unexpected application API request.
- Allow document, asset, analytics, or third-party traffic only through an
  explicit policy.
- Give every test a fresh state model.
- Never share created records across tests.
- Produce diagnostic errors that name the unmatched method and normalized URL.

A catch-all makes the fixture set complete and prevents accidental traffic to a
live service. It does not turn the synthetic suite into a real-backend test.
