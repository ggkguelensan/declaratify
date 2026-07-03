# Sources and attribution

This skill encodes opinionated judgment for declarative TypeScript and
JavaScript refactoring. It is shaped by these public references:

- TypeScript `target` and `lib` compiler options:
  https://www.typescriptlang.org/tsconfig/#target and
  https://www.typescriptlang.org/tsconfig/#lib
- MDN JavaScript reference for mutating and non-mutating collection APIs:
  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
  and https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
- V8 elements kinds and array performance background:
  https://v8.dev/blog/elements-kinds
- V8 spread elements implementation notes:
  https://v8.dev/blog/spread-elements

This skill's doctrine is not copied from those sources: use language-native
constructs when they make intent clearer, but accept a declarative rewrite only
after checking compatibility, algorithmic cost, allocations, and whether mutation
is part of the domain model.
