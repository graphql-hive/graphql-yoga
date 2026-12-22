---
'@graphql-yoga/plugin-jwt': patch
---

Log at `debug` instead of `error` when a signing key provider does not have the token's key, since the next provider might have it. Other provider failures are still logged as errors, and a warning is still logged when no provider has the key.
