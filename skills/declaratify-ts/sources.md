# Sources and attribution

Internal Ticketon-FHO judgment for declarative TS/JS refactoring, shaped by:
TypeScript `target`/`lib` docs, MDN mutating vs non-mutating collection APIs, and
V8 notes on elements kinds and spread performance. Not copied from them: use
language-native constructs when they make intent clearer, but accept a
declarative rewrite only after checking compatibility, algorithmic cost,
allocations, and whether mutation is part of the domain model.
