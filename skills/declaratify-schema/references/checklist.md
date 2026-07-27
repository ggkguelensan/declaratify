# Schema contract checklist

- The untrusted producer and trusted consumer are named.
- Runtime validation happens once at the owning seam.
- Input and output types are distinguished when the schema transforms.
- Unknown-key, coercion, default, transform, and async policies are explicit.
- Structural invariants stay in the schema; contextual domain decisions do not.
- The selected adapter is justified by runtime, bundle, issue, and maintenance
  constraints.
- Zod in browser or isomorphic code uses `zod/mini`, or the exception is
  documented with concrete evidence.
- Library code supporting both Zod flavors uses `zod/v4/core`.
- Reusable vendor-neutral consumers accept Standard Schema where possible.
- Stable issue codes or tokens cross the seam; presentation and localization do
  not live in the schema.
- Valid, invalid, transformed, defaulted, and async cases are tested.
- The real client bundle is checked when bundle size influenced the decision.
