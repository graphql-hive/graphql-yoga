# @graphql-yoga/apollo-link

## 6.2.1

## 6.2.0

## 6.1.1

## 6.1.0

## 6.0.1

## 6.0.0

### Major Changes

- [#4574](https://github.com/graphql-hive/graphql-yoga/pull/4574)
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - ### Breaking Changes
  - **Node**: minimum supported version is now Node 22. Node 18 and 20 are no longer supported.
    Future releases will only support Node >=22.
  - **GraphQL**: minimum supported version is now GraphQL 16. GraphQL 14 and 15 are no longer
    supported.
  - **Request body parsing**: Yoga now limits request bodies to 25,000,000 bytes by default.
    Enforcing this limit streams the body through a byte counter, making POST body parsing
    asynchronous even for an in-memory body. As a result, `yoga.fetch()` can return a Promise where
    it previously returned a synchronous Response, even when all resolvers and plugins are
    synchronous.

  ### Migration
  - If you're on Node 18/20, upgrade to Node 22 or later before upgrading this package.
  - If you're on graphql 14/15, upgrade to graphql 16 or 17 first.
  - Await `yoga.fetch()` and response body parsing instead of relying on synchronous results. Set
    `maxRequestBodySize: false` in `createYoga` to disable the body-size limit and preserve
    synchronous parsing for in-memory bodies, but only if you enforce an appropriate request-body
    limit elsewhere.

- [#4623](https://github.com/graphql-hive/graphql-yoga/pull/4623)
  [`be89d05`](https://github.com/graphql-hive/graphql-yoga/commit/be89d0595fbdc2f8db838befd5d08287fcaad13f)
  Thanks [@ardatan](https://github.com/ardatan)! - ### Dependencies
  - Bump `@graphql-tools/utils` to `^13.1.1`, `@graphql-tools/schema` to `^11.0.0`, and
    `@graphql-tools/executor` to `^4.1.2`.

  ### Incremental delivery

  Yoga maps the GraphQL HTTP `Accept` header through `INCREMENTAL_DELIVERY_SPECS` from
  `@graphql-tools/utils` onto executor `incrementalSpec`. `multipart/mixed;incrementalSpec=v0.2`
  runs the v0.2 payload format and echoes that spec on `Content-Type`.
  `multipart/mixed;deferSpec=20220824` or bare `multipart/mixed` stays on v0.1. An unsupported
  incremental spec yields 406.

  A later incremental spec is a graphql-tools table row plus an executor publisher. Yoga, Hive
  Gateway, and HTTP executors pick it up by bumping `@graphql-tools/utils` /
  `@graphql-tools/executor`.

  ### Breaking Changes
  - `createGraphQLError` is removed. Use `new GraphQLError(message, options)` from `graphql`. To
    attach Yoga's experimental schema coordinate, use `withSchemaCoordinate(error, coordinate)` and
    read with `getSchemaCoordinate` from `@graphql-tools/utils`.
  - `mapMaybePromise` is removed (was exported from Yoga / `@envelop/core`). Use
    `handleMaybePromise` from `@whatwg-node/promise-helpers`.
  - Yoga no longer re-exports helpers that already live upstream:
    - `getSchemaCoordinate` -> `@graphql-tools/utils`
    - `mergeSchemas` -> `@graphql-tools/schema`
    - `DisposableSymbols` -> `@whatwg-node/server`
    - `mapAsyncIterator` / `isPromise` / `fakePromise` / `handleMaybePromise` / `MaybePromise` ->
      `@whatwg-node/promise-helpers`
  - `@envelop/core` `utils` no longer re-exports `mapAsyncIterator` or `isPromise`. Import from
    `@whatwg-node/promise-helpers`.
  - Use `asGetArgumentValuesVariables` / `coerceGetVariableValuesResult` from `@graphql-tools/utils`
    for GraphQL 16/17 `VariableValues` compatibility.

  ### Migration

  ```ts
  import { GraphQLError } from 'graphql'
  import { withSchemaCoordinate } from 'graphql-yoga'
  import { mergeSchemas } from '@graphql-tools/schema'
  import { getSchemaCoordinate } from '@graphql-tools/utils'
  import { handleMaybePromise, isPromise, type MaybePromise } from '@whatwg-node/promise-helpers'
  import { DisposableSymbols } from '@whatwg-node/server'

  throw withSchemaCoordinate(new GraphQLError('not found'), 'Query.user')
  ```

## 5.9.6

## 5.9.5

## 5.9.4

## 5.9.3

### Patch Changes

- [#4604](https://github.com/graphql-hive/graphql-yoga/pull/4604)
  [`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^2.0.16` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/2.0.16)
    (from `^2.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^3.4.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/3.4.1)
    (from `^3.0.0`, in `dependencies`)

## 5.9.2

## 5.9.1

## 5.9.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

## 5.8.0

## 5.7.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

## 5.6.3

## 5.6.2

## 5.6.1

## 5.6.0

## 5.5.0

## 5.4.0

## 5.3.1

## 5.3.0

## 5.2.1

## 5.2.0

## 5.1.2

## 5.1.1

## 5.1.0

## 5.0.0

### Major Changes

- [#4157](https://github.com/graphql-hive/graphql-yoga/pull/4157)
  [`8509a81`](https://github.com/graphql-hive/graphql-yoga/commit/8509a81f1fab91a724f8e5db567c6f1e16e5da3d)
  Thanks [@renovate](https://github.com/apps/renovate)! - Drop Node 18 and Apollo Client v3, not it
  supports Node 20 and Apollo Client v4 or later versions

### Patch Changes

- [#4157](https://github.com/graphql-hive/graphql-yoga/pull/4157)
  [`8509a81`](https://github.com/graphql-hive/graphql-yoga/commit/8509a81f1fab91a724f8e5db567c6f1e16e5da3d)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@apollo/client@^4.0.0` ↗︎](https://www.npmjs.com/package/@apollo/client/v/4.0.0) (from
    `^3.5.9`, in `peerDependencies`)

## 4.2.1

## 4.2.0

## 4.1.0

## 4.0.0

### Major Changes

- [#3998](https://github.com/graphql-hive/graphql-yoga/pull/3998)
  [`8b41a52`](https://github.com/graphql-hive/graphql-yoga/commit/8b41a522917826b7ea24eca97e421b5aaeda6337)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^2.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/2.0.0)
    (from `^1.1.10`, in `dependencies`)

## 3.13.4

## 3.13.3

## 3.13.2

## 3.13.1

## 3.13.0

## 3.12.2

## 3.12.1

## 3.12.0

## 3.11.0

## 3.10.10

## 3.10.9

### Patch Changes

- [#3660](https://github.com/dotansimha/graphql-yoga/pull/3660)
  [`d4cbae1`](https://github.com/dotansimha/graphql-yoga/commit/d4cbae12348a39a2f64d7048dc582ebbaac93a5b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@^2.8.1` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.1) (from
    `^2.5.2`, in `dependencies`)

## 3.10.8

## 3.10.7

## 3.10.6

## 3.10.5

## 3.10.4

## 3.10.3

### Patch Changes

- [#3520](https://github.com/dotansimha/graphql-yoga/pull/3520)
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^1.0.5` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/1.0.5)
    (from `^1.0.3`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^1.1.10` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/1.1.10)
    (from `^1.1.9`, in `dependencies`)

## 3.10.2

### Patch Changes

- [#3501](https://github.com/dotansimha/graphql-yoga/pull/3501)
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^1.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/1.0.3)
    (from `^1.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-http@^1.1.9` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/1.1.9)
    (from `^1.0.4`, in `dependencies`)

- [#3501](https://github.com/dotansimha/graphql-yoga/pull/3501)
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Update transport executors containing
  improvements and fixes

## 3.10.2

## 3.10.1

## 3.10.0

## 3.9.0

## 3.8.0

## 3.7.0

## 3.6.3

## 3.6.2

## 3.6.1

## 3.6.0

## 3.5.0

## 3.4.0

## 3.3.1

## 3.3.0

## 3.2.0

## 3.1.1

## 3.1.0

## 3.0.3

## 3.0.2

## 3.0.1

### Patch Changes

- [#3118](https://github.com/dotansimha/graphql-yoga/pull/3118)
  [`694e78b9`](https://github.com/dotansimha/graphql-yoga/commit/694e78b9e12c6d6275b67e746dce1499046595cb)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^1.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/1.0.4)
    (from `^1.0.0`, in `dependencies`)

- [#3118](https://github.com/dotansimha/graphql-yoga/pull/3118)
  [`694e78b9`](https://github.com/dotansimha/graphql-yoga/commit/694e78b9e12c6d6275b67e746dce1499046595cb)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Bump @graphql-tools/executor-http for better
  SSE stream chunks and messages handling

## 3.0.0

### Major Changes

- [#3063](https://github.com/dotansimha/graphql-yoga/pull/3063)
  [`01430e03`](https://github.com/dotansimha/graphql-yoga/commit/01430e03288f072a9cb09b0b898316b1f5b58a5f)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - **Breaking Change:** Drop support of
  Node.js 16

## 2.0.5

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#2767](https://github.com/dotansimha/graphql-yoga/pull/2767)
  [`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca)
  Thanks [@renovate](https://github.com/apps/renovate)! - Drop support for Node.js 14. Require
  Node.js `>=16`.

## 1.8.1

### Patch Changes

- [#2682](https://github.com/dotansimha/graphql-yoga/pull/2682)
  [`e1a60e21`](https://github.com/dotansimha/graphql-yoga/commit/e1a60e21f10813aa6d0f4673e4eb13979720c2c8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^0.0.9` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.9)
    (from `^0.0.8`, in `dependencies`)

- [#2686](https://github.com/dotansimha/graphql-yoga/pull/2686)
  [`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^0.1.9` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.9)
    (from `^0.1.4`, in `dependencies`)

## 1.8.0

## 1.7.1

## 1.7.0

## 1.6.3

## 1.6.2

## 1.6.1

## 1.6.0

## 1.5.1

## 1.5.0

### Patch Changes

- [#2375](https://github.com/dotansimha/graphql-yoga/pull/2375)
  [`ddb2607d`](https://github.com/dotansimha/graphql-yoga/commit/ddb2607d5495245b360e29e38b826609ff93f2ce)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.4)
    (from `0.1.3`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@0.0.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.7)
    (from `0.0.6`, in `dependencies`)

- [#2379](https://github.com/dotansimha/graphql-yoga/pull/2379)
  [`afd58b74`](https://github.com/dotansimha/graphql-yoga/commit/afd58b746e3bcbe8a619c33316a84108f3ec758e)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@^0.1.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.4)
    (from `0.1.4`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^0.0.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.7)
    (from `0.0.7`, in `dependencies`)

- [#2394](https://github.com/dotansimha/graphql-yoga/pull/2394)
  [`7587d5c5`](https://github.com/dotansimha/graphql-yoga/commit/7587d5c575bffb746d611cbbce36d2ee5cbe4f69)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@^0.0.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.8)
    (from `^0.0.7`, in `dependencies`)

## 1.4.1

### Patch Changes

- [#2353](https://github.com/dotansimha/graphql-yoga/pull/2353)
  [`a8979090`](https://github.com/dotansimha/graphql-yoga/commit/a8979090098444223cd185a9b1fc0570f67974bd)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.1.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.2)
    (from `0.1.1`, in `dependencies`)

- [#2370](https://github.com/dotansimha/graphql-yoga/pull/2370)
  [`49d21f8f`](https://github.com/dotansimha/graphql-yoga/commit/49d21f8fda4eb5ffa6207f2df8d41b94807f2d64)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.1.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.3)
    (from `0.1.2`, in `dependencies`)

## 1.4.0

## 1.3.1

## 1.3.0

### Patch Changes

- [#2316](https://github.com/dotansimha/graphql-yoga/pull/2316)
  [`6ee252db`](https://github.com/dotansimha/graphql-yoga/commit/6ee252dbed6f38840284bbe47c72c453ac8e648b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.1.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.0)
    (from `0.0.8`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@0.0.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.6)
    (from `0.0.5`, in `dependencies`)

- [#2323](https://github.com/dotansimha/graphql-yoga/pull/2323)
  [`0a744fcd`](https://github.com/dotansimha/graphql-yoga/commit/0a744fcda9fb56a09f8286d19b69b0d33feca6c7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.1.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.1.1)
    (from `0.1.0`, in `dependencies`)

## 1.2.1

## 1.2.0

### Patch Changes

- [#2262](https://github.com/dotansimha/graphql-yoga/pull/2262)
  [`2ca0f332`](https://github.com/dotansimha/graphql-yoga/commit/2ca0f3328764d4a156514e0bee3cae9ae1099283)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.0.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.0.8)
    (from `0.0.7`, in `dependencies`)

- [#2266](https://github.com/dotansimha/graphql-yoga/pull/2266)
  [`3e5f688f`](https://github.com/dotansimha/graphql-yoga/commit/3e5f688f2cbe02dd2fb4be69831d268aee52c5b5)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.0.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.0.8)
    (from `0.0.7`, in `dependencies`)

## 1.1.1

## 1.1.0

### Patch Changes

- [#2213](https://github.com/dotansimha/graphql-yoga/pull/2213)
  [`a86aaa0f`](https://github.com/dotansimha/graphql-yoga/commit/a86aaa0f673037e9207ca12e48f54e7e43963a47)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.0.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.0.7)
    (from `0.0.4`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/executor-apollo-link@0.0.5` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-apollo-link/v/0.0.5)
    (from `0.0.3`, in `dependencies`)

## 1.0.1

### Patch Changes

- [#2167](https://github.com/dotansimha/graphql-yoga/pull/2167)
  [`a7bfdf2e`](https://github.com/dotansimha/graphql-yoga/commit/a7bfdf2e7b6c8d4a0578cf4db1770d6e04fb28a8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor-http@0.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor-http/v/0.0.4)
    (from `0.0.3`, in `dependencies`)

## 1.0.0

### Major Changes

- [`87d1070a`](https://github.com/dotansimha/graphql-yoga/commit/87d1070a01e48f45d6afd7ee6b88faf8e5612297)
  Thanks [@ardatan](https://github.com/ardatan)! - New lean Apollo Client link.

### Patch Changes

- [`13ecb7f4`](https://github.com/dotansimha/graphql-yoga/commit/13ecb7f4425152dbcc2e2fcb03adcd910dbaa85b)
  Thanks [@ardatan](https://github.com/ardatan)! - Thinner Client integration packages

## 1.0.0-next.1

### Patch Changes

- [#1996](https://github.com/dotansimha/graphql-yoga/pull/1996)
  [`cedde92f`](https://github.com/dotansimha/graphql-yoga/commit/cedde92fead65bcc4c08bb31d4c2400f92fd83d2)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Support older version of GraphQLjs

## 1.0.0-next.0

### Major Changes

- [#1660](https://github.com/dotansimha/graphql-yoga/pull/1660)
  [`87d1070a`](https://github.com/dotansimha/graphql-yoga/commit/87d1070a01e48f45d6afd7ee6b88faf8e5612297)
  Thanks [@saihaj](https://github.com/saihaj)! - New Apollo Link
