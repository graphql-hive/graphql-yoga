---
'@graphql-yoga/subscription': patch
---

Give every `createPubSub` subscription its own `repeaterBuffer`. Previously the configured buffer was shared, so a value buffered for one subscription could be delivered to another one, even on a different topic. `repeaterBuffer` now also accepts a factory function, which is required for custom `RepeaterBuffer` implementations.
