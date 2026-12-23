---
'graphql-yoga': minor
---

Add a `requestLogging` option to turn off the per-request "Request processed" summary

The summary is logged at `info` after every HTTP request. Set `requestLogging: false` to drop it, for example when tracing or an access log already records each request, without raising the log level and losing Yoga's other `info` logs.

```ts
createYoga({ schema, requestLogging: false })
```
