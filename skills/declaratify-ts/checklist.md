# Declarativity checklist

Use this as the final gate before shipping a declaratify review or refactor.

## Final gate

- Domain intent is written before any rename or rewrite.
- Every finding is routed to its owning facet.
- Exported renames use language-server reference coverage.
- Runtime APIs are checked against `tsconfig.json` target/lib and runtime path.
- Each accepted rewrite has a cost decision: time, space, branches, allocations.
- Required mutation, control flow, or failure handling is isolated or explicitly
  kept with a reason.
- Type annotations remain on signatures, edges, and domain contracts; avoidable
  casts are replaced or justified.
- Redundant WHAT-comments are removed; WHY, invariant, and legal comments remain.
- The report names the facet, decision, and cost note for each material finding.
