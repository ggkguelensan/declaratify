# Boundary ownership

## Trust-boundary rule

Create a runtime schema where `unknown` becomes trusted data:

- network request or response;
- form submission or persisted draft;
- local storage, cookies, URL state, or message channels;
- environment variables and configuration;
- files, third-party SDK values, and external events;
- a public module interface that intentionally accepts unknown input.

Parse once at the narrowest useful seam. Do not make every internal function
repeat the same validation, and do not cast unvalidated input into a trusted
type.

## Contract owner

Place the schema with the module that owns the accepted data contract. Callers
may execute the schema, but they do not each redefine it.

Separate these responsibilities:

| Responsibility | Owns |
| --- | --- |
| Schema | Runtime shape, input/output types, structural invariants, transforms, issue contract |
| Form | Validation timing, touched/dirty state, field display, submit gates |
| Transport | Request execution, serialization, headers, status and retry policy |
| Business logic | Domain decisions, authorization, workflows and state transitions |
| UI | Rendering issues and adapting user interaction |

## Input and output

Record both sides whenever the schema transforms:

```text
unknown input -> validate/coerce/normalize -> trusted output
```

Defaults, coercion, trimming, decoding, branding, and transforms can make the
input type differ from the output type. Do not publish one ambiguous `SchemaType`
when consumers need to know which side they receive.

## Schema invariants versus domain policy

Keep stable boundary facts in the schema: field shape, finite alternatives,
formats, structural relationships, and safe normalization.

Keep contextual decisions in business logic: whether this user may perform an
action, whether a required resource is available, whether a transition is legal now, or
whether another system accepted the operation. A schema may validate the data
needed for a decision; it must not become the workflow owner.
