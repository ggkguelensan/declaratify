# Sources and attribution

This guidance is shaped by public TypeScript, MDN, and V8 references:

- TypeScript compiler `target` and `lib` options:
  https://www.typescriptlang.org/tsconfig/#target
  and https://www.typescriptlang.org/tsconfig/#lib
- MDN JavaScript reference for mutating and non-mutating collection APIs:
  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
  and https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
- V8 elements kinds and array performance:
  https://v8.dev/blog/elements-kinds
- V8 spread-elements implementation notes:
  https://v8.dev/blog/spread-elements

Use language-native constructs when they make intent clearer, but accept a
declarative rewrite only after checking compatibility, algorithmic cost,
allocations, and whether mutation is part of the domain model.
