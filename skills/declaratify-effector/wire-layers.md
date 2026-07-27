# Wire layers

Use this file when independent models need to react to each other.

## Wire ownership

Put cross-model orchestration in `*.wire.model.ts` or assembly-level factory
sections. Leaf models own their local state and events; wires own edges between
models.

## Wire shape

```ts
type WireDeps = {
  $$transport: TransportModel;
  $$selection: SelectionModel;
  $visibleItem: Store<Item | null>;
};

export function wireItemSelection({ $$transport, $$selection, $visibleItem }: WireDeps) {
  sample({
    clock: $$transport.clicked,
    source: $visibleItem,
    target: $$selection.addRequested,
  });
}
```

## Rules

- Accept typed deps; do not reach through globals when a model edge can be passed.
- Use `$$` for model deps and `$` for store deps.
- Wires should not own durable business state unless they intentionally return a
  projected model extension.
- Name why the edge exists: transport-to-state, item-selection, view-sync.
- Keep pure transforms outside the wire when they are more than a small adapter.
