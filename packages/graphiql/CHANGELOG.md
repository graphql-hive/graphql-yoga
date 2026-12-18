# @graphql-yoga/graphiql

## 5.0.1

### Patch Changes

- [#4698](https://github.com/graphql-hive/graphql-yoga/pull/4698)
  [`11e616d`](https://github.com/graphql-hive/graphql-yoga/commit/11e616dffceefe0bdd86e7c42fe7f53b8ee04215)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency [`graphql@17.1.0` ↗︎](https://www.npmjs.com/package/graphql/v/17.1.0) (from
    `17.0.2`, in `dependencies`)

## 5.0.0

### Major Changes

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

## 4.5.2

### Patch Changes

- [#4607](https://github.com/graphql-hive/graphql-yoga/pull/4607)
  [`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@9.1.12` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.1.12)
    (from `9.0.4`, in `dependencies`)

## 4.5.1

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- [#4578](https://github.com/graphql-hive/graphql-yoga/pull/4578)
  [`d5561d1`](https://github.com/graphql-hive/graphql-yoga/commit/d5561d1c007dc79007f2933c899c31912808068d)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Hide the initial boilerplate if the user has
  set a default query or default tab. (closes #3979)

## 4.5.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

## 4.4.4

### Patch Changes

- [#4286](https://github.com/graphql-hive/graphql-yoga/pull/4286)
  [`083d651`](https://github.com/graphql-hive/graphql-yoga/commit/083d65163a0d4868f0547c06fa366da6b4013eaa)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@9.0.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.0.4)
    (from `9.0.2`, in `dependencies`)

## 4.4.3

### Patch Changes

- [#4267](https://github.com/graphql-hive/graphql-yoga/pull/4267)
  [`dd575b2`](https://github.com/graphql-hive/graphql-yoga/commit/dd575b2fe8b372d0b575750106a319a5195c15b8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.0.2)
    (from `9.0.1`, in `dependencies`)

## 4.4.2

### Patch Changes

- [#4212](https://github.com/graphql-hive/graphql-yoga/pull/4212)
  [`066a2cd`](https://github.com/graphql-hive/graphql-yoga/commit/066a2cdd19260a5d3305ff06a32c69234594ce7c)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`react@19.2.0` ↗︎](https://www.npmjs.com/package/react/v/19.2.0) (from
    `19.1.1`, in `dependencies`)
  - Updated dependency [`react-dom@19.2.0` ↗︎](https://www.npmjs.com/package/react-dom/v/19.2.0)
    (from `19.1.1`, in `dependencies`)

- [#4252](https://github.com/graphql-hive/graphql-yoga/pull/4252)
  [`05f804c`](https://github.com/graphql-hive/graphql-yoga/commit/05f804c50e7c4b18a6bdc746d09c1314bfdd2f71)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@9.0.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.0.1)
    (from `9.0.0`, in `dependencies`)

- [#4257](https://github.com/graphql-hive/graphql-yoga/pull/4257)
  [`b8d02e8`](https://github.com/graphql-hive/graphql-yoga/commit/b8d02e8b655edf88bbbf9e3e474276d0da56701b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`graphql@16.12.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.12.0)
    (from `16.11.0`, in `dependencies`)

- [#4263](https://github.com/graphql-hive/graphql-yoga/pull/4263)
  [`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a)
  Thanks [@ardatan](https://github.com/ardatan)! - Update GraphiQL dependencies

## 4.4.1

### Patch Changes

- [#4033](https://github.com/graphql-hive/graphql-yoga/pull/4033)
  [`7f26c64`](https://github.com/graphql-hive/graphql-yoga/commit/7f26c642f69cd6b02b9b3c8f51aac5524edd921b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/plugin-explorer@5.1.1` ↗︎](https://www.npmjs.com/package/@graphiql/plugin-explorer/v/5.1.1)
    (from `3.2.6`, in `dependencies`)
  - Updated dependency [`graphiql@5.2.0` ↗︎](https://www.npmjs.com/package/graphiql/v/5.2.0) (from
    `3.1.1`, in `dependencies`)
  - Removed dependency
    [`use-url-search-params@2.5.1` ↗︎](https://www.npmjs.com/package/use-url-search-params/v/2.5.1)
    (from `dependencies`)

- [#4136](https://github.com/graphql-hive/graphql-yoga/pull/4136)
  [`2040302`](https://github.com/graphql-hive/graphql-yoga/commit/204030246450b66fd4828254aa2ae68f923cd7bb)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`react@19.1.1` ↗︎](https://www.npmjs.com/package/react/v/19.1.1) (from
    `19.1.0`, in `dependencies`)
  - Updated dependency [`react-dom@19.1.1` ↗︎](https://www.npmjs.com/package/react-dom/v/19.1.1)
    (from `19.1.0`, in `dependencies`)

- [`e7b8906`](https://github.com/graphql-hive/graphql-yoga/commit/e7b8906d2259c643b61a4fc1d8345df533a64eb9)
  Thanks [@ardatan](https://github.com/ardatan)! - Bump URL Loader in GraphiQL to the latest to
  remove extra DOWNSTREAM_SERVICE_ERROR code in the errors

## 4.4.0

### Minor Changes

- [#4114](https://github.com/graphql-hive/graphql-yoga/pull/4114)
  [`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Configurable GraphiQL logo and favicon

## 4.3.6

### Patch Changes

- [#4063](https://github.com/graphql-hive/graphql-yoga/pull/4063)
  [`823918a`](https://github.com/graphql-hive/graphql-yoga/commit/823918a8fb7a4ef9a0a9872d6404b0f0c665f1b4)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/toolkit@0.11.3` ↗︎](https://www.npmjs.com/package/@graphiql/toolkit/v/0.11.3) (from
    `0.11.1`, in `dependencies`)

## 4.3.5

### Patch Changes

- [#3712](https://github.com/dotansimha/graphql-yoga/pull/3712)
  [`1c055f5`](https://github.com/dotansimha/graphql-yoga/commit/1c055f597b59a2c6c6ab8ae10b8e9b771c91c2c1)
  Thanks [@ardatan](https://github.com/ardatan)! - Show deprecated input fields, arguments and all
  other input values in GraphiQL

## 4.3.4

### Patch Changes

- [#3555](https://github.com/dotansimha/graphql-yoga/pull/3555)
  [`c8ff4b3`](https://github.com/dotansimha/graphql-yoga/commit/c8ff4b3dd396bede848a33d6664913c6cce06170)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/toolkit@0.11.1` ↗︎](https://www.npmjs.com/package/@graphiql/toolkit/v/0.11.1) (from
    `0.9.1`, in `dependencies`)
  - Updated dependency [`graphql@16.10.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.10.0)
    (from `16.8.1`, in `dependencies`)
  - Updated dependency [`tslib@2.8.1` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.1) (from
    `2.6.3`, in `dependencies`)

## 4.3.3

### Patch Changes

- [#3526](https://github.com/dotansimha/graphql-yoga/pull/3526)
  [`ccaaf95`](https://github.com/dotansimha/graphql-yoga/commit/ccaaf9576b498a96e3314da61e7f7d96cdb666d7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`react@19.0.0` ↗︎](https://www.npmjs.com/package/react/v/19.0.0) (from
    `18.2.0`, in `dependencies`)
  - Updated dependency [`react-dom@19.0.0` ↗︎](https://www.npmjs.com/package/react-dom/v/19.0.0)
    (from `18.2.0`, in `dependencies`)

## 4.3.2

### Patch Changes

- [#3501](https://github.com/dotansimha/graphql-yoga/pull/3501)
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@^8.0.15` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/8.0.15)
    (from `8.0.2`, in `dependencies`)

- [#3501](https://github.com/dotansimha/graphql-yoga/pull/3501)
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Update transport executors containing
  improvements and fixes

## 4.3.1

### Patch Changes

- [#3338](https://github.com/dotansimha/graphql-yoga/pull/3338)
  [`4252e3d`](https://github.com/dotansimha/graphql-yoga/commit/4252e3d0e664e3c247c709cd47a0645c68dc527a)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency [`tslib@2.6.3` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.3) (to
    `dependencies`)

- [#3346](https://github.com/dotansimha/graphql-yoga/pull/3346)
  [`e98970a`](https://github.com/dotansimha/graphql-yoga/commit/e98970a3829b194dbca7dbbef0654dbb421b324d)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/plugin-explorer@^3.0.0` ↗︎](https://www.npmjs.com/package/@graphiql/plugin-explorer/v/3.0.0)
    (from `^1.0.3`, in `dependencies`)

## 4.3.0

### Minor Changes

- [#3314](https://github.com/dotansimha/graphql-yoga/pull/3314)
  [`d5dfe99`](https://github.com/dotansimha/graphql-yoga/commit/d5dfe99af030a5afac26968ba8dd81dee6df0dc2)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Allow for full customization of the
  GraphiQL page.

  Props from the `YogaGraphiQL` are now forwarded to the underlying GraphiQL components.

  The `graphiql` option field type of the Yoga server as also been updated to document which options
  are configurable from the server side. Only serializable options are available.

- [#3255](https://github.com/dotansimha/graphql-yoga/pull/3255)
  [`7335a82`](https://github.com/dotansimha/graphql-yoga/commit/7335a82a4b0696c464311a5027a43b16c7f68156)
  Thanks [@nissy-dev](https://github.com/nissy-dev)! - support shouldPersistHeaders option in
  GraphiQL plugin

### Patch Changes

- [#3279](https://github.com/dotansimha/graphql-yoga/pull/3279)
  [`5a40b2b`](https://github.com/dotansimha/graphql-yoga/commit/5a40b2b9d6ed0f9883426e24d1c37f43bcfc6e48)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@graphiql/plugin-explorer@^1.0.3` ↗︎](https://www.npmjs.com/package/@graphiql/plugin-explorer/v/1.0.3)
    (from `^0.1.4`, in `dependencies`)
  - Updated dependency
    [`@graphiql/toolkit@0.9.1` ↗︎](https://www.npmjs.com/package/@graphiql/toolkit/v/0.9.1) (from
    `0.8.4`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@8.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/8.0.2)
    (from `8.0.1`, in `dependencies`)
  - Updated dependency [`graphiql@3.1.1` ↗︎](https://www.npmjs.com/package/graphiql/v/3.1.1) (from
    `2.0.7`, in `dependencies`)
  - Updated dependency [`graphql@16.8.1` ↗︎](https://www.npmjs.com/package/graphql/v/16.8.1) (from
    `16.6.0`, in `dependencies`)

## 4.2.1

### Patch Changes

- [#3133](https://github.com/dotansimha/graphql-yoga/pull/3133)
  [`77d107fe`](https://github.com/dotansimha/graphql-yoga/commit/77d107fe1a01044f4ba017ca960bb1bd58407ed7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@8.0.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/8.0.1)
    (from `8.0.0`, in `dependencies`)

- [#3133](https://github.com/dotansimha/graphql-yoga/pull/3133)
  [`77d107fe`](https://github.com/dotansimha/graphql-yoga/commit/77d107fe1a01044f4ba017ca960bb1bd58407ed7)
  Thanks [@ardatan](https://github.com/ardatan)! - Update HTTP Executor and add `method` and
  `useGETForQueries` to GraphiQL options

## 4.2.0

### Minor Changes

- [#3057](https://github.com/dotansimha/graphql-yoga/pull/3057)
  [`3d269070`](https://github.com/dotansimha/graphql-yoga/commit/3d269070f76d388f4d652d26e6ce8e650965de60)
  Thanks [@saihaj](https://github.com/saihaj)! - make React available in the window object

## 4.1.1

### Patch Changes

- [#2959](https://github.com/dotansimha/graphql-yoga/pull/2959)
  [`eba29911`](https://github.com/dotansimha/graphql-yoga/commit/eba29911369bb465a81c261b089079b4f6018532)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Use correct subscriptions endpoint in Yoga
  GraphiQL

## 4.1.0

### Minor Changes

- [#2842](https://github.com/dotansimha/graphql-yoga/pull/2842)
  [`8e8168f3`](https://github.com/dotansimha/graphql-yoga/commit/8e8168f30a7301073ad219255b4a9abec53031bb)
  Thanks [@saihaj](https://github.com/saihaj)! - allow customizing Logo using prop

## 4.0.0

### Major Changes

- [#2767](https://github.com/dotansimha/graphql-yoga/pull/2767)
  [`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca)
  Thanks [@renovate](https://github.com/apps/renovate)! - Drop support for Node.js 14. Require
  Node.js `>=16`.

- [#2775](https://github.com/dotansimha/graphql-yoga/pull/2775)
  [`dd699c4b`](https://github.com/dotansimha/graphql-yoga/commit/dd699c4bcef24b373ee49237c187df3f093e1dfc)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - GRAPHQL_SSE is the default subscription
  protocol

## 3.0.12

### Patch Changes

- [#2682](https://github.com/dotansimha/graphql-yoga/pull/2682)
  [`e1a60e21`](https://github.com/dotansimha/graphql-yoga/commit/e1a60e21f10813aa6d0f4673e4eb13979720c2c8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.18` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.18)
    (from `7.17.17`, in `dependencies`)

## 3.0.11

### Patch Changes

- [#2652](https://github.com/dotansimha/graphql-yoga/pull/2652)
  [`ebb65b14`](https://github.com/dotansimha/graphql-yoga/commit/ebb65b14b29bbb4c50c6bb242262444315e99a73)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.15` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.15)
    (from `7.17.14`, in `dependencies`)

- [#2654](https://github.com/dotansimha/graphql-yoga/pull/2654)
  [`8b6a1370`](https://github.com/dotansimha/graphql-yoga/commit/8b6a13700d44734f25ac433e59360a0213d30a46)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.16` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.16)
    (from `7.17.15`, in `dependencies`)

- [#2659](https://github.com/dotansimha/graphql-yoga/pull/2659)
  [`495be125`](https://github.com/dotansimha/graphql-yoga/commit/495be1253c39c2e151826a33a20e28d91c14ca92)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.17` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.17)
    (from `7.17.16`, in `dependencies`)

## 3.0.10

### Patch Changes

- [#2608](https://github.com/dotansimha/graphql-yoga/pull/2608)
  [`c3127f01`](https://github.com/dotansimha/graphql-yoga/commit/c3127f015e335b62b9fa77ada0cc15c92c659392)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/toolkit@0.8.3` ↗︎](https://www.npmjs.com/package/@graphiql/toolkit/v/0.8.3) (from
    `0.8.2`, in `dependencies`)

## 3.0.9

### Patch Changes

- [#2542](https://github.com/dotansimha/graphql-yoga/pull/2542)
  [`73e80c13`](https://github.com/dotansimha/graphql-yoga/commit/73e80c133621de6c800820df201650dc833ee8a4)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.14` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.14)
    (from `7.17.13`, in `dependencies`)

## 3.0.8

### Patch Changes

- [#2522](https://github.com/dotansimha/graphql-yoga/pull/2522)
  [`96eabed8`](https://github.com/dotansimha/graphql-yoga/commit/96eabed880306aac6bf1f4a7512760a74287fb7b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphiql/toolkit@0.8.2` ↗︎](https://www.npmjs.com/package/@graphiql/toolkit/v/0.8.2) (from
    `0.8.0`, in `dependencies`)

## 3.0.7

### Patch Changes

- [#2434](https://github.com/dotansimha/graphql-yoga/pull/2434)
  [`02e72d64`](https://github.com/dotansimha/graphql-yoga/commit/02e72d64a4cb1ca7855520c609086d2b73fc67c6)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.13)
    (from `7.17.12`, in `dependencies`)

## 3.0.6

### Patch Changes

- [#2375](https://github.com/dotansimha/graphql-yoga/pull/2375)
  [`ddb2607d`](https://github.com/dotansimha/graphql-yoga/commit/ddb2607d5495245b360e29e38b826609ff93f2ce)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.8)
    (from `7.17.7`, in `dependencies`)

- [#2381](https://github.com/dotansimha/graphql-yoga/pull/2381)
  [`fb72f3c6`](https://github.com/dotansimha/graphql-yoga/commit/fb72f3c611d9dba633d96748d8c8609651f932ea)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.9` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.9)
    (from `7.17.8`, in `dependencies`)

- [#2394](https://github.com/dotansimha/graphql-yoga/pull/2394)
  [`7587d5c5`](https://github.com/dotansimha/graphql-yoga/commit/7587d5c575bffb746d611cbbce36d2ee5cbe4f69)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.10` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.10)
    (from `7.17.9`, in `dependencies`)

- [#2406](https://github.com/dotansimha/graphql-yoga/pull/2406)
  [`d5695d91`](https://github.com/dotansimha/graphql-yoga/commit/d5695d918397bdf61e2c694a60619055a00d82c0)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.11` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.11)
    (from `7.17.10`, in `dependencies`)

- [#2424](https://github.com/dotansimha/graphql-yoga/pull/2424)
  [`75ef3c74`](https://github.com/dotansimha/graphql-yoga/commit/75ef3c743faea98d3b1c0e6696a6f12e3174fe99)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.12` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.12)
    (from `7.17.11`, in `dependencies`)

## 3.0.5

### Patch Changes

- [#2353](https://github.com/dotansimha/graphql-yoga/pull/2353)
  [`a8979090`](https://github.com/dotansimha/graphql-yoga/commit/a8979090098444223cd185a9b1fc0570f67974bd)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.6)
    (from `7.17.3`, in `dependencies`)

- [#2370](https://github.com/dotansimha/graphql-yoga/pull/2370)
  [`49d21f8f`](https://github.com/dotansimha/graphql-yoga/commit/49d21f8fda4eb5ffa6207f2df8d41b94807f2d64)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.7` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.7)
    (from `7.17.6`, in `dependencies`)

## 3.0.4

### Patch Changes

- [#2316](https://github.com/dotansimha/graphql-yoga/pull/2316)
  [`6ee252db`](https://github.com/dotansimha/graphql-yoga/commit/6ee252dbed6f38840284bbe47c72c453ac8e648b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.1)
    (from `7.16.29`, in `dependencies`)

- [#2323](https://github.com/dotansimha/graphql-yoga/pull/2323)
  [`0a744fcd`](https://github.com/dotansimha/graphql-yoga/commit/0a744fcda9fb56a09f8286d19b69b0d33feca6c7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.2)
    (from `7.17.1`, in `dependencies`)

- [#2329](https://github.com/dotansimha/graphql-yoga/pull/2329)
  [`caa6276d`](https://github.com/dotansimha/graphql-yoga/commit/caa6276d886f06a6d758b0667f6f45222893ae8f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.17.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.17.3)
    (from `7.17.2`, in `dependencies`)

## 3.0.3

### Patch Changes

- [#2262](https://github.com/dotansimha/graphql-yoga/pull/2262)
  [`2ca0f332`](https://github.com/dotansimha/graphql-yoga/commit/2ca0f3328764d4a156514e0bee3cae9ae1099283)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.16.29` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.16.29)
    (from `7.16.28`, in `dependencies`)

- [#2266](https://github.com/dotansimha/graphql-yoga/pull/2266)
  [`3e5f688f`](https://github.com/dotansimha/graphql-yoga/commit/3e5f688f2cbe02dd2fb4be69831d268aee52c5b5)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.16.29` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.16.29)
    (from `7.16.28`, in `dependencies`)

## 3.0.2

### Patch Changes

- [#2213](https://github.com/dotansimha/graphql-yoga/pull/2213)
  [`a86aaa0f`](https://github.com/dotansimha/graphql-yoga/commit/a86aaa0f673037e9207ca12e48f54e7e43963a47)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.16.28` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.16.28)
    (from `7.16.22`, in `dependencies`)

## 3.0.1

### Patch Changes

- [#2167](https://github.com/dotansimha/graphql-yoga/pull/2167)
  [`a7bfdf2e`](https://github.com/dotansimha/graphql-yoga/commit/a7bfdf2e7b6c8d4a0578cf4db1770d6e04fb28a8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.16.20` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.16.20)
    (from `7.16.19`, in `dependencies`)

- [#2183](https://github.com/dotansimha/graphql-yoga/pull/2183)
  [`e3ace6e7`](https://github.com/dotansimha/graphql-yoga/commit/e3ace6e794a8aed6b62dbee4446edbafa46e036c)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/url-loader@7.16.22` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/7.16.22)
    (from `7.16.20`, in `dependencies`)

- [#2172](https://github.com/dotansimha/graphql-yoga/pull/2172)
  [`62fc9e43`](https://github.com/dotansimha/graphql-yoga/commit/62fc9e43f0c6714139b32dd2ee33c2895281df2e)
  Thanks [@tuanpt-0634](https://github.com/tuanpt-0634)! - - fix: enable graphiql schema
  description, default headers prop

## 3.0.0

### Major Changes

- [#1777](https://github.com/dotansimha/graphql-yoga/pull/1777)
  [`418f8388`](https://github.com/dotansimha/graphql-yoga/commit/418f8388ba03341ce51bc166ff86755983d5e0b7)
  Thanks [@saihaj](https://github.com/saihaj)! - Upgrade to GraphiQL v2.

## 3.0.0-next.3

### Patch Changes

- [#2051](https://github.com/dotansimha/graphql-yoga/pull/2051)
  [`7a5f92c1`](https://github.com/dotansimha/graphql-yoga/commit/7a5f92c163cfd75197f72240440a2e05569b7407)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Dedent GraphiQL placeholder text

## 3.0.0-next.2

### Patch Changes

- [#1996](https://github.com/dotansimha/graphql-yoga/pull/1996)
  [`cedde92f`](https://github.com/dotansimha/graphql-yoga/commit/cedde92fead65bcc4c08bb31d4c2400f92fd83d2)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Support older version of GraphQLjs

## 3.0.0-next.1

### Patch Changes

- [`64e06d74`](https://github.com/dotansimha/graphql-yoga/commit/64e06d74132a118f30b42b51c0e71abced0506a4)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix execute/stop button

## 3.0.0-next.0

### Major Changes

- [#1777](https://github.com/dotansimha/graphql-yoga/pull/1777)
  [`418f8388`](https://github.com/dotansimha/graphql-yoga/commit/418f8388ba03341ce51bc166ff86755983d5e0b7)
  Thanks [@saihaj](https://github.com/saihaj)! - upgrade to GraphiQL v2

## 2.4.2

### Patch Changes

- [#1537](https://github.com/dotansimha/graphql-yoga/pull/1537)
  [`6605d9fc`](https://github.com/dotansimha/graphql-yoga/commit/6605d9fc965f23c7c6d7f5d03be77fdeb2685c22)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency [`react@18.2.0` ↗︎](https://www.npmjs.com/package/react/v/18.2.0) (from
    `17.0.2`, in `dependencies`)
  - Updated dependency [`react-dom@18.2.0` ↗︎](https://www.npmjs.com/package/react-dom/v/18.2.0)
    (from `17.0.2`, in `dependencies`)

## 2.4.1

### Patch Changes

- [#1611](https://github.com/dotansimha/graphql-yoga/pull/1611)
  [`eba1af0`](https://github.com/dotansimha/graphql-yoga/commit/eba1af0aeb1d359cc16cf4e04ade2f9b6b8d157f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`graphql@16.6.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.6.0) (from
    `16.5.0`, in `dependencies`)

## 2.4.0

### Minor Changes

- bcda7fd: New "additionalHeaders" property to GraphiQL

## 2.3.0

### Minor Changes

- 4aaf814: feat(graphiql): ability to choose WS over SSE

## 2.2.0

### Minor Changes

- 32e2e40: Thanks to the recent release of DataLoader, we don't need to setImmediate for browser
  environments anymore.

## 2.1.0

### Minor Changes

- 2739db2: Update to latest GraphiQL 1.8.4
- f6bcbd1: Show BigInt correctly in the result pane.

### Patch Changes

- f6bcbd1: Load GraphiQL from CDN in order to reduce bundle size.

  If you need to use GraphiQL in an offline environment please follow the instructions in the docs
  for installing `@graphql-yoga/render-graphiql`.

  https://www.graphql-yoga.com/docs/features/graphiql#offline-usage

- e207079: Defaults to the current pathname for the GraphQL endpoint.

## 2.0.0

### Major Changes

- 799a050: Improve caret color, add hover colors and add some paddings
- a665e1e: feat(graphiql): better colors and ability to change title
- 6d60ebf: add tabs to GraphiQL

### Patch Changes

- de1693e: trigger release

## 0.1.0-beta.3

### Minor Changes

- 6d60ebf: add tabs to GraphiQL

## 0.1.0-beta.2

### Minor Changes

- 799a050: Improve caret color, add hover colors and add some paddings

## 0.1.0-beta.1

### Minor Changes

- a665e1e: feat(graphiql): better colors and ability to change title

## 0.0.1-beta.0

### Patch Changes

- de1693e: trigger release
