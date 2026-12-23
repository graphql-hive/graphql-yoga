# @graphql-yoga/plugin-apollo-usage-report

## 1.2.1

### Patch Changes

- Updated dependencies
  [[`ca10da0`](https://github.com/graphql-hive/graphql-yoga/commit/ca10da031293ef7b86737fbb9c4914444c68afa3)]:
  - graphql-yoga@6.2.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.2.1

## 1.2.0

### Patch Changes

- Updated dependencies
  [[`69c5b3e`](https://github.com/graphql-hive/graphql-yoga/commit/69c5b3ea0cc21d15ffb73ee1b5870a48e2c595b8)]:
  - graphql-yoga@6.2.0
  - @graphql-yoga/plugin-apollo-inline-trace@4.2.0

## 1.1.1

### Patch Changes

- Updated dependencies
  [[`ce73ba2`](https://github.com/graphql-hive/graphql-yoga/commit/ce73ba2c3b954dd8df9c43c2eaf0d378811fd06d),
  [`3285ba5`](https://github.com/graphql-hive/graphql-yoga/commit/3285ba5d9361f00221f4440d808f389a06b57aa2)]:
  - graphql-yoga@6.1.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.1.1

## 1.1.0

### Patch Changes

- [#4658](https://github.com/graphql-hive/graphql-yoga/pull/4658)
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/promise-helpers@^2.0.2` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.2)
    (from `^2.0.0`, in `dependencies`)
- Updated dependencies
  [[`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`045fc2f`](https://github.com/graphql-hive/graphql-yoga/commit/045fc2f77953d9b81a9e242d8351e9924039b531),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`cfd0092`](https://github.com/graphql-hive/graphql-yoga/commit/cfd00928667ccae8f0418938a2b24a4dae9d3314),
  [`35501fe`](https://github.com/graphql-hive/graphql-yoga/commit/35501fe17bfb15405c64759c7c41adb4559b1679),
  [`807c7af`](https://github.com/graphql-hive/graphql-yoga/commit/807c7afc78151457a09c5940e1985f59f15136f1)]:
  - @graphql-yoga/plugin-apollo-inline-trace@4.1.0
  - graphql-yoga@6.1.0

## 1.0.1

### Patch Changes

- Updated dependencies
  [[`d73f61c`](https://github.com/graphql-hive/graphql-yoga/commit/d73f61cef09d7770282a2b777aa3771db7612f67)]:
  - graphql-yoga@6.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.0.1

## 1.0.0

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

### Minor Changes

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

### Patch Changes

- [#4575](https://github.com/graphql-hive/graphql-yoga/pull/4575)
  [`862447a`](https://github.com/graphql-hive/graphql-yoga/commit/862447ad622be3cf945fe943b506add460eaf674)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Use
  [`@graphql-hive/logger`](https://github.com/graphql-hive/logger) and add correlated, per-request
  logging (closes #4048)

  Every request now gets its own logger, available as `context.log` (and `serverContext.log` in
  plugin hooks), tagged with a `requestId`. Everything logged while handling a request can be
  correlated by that id.

  The request id is taken from the host integration if it already assigned one (e.g. Fastify's
  `request.id`), otherwise from the incoming `x-request-id` header, otherwise generated. It is also
  sent back in the `x-request-id` response header. Configure it with the new `requestId` option:

  ```ts
  createYoga({
    requestId: {
      // don't trust the incoming header, recommended when clients can reach the server directly
      trustHeader: false,
      headerName: 'x-correlation-id',
      generateRequestId: () => myId()
    }
  })
  ```

  Pass `requestId: false` to disable it.

  At the `info` level, a single "Request processed" line is logged per request with the method,
  path, operation name and type, response status, error count and duration. At the `debug` level,
  more details about request processing are logged.

  Masked errors are now logged with the request's logger, so they can be traced back to the request
  that caused them. Custom `maskError` functions receive the request's context as an optional fourth
  argument.

  The `@envelop/newrelic`, `@envelop/auth0`, `@envelop/resource-limitations`, `@envelop/statsd`,
  `@envelop/graphql-jit`, `@envelop/response-cache` and `@envelop/response-cache-cloudflare-kv`
  plugins accept a new `log` option for their own messages, instead of always writing to the
  console.

  `@envelop/response-cache`'s `shouldCacheResult` now also receives the GraphQL `context`.

  ### Breaking Changes
  - The `@graphql-yoga/logger` package has been removed. `graphql-yoga` re-exports `Logger`,
    `MemoryLogWriter` and `LogLevel` from `@graphql-hive/logger` instead.
  - `createLogger` and the `YogaLogger` type are no longer exported. Use `new Logger(options)`
    instead.
  - The `logging` option now takes `boolean | Logger | LogLevel`, where `Logger` is the one from
    `@graphql-hive/logger`.
  - `yoga.logger` has been renamed to `yoga.log`.
  - The `logger` option of `useGraphiQL` and `useHealthCheck` has been removed. They now log through
    the request's logger.
  - `@graphql-yoga/nestjs` now logs through Nest's `Logger` by default instead of not logging at
    all. Pass `logging: false` to keep the previous behaviour. `logging: true` on Fastify no longer
    logs through Fastify's logger, pass it explicitly instead (see below).
  - `@envelop/apollo-federation`, `@envelop/auth0`, `@envelop/graphql-jit`, `@envelop/newrelic`,
    `@envelop/resource-limitations`, `@envelop/response-cache`,
    `@envelop/response-cache-cloudflare-kv` and `@envelop/statsd` now have a peer dependency on
    `@graphql-hive/logger` that you must install.
  - `@envelop/apollo-federation`'s `logger` option now expects a `Logger` from
    `@graphql-hive/logger` and defaults to `new Logger()` instead of `console`.

  ### Migration

  Create loggers with `Logger`:

  ```diff
  - import { createLogger } from 'graphql-yoga';
  + import { Logger } from 'graphql-yoga';

    createYoga({
  -   logging: createLogger('debug'),
  +   logging: new Logger({ level: 'debug' }),
    });
  ```

  Use `log` instead of `logger` on the Yoga instance:

  ```diff
    const plugin = {
      onYogaInit({ yoga }) {
  -     yoga.logger.info('ready');
  +     yoga.log.info('ready');
      },
    };
  ```

  Prefer the request-scoped logger inside resolvers and plugin hooks so the logs carry the request
  id:

  ```ts
  const resolvers = {
    Query: {
      hello: (_, __, context) => {
        context.log.debug('resolving hello')
        return 'world'
      }
    }
  }
  ```

  If you use any of the `@envelop/*` plugins listed above, install the logger:

  ```sh
  npm i @graphql-hive/logger
  ```

  If you depended on `@graphql-yoga/logger` directly, switch to `@graphql-hive/logger`:

  ```diff
  - import { Logger } from '@graphql-yoga/logger';
  + import { Logger } from '@graphql-hive/logger';
  ```

  To keep logging through Fastify's logger in `@graphql-yoga/nestjs`:

  ```ts
  import { Logger } from 'graphql-yoga'
  import { PinoLogWriter } from '@graphql-hive/logger/writers/pino'

  // in your yoga driver options
  logging: new Logger({ writers: [new PinoLogWriter(app.log)] })
  ```

- Updated dependencies
  [[`862447a`](https://github.com/graphql-hive/graphql-yoga/commit/862447ad622be3cf945fe943b506add460eaf674),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b),
  [`be89d05`](https://github.com/graphql-hive/graphql-yoga/commit/be89d0595fbdc2f8db838befd5d08287fcaad13f),
  [`5334079`](https://github.com/graphql-hive/graphql-yoga/commit/5334079167b7e5008f933c8b005bb3617ddb9f86),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)]:
  - graphql-yoga@6.0.0
  - @graphql-yoga/plugin-apollo-inline-trace@4.0.0

## 0.19.6

### Patch Changes

- Updated dependencies
  [[`9294289`](https://github.com/graphql-hive/graphql-yoga/commit/9294289db7063889059ac16ef130480d42997e8a)]:
  - graphql-yoga@5.24.6
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.6

## 0.19.5

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.24.5
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.5

## 0.19.4

### Patch Changes

- [#4607](https://github.com/graphql-hive/graphql-yoga/pull/4607)
  [`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^12.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.3)
    (from `^11.2.2`, in `dependencies`)
- Updated dependencies
  [[`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)]:
  - graphql-yoga@5.24.4
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.4

## 0.19.3

### Patch Changes

- [#4604](https://github.com/graphql-hive/graphql-yoga/pull/4604)
  [`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^11.2.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.2.2)
    (from `^11.2.0`, in `dependencies`)
- Updated dependencies
  [[`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)]:
  - graphql-yoga@5.24.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.3

## 0.19.2

### Patch Changes

- Updated dependencies
  [[`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)]:
  - graphql-yoga@5.24.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.2

## 0.19.1

### Patch Changes

- Updated dependencies
  [[`c6a9aa4`](https://github.com/graphql-hive/graphql-yoga/commit/c6a9aa4bf7e72762e6d296e052912315a0cf38b2)]:
  - graphql-yoga@5.24.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.1

## 0.19.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871),
  [`3763aca`](https://github.com/graphql-hive/graphql-yoga/commit/3763aca9ece351bb65b06babc05263d9a119c8f9)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.0
  - graphql-yoga@5.24.0

## 0.18.0

### Patch Changes

- Updated dependencies
  [[`c80f43c`](https://github.com/graphql-hive/graphql-yoga/commit/c80f43cd6d9924f32ca4256861578c830564dd3d),
  [`d3b4164`](https://github.com/graphql-hive/graphql-yoga/commit/d3b41647cbc8c9266895002cf01ee5bd3b87dc84)]:
  - graphql-yoga@5.23.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.23.0

## 0.17.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.22.0
  - graphql-yoga@5.22.0

## 0.16.3

### Patch Changes

- Updated dependencies
  [[`04014d2`](https://github.com/graphql-hive/graphql-yoga/commit/04014d248ed9300835b1550a0d53ff61d83023b5)]:
  - graphql-yoga@5.21.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.3

## 0.16.2

### Patch Changes

- Updated dependencies
  [[`39b55ba`](https://github.com/graphql-hive/graphql-yoga/commit/39b55bada507c8796e84bdbac1dccc81bce8cff0)]:
  - graphql-yoga@5.21.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.2

## 0.16.1

### Patch Changes

- Updated dependencies
  [[`4b43efd`](https://github.com/graphql-hive/graphql-yoga/commit/4b43efd8f39a7200c4401a5efbd4dbff772b3355)]:
  - graphql-yoga@5.21.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.1

## 0.16.0

### Patch Changes

- Updated dependencies
  [[`e263f7e`](https://github.com/graphql-hive/graphql-yoga/commit/e263f7ec25855fb28fe7da2a94290ec8a0a3589e)]:
  - graphql-yoga@5.21.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.0

## 0.15.0

### Patch Changes

- Updated dependencies
  [[`93f1dc0`](https://github.com/graphql-hive/graphql-yoga/commit/93f1dc0d7231372b86450ab6aefd7e15df32a8c2)]:
  - graphql-yoga@5.20.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.20.0

## 0.14.0

### Patch Changes

- Updated dependencies
  [[`7e0aaf6`](https://github.com/graphql-hive/graphql-yoga/commit/7e0aaf63ab4abc8e3f76f53898c8a85de60c641b)]:
  - graphql-yoga@5.19.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.19.0

## 0.13.1

### Patch Changes

- Updated dependencies
  [[`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e),
  [`9a221c3`](https://github.com/graphql-hive/graphql-yoga/commit/9a221c360c81e8ddda058c1f6a256cbfbe5dd6b9),
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.18.1
  - graphql-yoga@5.18.1

## 0.13.0

### Patch Changes

- Updated dependencies
  [[`3eabd17`](https://github.com/graphql-hive/graphql-yoga/commit/3eabd17faae2d85dae09608370707ba2833052bd)]:
  - graphql-yoga@5.18.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.18.0

## 0.12.1

### Patch Changes

- [#4302](https://github.com/graphql-hive/graphql-yoga/pull/4302)
  [`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)
  Thanks [@beaumontjonathan](https://github.com/beaumontjonathan)! - Bump
  @whatwg-node/promise-helpers to fix missing export unfakePromise

- Updated dependencies
  [[`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)]:
  - graphql-yoga@5.17.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.17.1

## 0.12.0

### Patch Changes

- [#4288](https://github.com/graphql-hive/graphql-yoga/pull/4288)
  [`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.11.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.11.0)
    (from `^10.9.1`, in `dependencies`)
- Updated dependencies
  [[`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb),
  [`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb)]:
  - graphql-yoga@5.17.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.17.0

## 0.11.2

### Patch Changes

- Updated dependencies
  [[`b8d2f70`](https://github.com/graphql-hive/graphql-yoga/commit/b8d2f705a0461ede3ce190c49c4f55f98d5381f2),
  [`ba38629`](https://github.com/graphql-hive/graphql-yoga/commit/ba38629974f7ad353a28efd7ab83b7ffe938881c)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.2
  - graphql-yoga@5.16.2

## 0.11.1

### Patch Changes

- Updated dependencies
  [[`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a),
  [`e1f52b6`](https://github.com/graphql-hive/graphql-yoga/commit/e1f52b656c30e94d13d050a9211740c5b1d49913),
  [`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a)]:
  - graphql-yoga@5.16.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.1

## 0.11.0

### Patch Changes

- Updated dependencies
  [[`a4e1c5f`](https://github.com/graphql-hive/graphql-yoga/commit/a4e1c5f8bfbaada3ffea4a7a2b090ce7e015e715),
  [`0a7a635`](https://github.com/graphql-hive/graphql-yoga/commit/0a7a635f60886e6ecaa9a5e4245c15a00f9d9737)]:
  - graphql-yoga@5.16.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.0

## 0.10.2

### Patch Changes

- [#4113](https://github.com/graphql-hive/graphql-yoga/pull/4113)
  [`9236d45`](https://github.com/graphql-hive/graphql-yoga/commit/9236d4510f3514c6a3e549bc85e48e268e1591dc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.9.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.9.1)
    (from `10.8.6`, in `dependencies`)

- [#4123](https://github.com/graphql-hive/graphql-yoga/pull/4123)
  [`2b09faa`](https://github.com/graphql-hive/graphql-yoga/commit/2b09faa95bee2896db4208eb71540b43a790061a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@apollo/server-gateway-interface@^2.0.0` ↗︎](https://www.npmjs.com/package/@apollo/server-gateway-interface/v/2.0.0)
    (from `^1.1.1`, in `dependencies`)
- Updated dependencies
  [[`e7b8906`](https://github.com/graphql-hive/graphql-yoga/commit/e7b8906d2259c643b61a4fc1d8345df533a64eb9)]:
  - graphql-yoga@5.15.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.2

## 0.10.1

### Patch Changes

- Updated dependencies
  [[`ecd605b`](https://github.com/graphql-hive/graphql-yoga/commit/ecd605bc3d8ae3989dd09be31b89c1f5ae94c8be)]:
  - graphql-yoga@5.15.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.1

## 0.10.0

### Patch Changes

- Updated dependencies
  [[`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5),
  [`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5)]:
  - graphql-yoga@5.15.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.0

## 0.9.0

### Minor Changes

- [#4020](https://github.com/graphql-hive/graphql-yoga/pull/4020)
  [`dcfd110`](https://github.com/graphql-hive/graphql-yoga/commit/dcfd1102cd3d117dfaddc9c66c8340a57b29c49a)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Various improvements of Apollo Usage
  Report plugin. It is now production ready !
  - Report referenced field by types
  - Batched traces
  - Report gzip compression
  - Nonexecutable operations handling to match Apollo's behavior
  - Fix schema ID generation to match Apollo's algorithm

### Patch Changes

- [#4020](https://github.com/graphql-hive/graphql-yoga/pull/4020)
  [`dcfd110`](https://github.com/graphql-hive/graphql-yoga/commit/dcfd1102cd3d117dfaddc9c66c8340a57b29c49a)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Added dependency
    [`@apollo/server-gateway-interface@^1.1.1` ↗︎](https://www.npmjs.com/package/@apollo/server-gateway-interface/v/1.1.1)
    (to `dependencies`)
  - Added dependency
    [`@apollo/utils.usagereporting@^2.1.0` ↗︎](https://www.npmjs.com/package/@apollo/utils.usagereporting/v/2.1.0)
    (to `dependencies`)
  - Added dependency
    [`@graphql-tools/utils@10.9.0-alpha-20250601230319-2f5f24f393b56915c1c913d3f057531f79991587` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.9.0)
    (to `dependencies`)

- [#4078](https://github.com/graphql-hive/graphql-yoga/pull/4078)
  [`eec82d9`](https://github.com/graphql-hive/graphql-yoga/commit/eec82d91941bdd39a98427330014c89272443c31)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@10.9.0-alpha-20250602135508-a77e43b8ef641aa0bd366dfbddc68b4c774f2882` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.9.0)
    (from `10.9.0-alpha-20250601230319-2f5f24f393b56915c1c913d3f057531f79991587`, in `dependencies`)

- [#4088](https://github.com/graphql-hive/graphql-yoga/pull/4088)
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@10.8.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.8.6)
    (from `10.9.0-alpha-20250602135508-a77e43b8ef641aa0bd366dfbddc68b4c774f2882`, in `dependencies`)
- Updated dependencies
  [[`6e04a7f`](https://github.com/graphql-hive/graphql-yoga/commit/6e04a7ff03295d5f12277b8f48428ba61f46f58e),
  [`5f75a42`](https://github.com/graphql-hive/graphql-yoga/commit/5f75a42c8a739fad10f951e2d4953495e93b743e),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.14.0
  - graphql-yoga@5.14.0

## 0.8.6

### Patch Changes

- Updated dependencies
  [[`8b41a52`](https://github.com/graphql-hive/graphql-yoga/commit/8b41a522917826b7ea24eca97e421b5aaeda6337)]:
  - graphql-yoga@5.13.5
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.5

## 0.8.5

### Patch Changes

- [#3995](https://github.com/graphql-hive/graphql-yoga/pull/3995)
  [`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Update whatwg-node packages

  In light of https://github.com/ardatan/whatwg-node/pull/2305. Please upgrade as soon as possible!

- Updated dependencies
  [[`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.4
  - graphql-yoga@5.13.4

## 0.8.4

### Patch Changes

- Updated dependencies
  [[`1773c8c`](https://github.com/graphql-hive/graphql-yoga/commit/1773c8c193e7cf7dc34710da8422fb951c4f4a41),
  [`3a7ef74`](https://github.com/graphql-hive/graphql-yoga/commit/3a7ef74eae1f1926213f671b20521bed14496873)]:
  - graphql-yoga@5.13.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.3

## 0.8.3

### Patch Changes

- Updated dependencies
  [[`abe91bd`](https://github.com/dotansimha/graphql-yoga/commit/abe91bd9039376f50b81babae61bcfb8f7e01a36),
  [`9311842`](https://github.com/dotansimha/graphql-yoga/commit/9311842f82e098404c31921244a74695cd1f2392)]:
  - graphql-yoga@5.13.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.2

## 0.8.2

### Patch Changes

- Updated dependencies
  [[`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565),
  [`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.1
  - graphql-yoga@5.13.1

## 0.8.1

### Patch Changes

- [#3860](https://github.com/dotansimha/graphql-yoga/pull/3860)
  [`9599d45`](https://github.com/dotansimha/graphql-yoga/commit/9599d459a0076edea53e447080da857be7059b7a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Added dependency
    [`@whatwg-node/promise-helpers@^1.2.4` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/1.2.4)
    (to `dependencies`)

## 0.8.0

### Patch Changes

- Updated dependencies
  [[`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`6ed67e8`](https://github.com/dotansimha/graphql-yoga/commit/6ed67e8cd7e5fe6f982096a3056d3336f4a29752)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.0
  - graphql-yoga@5.13.0

## 0.7.3

### Patch Changes

- Updated dependencies
  [[`a6b3de9`](https://github.com/dotansimha/graphql-yoga/commit/a6b3de917ca50806d691330a58ee17e31c87cd2c)]:
  - graphql-yoga@5.12.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.3

## 0.7.2

### Patch Changes

- Updated dependencies
  [[`fbf328c`](https://github.com/dotansimha/graphql-yoga/commit/fbf328c2af38f4d449221bf262561fd76c64db55)]:
  - graphql-yoga@5.12.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.2

## 0.7.1

### Patch Changes

- Updated dependencies
  [[`1d438ce`](https://github.com/dotansimha/graphql-yoga/commit/1d438ce455b6fbee78dc4e9d33c72a4e74384a44)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.1

## 0.7.0

### Patch Changes

- Updated dependencies
  [[`ea63828`](https://github.com/dotansimha/graphql-yoga/commit/ea6382820673b63b80885d5a317900a677bbc29a),
  [`96498ee`](https://github.com/dotansimha/graphql-yoga/commit/96498ee25fd310d781ce006b1fe7064c66e64fc3),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.0
  - graphql-yoga@5.12.0

## 0.6.0

### Patch Changes

- Updated dependencies
  [[`5fd15b8`](https://github.com/dotansimha/graphql-yoga/commit/5fd15b851a0141839346ce918207a607c00ac205),
  [`d13b8a4`](https://github.com/dotansimha/graphql-yoga/commit/d13b8a4a25f665e8484d64214b566e207de73514)]:
  - graphql-yoga@5.11.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.11.0

## 0.5.9

### Patch Changes

- [#3647](https://github.com/dotansimha/graphql-yoga/pull/3647)
  [`31b7754`](https://github.com/dotansimha/graphql-yoga/commit/31b7754fd93d74682576b4f4765385805e78cf17)
  Thanks [@ardatan](https://github.com/ardatan)! - Wait for setting schemaId to prevent race
  condition

- Updated dependencies
  [[`31b7754`](https://github.com/dotansimha/graphql-yoga/commit/31b7754fd93d74682576b4f4765385805e78cf17)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.12

## 0.5.8

### Patch Changes

- Updated dependencies
  [[`1c055f5`](https://github.com/dotansimha/graphql-yoga/commit/1c055f597b59a2c6c6ab8ae10b8e9b771c91c2c1)]:
  - graphql-yoga@5.10.11
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.11

## 0.5.7

### Patch Changes

- [#3660](https://github.com/dotansimha/graphql-yoga/pull/3660)
  [`d4cbae1`](https://github.com/dotansimha/graphql-yoga/commit/d4cbae12348a39a2f64d7048dc582ebbaac93a5b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@^2.8.1` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.1) (from
    `^2.5.2`, in `dependencies`)
- Updated dependencies
  [[`d4cbae1`](https://github.com/dotansimha/graphql-yoga/commit/d4cbae12348a39a2f64d7048dc582ebbaac93a5b)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.10
  - graphql-yoga@5.10.10

## 0.5.6

### Patch Changes

- Updated dependencies
  [[`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3),
  [`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3)]:
  - graphql-yoga@5.10.9
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.9

## 0.5.5

### Patch Changes

- Updated dependencies
  [[`ed344ea`](https://github.com/dotansimha/graphql-yoga/commit/ed344ea7fed85163eba0c636b5b7f64c482ce150)]:
  - graphql-yoga@5.10.8
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.8

## 0.5.4

### Patch Changes

- [#3547](https://github.com/dotansimha/graphql-yoga/pull/3547)
  [`8fee214`](https://github.com/dotansimha/graphql-yoga/commit/8fee214eac4be3e9e18935502d32de69f0a1484e)
  Thanks [@Urigo](https://github.com/Urigo)! - dependencies updates:
  - Removed dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `peerDependencies`)
  - Removed dependency
    [`@whatwg-node/fetch@^0.10.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.10.1)
    (from `peerDependencies`)
- Updated dependencies
  [[`8fee214`](https://github.com/dotansimha/graphql-yoga/commit/8fee214eac4be3e9e18935502d32de69f0a1484e),
  [`1df4912`](https://github.com/dotansimha/graphql-yoga/commit/1df4912693fad5efaf2fe99bf0433c9abc829004)]:
  - graphql-yoga@5.10.7
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.7

## 0.5.3

### Patch Changes

- Updated dependencies
  [[`121ccba`](https://github.com/dotansimha/graphql-yoga/commit/121ccbafcafb7e90d4ec6c210b62a439a040d41a)]:
  - graphql-yoga@5.10.6
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.6

## 0.5.2

### Patch Changes

- [#3549](https://github.com/dotansimha/graphql-yoga/pull/3549)
  [`05fe345`](https://github.com/dotansimha/graphql-yoga/commit/05fe34588fbeb28de847db9d7d58c5a6ae90e36b)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Removed dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `peerDependencies`)
  - Removed dependency
    [`@whatwg-node/fetch@^0.10.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.10.1)
    (from `peerDependencies`)
- Updated dependencies
  [[`eca7cd1`](https://github.com/dotansimha/graphql-yoga/commit/eca7cd1163c58a5505ea371f745cb196f8bb20df),
  [`05fe345`](https://github.com/dotansimha/graphql-yoga/commit/05fe34588fbeb28de847db9d7d58c5a6ae90e36b)]:
  - graphql-yoga@5.10.5
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.5

## 0.5.1

### Patch Changes

- [#3520](https://github.com/dotansimha/graphql-yoga/pull/3520)
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.6.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.6.1)
    (from `^10.0.0`, in `peerDependencies`)
- Updated dependencies
  [[`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7),
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.4
  - graphql-yoga@5.10.4

## 0.5.0

### Minor Changes

- [#3458](https://github.com/dotansimha/graphql-yoga/pull/3458)
  [`cb29c6c`](https://github.com/dotansimha/graphql-yoga/commit/cb29c6c03c83b552a39c3d5a4d2c1de2a9df4bee)
  Thanks [@kroupacz](https://github.com/kroupacz)! - ### Removed
  - **Breaking change** remove option to set `clientName` and `clientVersion` as a static `string`
    in `ApolloUsageReportOptions`

### Patch Changes

- [#3488](https://github.com/dotansimha/graphql-yoga/pull/3488)
  [`a4bc07f`](https://github.com/dotansimha/graphql-yoga/commit/a4bc07ff0120e8f817dd0efec575c1f35021e264)
  Thanks [@kroupacz](https://github.com/kroupacz)! - fixed: move logic from `onEnveloped` hook to
  `onParse` hook (`onParseEnd`) which prevents the `operationName` could be missing.

## 0.4.3

### Patch Changes

- Updated dependencies
  [[`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b),
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)]:
  - graphql-yoga@5.10.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.3

## 0.4.2

### Patch Changes

- Updated dependencies
  [[`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da),
  [`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da)]:
  - graphql-yoga@5.10.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.2

## 0.4.1

### Patch Changes

- [#3479](https://github.com/dotansimha/graphql-yoga/pull/3479)
  [`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.10.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.10.1)
    (from `^0.9.22`, in `peerDependencies`)
- Updated dependencies
  [[`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781),
  [`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.1
  - graphql-yoga@5.10.1

## 0.4.0

### Patch Changes

- [#3455](https://github.com/dotansimha/graphql-yoga/pull/3455)
  [`6e2ab86`](https://github.com/dotansimha/graphql-yoga/commit/6e2ab86060b4e88f8ab80b8b8c7c844c866bb5a0)
  Thanks [@kroupacz](https://github.com/kroupacz)! - - fixed: get specific or the nearest possible
  trace node if something fails at `non-nullable` GraphQL query field

- Updated dependencies
  [[`6e2ab86`](https://github.com/dotansimha/graphql-yoga/commit/6e2ab86060b4e88f8ab80b8b8c7c844c866bb5a0),
  [`f81501c`](https://github.com/dotansimha/graphql-yoga/commit/f81501c70213330323a1d6ee9d45b3206af3675f)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.0
  - graphql-yoga@5.10.0

## 0.3.0

### Patch Changes

- [#3457](https://github.com/dotansimha/graphql-yoga/pull/3457)
  [`2523d9f`](https://github.com/dotansimha/graphql-yoga/commit/2523d9fa954b82e11412918aab2ae6fe7e7611d6)
  Thanks [@kroupacz](https://github.com/kroupacz)! - ### Fixed
  - do not set default values for `clientName` and `clientVersion`
- Updated dependencies
  [[`2523d9f`](https://github.com/dotansimha/graphql-yoga/commit/2523d9fa954b82e11412918aab2ae6fe7e7611d6),
  [`87ee333`](https://github.com/dotansimha/graphql-yoga/commit/87ee333724c0c6e0b9f72aa50e38a0a8a080593f)]:
  - graphql-yoga@5.9.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.9.0

## 0.2.0

### Patch Changes

- [#3445](https://github.com/dotansimha/graphql-yoga/pull/3445)
  [`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.9.22` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.9.22)
    (from `^0.9.17`, in `peerDependencies`)

- [`18fe916`](https://github.com/dotansimha/graphql-yoga/commit/18fe916853fc6192b8b2a607f91b67f3a7cae7bc)
  Thanks [@kroupacz](https://github.com/kroupacz)! - - Send Apollo `clientName`, `clientVersion` and
  `agentVersion` (agent name) with trace.

- Updated dependencies
  [[`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7),
  [`18fe916`](https://github.com/dotansimha/graphql-yoga/commit/18fe916853fc6192b8b2a607f91b67f3a7cae7bc),
  [`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.8.0
  - graphql-yoga@5.8.0

## 0.1.0

### Patch Changes

- Updated dependencies
  [[`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.7.0
  - graphql-yoga@5.7.0
