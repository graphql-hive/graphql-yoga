---
'@graphql-yoga/nestjs': patch
'@graphql-yoga/nestjs-federation': patch
---

Fix a security issue (GHSA-c266-vqjr-j7f8) where `AbstractYogaDriver` silently forced `maskedErrors: false` whenever the developer did not set the option, overriding graphql-yoga's safe-by-default error masking. This caused raw, unmasked error messages (potentially including stack traces, connection strings, or other sensitive details) to be sent to clients. The driver now preserves `createYoga`'s own default (masking enabled) unless `maskedErrors` is explicitly set.
