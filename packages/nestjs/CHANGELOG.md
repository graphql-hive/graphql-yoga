# @graphql-yoga/nestjs

## 5.2.1

### Patch Changes

- Updated dependencies
  [[`ca10da0`](https://github.com/graphql-hive/graphql-yoga/commit/ca10da031293ef7b86737fbb9c4914444c68afa3)]:
  - graphql-yoga@6.2.1

## 5.2.0

### Patch Changes

- [`6ec169b`](https://github.com/graphql-hive/graphql-yoga/commit/6ec169bf30c178083a680e666ddd5d5b23f766c0)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Fix a security issue (GHSA-c266-vqjr-j7f8)
  where `AbstractYogaDriver` silently forced `maskedErrors: false` whenever the developer did not
  set the option, overriding graphql-yoga's safe-by-default error masking. This caused raw, unmasked
  error messages (potentially including stack traces, connection strings, or other sensitive
  details) to be sent to clients. The driver now preserves `createYoga`'s own default (masking
  enabled) unless `maskedErrors` is explicitly set.

- Updated dependencies
  [[`69c5b3e`](https://github.com/graphql-hive/graphql-yoga/commit/69c5b3ea0cc21d15ffb73ee1b5870a48e2c595b8)]:
  - graphql-yoga@6.2.0

## 5.1.1

### Patch Changes

- Updated dependencies
  [[`ce73ba2`](https://github.com/graphql-hive/graphql-yoga/commit/ce73ba2c3b954dd8df9c43c2eaf0d378811fd06d),
  [`3285ba5`](https://github.com/graphql-hive/graphql-yoga/commit/3285ba5d9361f00221f4440d808f389a06b57aa2)]:
  - graphql-yoga@6.1.1

## 5.1.0

### Minor Changes

- [#4644](https://github.com/graphql-hive/graphql-yoga/pull/4644)
  [`50712e4`](https://github.com/graphql-hive/graphql-yoga/commit/50712e41d7e3f8c195237b62169c1913de880f82)
  Thanks [@jfairley](https://github.com/jfairley)! - Support the `@nestjs/platform-node` HTTP
  adapter (`'node'` platform)

### Patch Changes

- Updated dependencies
  [[`045fc2f`](https://github.com/graphql-hive/graphql-yoga/commit/045fc2f77953d9b81a9e242d8351e9924039b531),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`cfd0092`](https://github.com/graphql-hive/graphql-yoga/commit/cfd00928667ccae8f0418938a2b24a4dae9d3314),
  [`35501fe`](https://github.com/graphql-hive/graphql-yoga/commit/35501fe17bfb15405c64759c7c41adb4559b1679),
  [`807c7af`](https://github.com/graphql-hive/graphql-yoga/commit/807c7afc78151457a09c5940e1985f59f15136f1)]:
  - graphql-yoga@6.1.0

## 5.0.1

### Patch Changes

- Updated dependencies
  [[`d73f61c`](https://github.com/graphql-hive/graphql-yoga/commit/d73f61cef09d7770282a2b777aa3771db7612f67)]:
  - graphql-yoga@6.0.1

## 5.0.0

### Major Changes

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

### Patch Changes

- Updated dependencies
  [[`862447a`](https://github.com/graphql-hive/graphql-yoga/commit/862447ad622be3cf945fe943b506add460eaf674),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b),
  [`be89d05`](https://github.com/graphql-hive/graphql-yoga/commit/be89d0595fbdc2f8db838befd5d08287fcaad13f),
  [`5334079`](https://github.com/graphql-hive/graphql-yoga/commit/5334079167b7e5008f933c8b005bb3617ddb9f86),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)]:
  - graphql-yoga@6.0.0

## 4.0.4

### Patch Changes

- Updated dependencies
  [[`9294289`](https://github.com/graphql-hive/graphql-yoga/commit/9294289db7063889059ac16ef130480d42997e8a)]:
  - graphql-yoga@5.24.6

## 4.0.3

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.24.5

## 4.0.2

### Patch Changes

- Updated dependencies
  [[`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)]:
  - graphql-yoga@5.24.4

## 4.0.1

### Patch Changes

- Updated dependencies
  [[`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)]:
  - graphql-yoga@5.24.3

## 4.0.0

### Major Changes

- [#4589](https://github.com/graphql-hive/graphql-yoga/pull/4589)
  [`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Remove the built-in `subscriptions` driver
  option and its `graphql-ws` / `subscriptions-transport-ws` wiring (previously implemented via
  `@nestjs/graphql`'s `GqlSubscriptionService`).

  Fix open handle leak in multipart tests.

  `@nestjs/graphql` v14 (required for NestJS 12 support) dropped server-side support for
  `subscriptions-transport-ws`, and the driver-level `graphql-ws` integration held a socket open
  after shutdown. Rather than keep a partial, driver-managed subscriptions setup, `YogaDriver` and
  `YogaFederationDriver` no longer accept a `subscriptions` option. Wire up subscriptions yourself
  using GraphQL Yoga's own subscription support (e.g. the `graphql-ws` package, or
  `@graphql-yoga/plugin-graphql-sse`) the same way you would for a standalone `graphql-yoga` server.

### Patch Changes

- [#4589](https://github.com/graphql-hive/graphql-yoga/pull/4589)
  [`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - dependencies updates:
  - Updated dependency
    [`@nestjs/common@^12.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/common/v/12.0.0) (from
    `^11.0.0`, in `peerDependencies`)
  - Updated dependency
    [`@nestjs/core@^12.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/core/v/12.0.0) (from
    `^11.0.0`, in `peerDependencies`)
  - Updated dependency
    [`@nestjs/graphql@^14.0.1` ↗︎](https://www.npmjs.com/package/@nestjs/graphql/v/14.0.1) (from
    `^13.0.0`, in `peerDependencies`)
- Updated dependencies
  [[`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)]:
  - graphql-yoga@5.24.2

## 3.25.1

### Patch Changes

- Updated dependencies
  [[`c6a9aa4`](https://github.com/graphql-hive/graphql-yoga/commit/c6a9aa4bf7e72762e6d296e052912315a0cf38b2)]:
  - graphql-yoga@5.24.1

## 3.25.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871),
  [`3763aca`](https://github.com/graphql-hive/graphql-yoga/commit/3763aca9ece351bb65b06babc05263d9a119c8f9)]:
  - graphql-yoga@5.24.0

## 3.24.0

### Patch Changes

- Updated dependencies
  [[`c80f43c`](https://github.com/graphql-hive/graphql-yoga/commit/c80f43cd6d9924f32ca4256861578c830564dd3d),
  [`d3b4164`](https://github.com/graphql-hive/graphql-yoga/commit/d3b41647cbc8c9266895002cf01ee5bd3b87dc84)]:
  - graphql-yoga@5.23.0

## 3.23.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - graphql-yoga@5.22.0

## 3.22.3

### Patch Changes

- Updated dependencies
  [[`04014d2`](https://github.com/graphql-hive/graphql-yoga/commit/04014d248ed9300835b1550a0d53ff61d83023b5)]:
  - graphql-yoga@5.21.3

## 3.22.2

### Patch Changes

- Updated dependencies
  [[`39b55ba`](https://github.com/graphql-hive/graphql-yoga/commit/39b55bada507c8796e84bdbac1dccc81bce8cff0)]:
  - graphql-yoga@5.21.2

## 3.22.1

### Patch Changes

- Updated dependencies
  [[`4b43efd`](https://github.com/graphql-hive/graphql-yoga/commit/4b43efd8f39a7200c4401a5efbd4dbff772b3355)]:
  - graphql-yoga@5.21.1

## 3.22.0

### Patch Changes

- Updated dependencies
  [[`e263f7e`](https://github.com/graphql-hive/graphql-yoga/commit/e263f7ec25855fb28fe7da2a94290ec8a0a3589e)]:
  - graphql-yoga@5.21.0

## 3.21.0

### Patch Changes

- Updated dependencies
  [[`93f1dc0`](https://github.com/graphql-hive/graphql-yoga/commit/93f1dc0d7231372b86450ab6aefd7e15df32a8c2)]:
  - graphql-yoga@5.20.0

## 3.20.0

### Patch Changes

- Updated dependencies
  [[`7e0aaf6`](https://github.com/graphql-hive/graphql-yoga/commit/7e0aaf63ab4abc8e3f76f53898c8a85de60c641b)]:
  - graphql-yoga@5.19.0

## 3.19.1

### Patch Changes

- Updated dependencies
  [[`9a221c3`](https://github.com/graphql-hive/graphql-yoga/commit/9a221c360c81e8ddda058c1f6a256cbfbe5dd6b9),
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)]:
  - graphql-yoga@5.18.1

## 3.19.0

### Patch Changes

- Updated dependencies
  [[`3eabd17`](https://github.com/graphql-hive/graphql-yoga/commit/3eabd17faae2d85dae09608370707ba2833052bd)]:
  - graphql-yoga@5.18.0

## 3.18.1

### Patch Changes

- Updated dependencies
  [[`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)]:
  - graphql-yoga@5.17.1

## 3.18.0

### Patch Changes

- Updated dependencies
  [[`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb),
  [`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb)]:
  - graphql-yoga@5.17.0

## 3.17.1

### Patch Changes

- Updated dependencies
  [[`ba38629`](https://github.com/graphql-hive/graphql-yoga/commit/ba38629974f7ad353a28efd7ab83b7ffe938881c)]:
  - graphql-yoga@5.16.2

## 3.17.0

### Minor Changes

- [#4182](https://github.com/graphql-hive/graphql-yoga/pull/4182)
  [`3705256`](https://github.com/graphql-hive/graphql-yoga/commit/370525642b908d78c1d6238bf12c033a18cad0cd)
  Thanks [@Kalos-S](https://github.com/Kalos-S)! - Remove unused graphqlEndpoint NestJS driver
  option

### Patch Changes

- Updated dependencies
  [[`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a),
  [`e1f52b6`](https://github.com/graphql-hive/graphql-yoga/commit/e1f52b656c30e94d13d050a9211740c5b1d49913),
  [`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a)]:
  - graphql-yoga@5.16.1

## 3.16.0

### Patch Changes

- Updated dependencies
  [[`a4e1c5f`](https://github.com/graphql-hive/graphql-yoga/commit/a4e1c5f8bfbaada3ffea4a7a2b090ce7e015e715),
  [`0a7a635`](https://github.com/graphql-hive/graphql-yoga/commit/0a7a635f60886e6ecaa9a5e4245c15a00f9d9737)]:
  - graphql-yoga@5.16.0

## 3.15.2

### Patch Changes

- Updated dependencies
  [[`e7b8906`](https://github.com/graphql-hive/graphql-yoga/commit/e7b8906d2259c643b61a4fc1d8345df533a64eb9)]:
  - graphql-yoga@5.15.2

## 3.15.1

### Patch Changes

- Updated dependencies
  [[`ecd605b`](https://github.com/graphql-hive/graphql-yoga/commit/ecd605bc3d8ae3989dd09be31b89c1f5ae94c8be)]:
  - graphql-yoga@5.15.1

## 3.15.0

### Patch Changes

- Updated dependencies
  [[`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5),
  [`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5)]:
  - graphql-yoga@5.15.0

## 3.14.0

### Patch Changes

- Updated dependencies
  [[`5f75a42`](https://github.com/graphql-hive/graphql-yoga/commit/5f75a42c8a739fad10f951e2d4953495e93b743e),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)]:
  - graphql-yoga@5.14.0

## 3.13.5

### Patch Changes

- Updated dependencies
  [[`8b41a52`](https://github.com/graphql-hive/graphql-yoga/commit/8b41a522917826b7ea24eca97e421b5aaeda6337)]:
  - graphql-yoga@5.13.5

## 3.13.4

### Patch Changes

- [#3995](https://github.com/graphql-hive/graphql-yoga/pull/3995)
  [`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Update whatwg-node packages

  In light of https://github.com/ardatan/whatwg-node/pull/2305. Please upgrade as soon as possible!

- Updated dependencies
  [[`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)]:
  - graphql-yoga@5.13.4

## 3.13.3

### Patch Changes

- Updated dependencies
  [[`1773c8c`](https://github.com/graphql-hive/graphql-yoga/commit/1773c8c193e7cf7dc34710da8422fb951c4f4a41),
  [`3a7ef74`](https://github.com/graphql-hive/graphql-yoga/commit/3a7ef74eae1f1926213f671b20521bed14496873)]:
  - graphql-yoga@5.13.3

## 3.13.2

### Patch Changes

- Updated dependencies
  [[`abe91bd`](https://github.com/dotansimha/graphql-yoga/commit/abe91bd9039376f50b81babae61bcfb8f7e01a36),
  [`9311842`](https://github.com/dotansimha/graphql-yoga/commit/9311842f82e098404c31921244a74695cd1f2392)]:
  - graphql-yoga@5.13.2

## 3.13.1

### Patch Changes

- Updated dependencies
  [[`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)]:
  - graphql-yoga@5.13.1

## 3.13.0

### Patch Changes

- Updated dependencies
  [[`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`6ed67e8`](https://github.com/dotansimha/graphql-yoga/commit/6ed67e8cd7e5fe6f982096a3056d3336f4a29752)]:
  - graphql-yoga@5.13.0

## 3.12.2

### Patch Changes

- Updated dependencies
  [[`a6b3de9`](https://github.com/dotansimha/graphql-yoga/commit/a6b3de917ca50806d691330a58ee17e31c87cd2c)]:
  - graphql-yoga@5.12.2

## 3.12.1

### Patch Changes

- Updated dependencies
  [[`fbf328c`](https://github.com/dotansimha/graphql-yoga/commit/fbf328c2af38f4d449221bf262561fd76c64db55)]:
  - graphql-yoga@5.12.1

## 3.12.0

### Patch Changes

- Updated dependencies
  [[`96498ee`](https://github.com/dotansimha/graphql-yoga/commit/96498ee25fd310d781ce006b1fe7064c66e64fc3),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b)]:
  - graphql-yoga@5.12.0

## 3.11.0

### Patch Changes

- Updated dependencies
  [[`5fd15b8`](https://github.com/dotansimha/graphql-yoga/commit/5fd15b851a0141839346ce918207a607c00ac205),
  [`d13b8a4`](https://github.com/dotansimha/graphql-yoga/commit/d13b8a4a25f665e8484d64214b566e207de73514)]:
  - graphql-yoga@5.11.0

## 3.10.12

### Patch Changes

- Updated dependencies
  [[`1c055f5`](https://github.com/dotansimha/graphql-yoga/commit/1c055f597b59a2c6c6ab8ae10b8e9b771c91c2c1)]:
  - graphql-yoga@5.10.11

## 3.10.11

### Patch Changes

- [#3676](https://github.com/dotansimha/graphql-yoga/pull/3676)
  [`c9b167b`](https://github.com/dotansimha/graphql-yoga/commit/c9b167bc8fdf8478649f6507426b336836098c11)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@nestjs/graphql@^13.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/graphql/v/13.0.0) (from
    `^12.0.0`, in `peerDependencies`)

## 3.10.10

### Patch Changes

- [#3666](https://github.com/dotansimha/graphql-yoga/pull/3666)
  [`356d5f2`](https://github.com/dotansimha/graphql-yoga/commit/356d5f2be30b6a73fc1a4d7efab57a4213728684)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@nestjs/common@^11.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/common/v/11.0.0) (from
    `^10.0.0`, in `peerDependencies`)
  - Updated dependency
    [`@nestjs/core@^11.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/core/v/11.0.0) (from
    `^10.0.0`, in `peerDependencies`)
- Updated dependencies []:
  - graphql-yoga@5.10.10

## 3.10.9

### Patch Changes

- Updated dependencies
  [[`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3),
  [`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3)]:
  - graphql-yoga@5.10.9

## 3.10.8

### Patch Changes

- Updated dependencies
  [[`ed344ea`](https://github.com/dotansimha/graphql-yoga/commit/ed344ea7fed85163eba0c636b5b7f64c482ce150)]:
  - graphql-yoga@5.10.8

## 3.10.7

### Patch Changes

- Updated dependencies
  [[`8fee214`](https://github.com/dotansimha/graphql-yoga/commit/8fee214eac4be3e9e18935502d32de69f0a1484e),
  [`1df4912`](https://github.com/dotansimha/graphql-yoga/commit/1df4912693fad5efaf2fe99bf0433c9abc829004)]:
  - graphql-yoga@5.10.7

## 3.10.6

### Patch Changes

- Updated dependencies
  [[`121ccba`](https://github.com/dotansimha/graphql-yoga/commit/121ccbafcafb7e90d4ec6c210b62a439a040d41a)]:
  - graphql-yoga@5.10.6

## 3.10.5

### Patch Changes

- Updated dependencies
  [[`eca7cd1`](https://github.com/dotansimha/graphql-yoga/commit/eca7cd1163c58a5505ea371f745cb196f8bb20df),
  [`05fe345`](https://github.com/dotansimha/graphql-yoga/commit/05fe34588fbeb28de847db9d7d58c5a6ae90e36b)]:
  - graphql-yoga@5.10.5

## 3.10.4

### Patch Changes

- Updated dependencies
  [[`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)]:
  - graphql-yoga@5.10.4

## 3.10.3

### Patch Changes

- Updated dependencies
  [[`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b),
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)]:
  - graphql-yoga@5.10.3

## 3.10.2

### Patch Changes

- Updated dependencies
  [[`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da),
  [`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da)]:
  - graphql-yoga@5.10.2

## 3.10.1

### Patch Changes

- Updated dependencies
  [[`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)]:
  - graphql-yoga@5.10.1

## 3.10.0

### Patch Changes

- Updated dependencies
  [[`f81501c`](https://github.com/dotansimha/graphql-yoga/commit/f81501c70213330323a1d6ee9d45b3206af3675f)]:
  - graphql-yoga@5.10.0

## 3.9.0

### Patch Changes

- Updated dependencies
  [[`2523d9f`](https://github.com/dotansimha/graphql-yoga/commit/2523d9fa954b82e11412918aab2ae6fe7e7611d6),
  [`87ee333`](https://github.com/dotansimha/graphql-yoga/commit/87ee333724c0c6e0b9f72aa50e38a0a8a080593f)]:
  - graphql-yoga@5.9.0

## 3.8.0

### Patch Changes

- Updated dependencies
  [[`18fe916`](https://github.com/dotansimha/graphql-yoga/commit/18fe916853fc6192b8b2a607f91b67f3a7cae7bc),
  [`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)]:
  - graphql-yoga@5.8.0

## 3.7.0

### Minor Changes

- [#3331](https://github.com/dotansimha/graphql-yoga/pull/3331)
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Expose the already existing `waitUntil`
  method from the server context.

### Patch Changes

- Updated dependencies
  [[`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)]:
  - graphql-yoga@5.7.0

## 3.6.3

### Patch Changes

- Updated dependencies
  [[`0866c1b`](https://github.com/dotansimha/graphql-yoga/commit/0866c1be8868eb891a0a62e36c9270d87f205330)]:
  - graphql-yoga@5.6.3

## 3.6.2

### Patch Changes

- Updated dependencies
  [[`b7bf47b`](https://github.com/dotansimha/graphql-yoga/commit/b7bf47bf72f3c04de6de7866aa68cdd5eac90566),
  [`81a736b`](https://github.com/dotansimha/graphql-yoga/commit/81a736be76cb91049fc9ef54f536ce79e0c90e16)]:
  - graphql-yoga@5.6.2

## 3.6.1

### Patch Changes

- Updated dependencies
  [[`4252e3d`](https://github.com/dotansimha/graphql-yoga/commit/4252e3d0e664e3c247c709cd47a0645c68dc527a)]:
  - graphql-yoga@5.6.1

## 3.6.0

### Patch Changes

- Updated dependencies
  [[`9f3f945`](https://github.com/dotansimha/graphql-yoga/commit/9f3f94522a9e8a7a19657efdd445a360ec244d55)]:
  - graphql-yoga@5.6.0

## 3.5.0

### Patch Changes

- Updated dependencies
  [[`0208024`](https://github.com/dotansimha/graphql-yoga/commit/02080249adb8b120d44a89126571145dc3be8e4e)]:
  - graphql-yoga@5.5.0

## 3.4.0

### Patch Changes

- [#3300](https://github.com/dotansimha/graphql-yoga/pull/3300)
  [`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`graphql-yoga@workspace:^` ↗︎](https://www.npmjs.com/package/graphql-yoga/v/workspace:^) (from
    `^5.3.1`, in `peerDependencies`)
- Updated dependencies
  [[`4cd43b9`](https://github.com/dotansimha/graphql-yoga/commit/4cd43b9ff56ad9358dc897f4bb87a6a94f953047),
  [`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546),
  [`d5dfe99`](https://github.com/dotansimha/graphql-yoga/commit/d5dfe99af030a5afac26968ba8dd81dee6df0dc2),
  [`7335a82`](https://github.com/dotansimha/graphql-yoga/commit/7335a82a4b0696c464311a5027a43b16c7f68156),
  [`f9aa1cd`](https://github.com/dotansimha/graphql-yoga/commit/f9aa1cdc968816a9f83f054dbd24799c85f71a2c)]:
  - graphql-yoga@5.4.0

## 3.3.1

### Patch Changes

- Updated dependencies
  [[`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca),
  [`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca)]:
  - graphql-yoga@5.3.1

## 3.3.0

### Patch Changes

- Updated dependencies
  [[`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f89a1aa2`](https://github.com/dotansimha/graphql-yoga/commit/f89a1aa2a0bd6efc145627a674370b1b22e231fa)]:
  - graphql-yoga@5.3.0

## 3.2.0

### Patch Changes

- Updated dependencies
  [[`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf),
  [`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf)]:
  - graphql-yoga@5.2.0

## 3.1.1

### Patch Changes

- Updated dependencies
  [[`3ef877a7`](https://github.com/dotansimha/graphql-yoga/commit/3ef877a75c5b19e082121ece08981183422618f0)]:
  - graphql-yoga@5.1.1

## 3.1.0

### Minor Changes

- [#2992](https://github.com/dotansimha/graphql-yoga/pull/2992)
  [`b1f0e3a2`](https://github.com/dotansimha/graphql-yoga/commit/b1f0e3a2986956c6791a251df908e3f8b50ec966)
  Thanks [@magrinj](https://github.com/magrinj)! - Adding support of conditionalSchema option.
  (Currently without support for WebSocket subscriptions)

### Patch Changes

- Updated dependencies
  [[`b1f0e3a2`](https://github.com/dotansimha/graphql-yoga/commit/b1f0e3a2986956c6791a251df908e3f8b50ec966)]:
  - graphql-yoga@5.1.0

## 3.0.2

### Patch Changes

- Updated dependencies
  [[`77d107fe`](https://github.com/dotansimha/graphql-yoga/commit/77d107fe1a01044f4ba017ca960bb1bd58407ed7)]:
  - graphql-yoga@5.0.2

## 3.0.1

### Patch Changes

- Updated dependencies
  [[`3fea19f2`](https://github.com/dotansimha/graphql-yoga/commit/3fea19f2a01c85b7d837163d763fae107e8f5a53)]:
  - graphql-yoga@5.0.1

## 3.0.0

### Major Changes

- [#3063](https://github.com/dotansimha/graphql-yoga/pull/3063)
  [`01430e03`](https://github.com/dotansimha/graphql-yoga/commit/01430e03288f072a9cb09b0b898316b1f5b58a5f)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - **Breaking Change:** Drop support of
  Node.js 16

### Patch Changes

- Updated dependencies
  [[`01430e03`](https://github.com/dotansimha/graphql-yoga/commit/01430e03288f072a9cb09b0b898316b1f5b58a5f),
  [`5b615478`](https://github.com/dotansimha/graphql-yoga/commit/5b6154783957874281bdf180575cdf57fadb75bf),
  [`350bb851`](https://github.com/dotansimha/graphql-yoga/commit/350bb85195c01cc5b5721f7a90f6cfbe1af36aff)]:
  - graphql-yoga@5.0.0

## 2.1.1

### Patch Changes

- Updated dependencies
  [[`bf602edf`](https://github.com/dotansimha/graphql-yoga/commit/bf602edf790590de1db26b5f3fc39f895104055c)]:
  - graphql-yoga@4.0.5

## 2.1.0

### Minor Changes

- [#2977](https://github.com/dotansimha/graphql-yoga/pull/2977)
  [`bb583a11`](https://github.com/dotansimha/graphql-yoga/commit/bb583a112a99ea99e4af1af9d6d5e31adecfed3b)
  Thanks [@gthau](https://github.com/gthau)! - Support for NestJS @Subscription.filter method in
  YogaDriver.

## 2.0.4

### Patch Changes

- Updated dependencies
  [[`5f182006`](https://github.com/dotansimha/graphql-yoga/commit/5f1820066e8a340ad214b55232fcf439793f91bf)]:
  - graphql-yoga@4.0.4

## 2.0.3

### Patch Changes

- Updated dependencies
  [[`5efb8250`](https://github.com/dotansimha/graphql-yoga/commit/5efb82502da245f2fe730cc18f4af283d31a835c)]:
  - graphql-yoga@4.0.3

## 2.0.2

### Patch Changes

- [#2864](https://github.com/dotansimha/graphql-yoga/pull/2864)
  [`9feb88f6`](https://github.com/dotansimha/graphql-yoga/commit/9feb88f6804ce05c28deb4c442fc21c0f23b8db8)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@nestjs/common@^10.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/common/v/10.0.0) (from
    `^8.4.7 || ^9.0.0`, in `peerDependencies`)
  - Updated dependency
    [`@nestjs/core@^10.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/core/v/10.0.0) (from
    `^8.4.7 || ^9.0.0`, in `peerDependencies`)

- [#2871](https://github.com/dotansimha/graphql-yoga/pull/2871)
  [`93c96eed`](https://github.com/dotansimha/graphql-yoga/commit/93c96eedd43b63314a05181feea45bdedecd31b4)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@nestjs/graphql@^12.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/graphql/v/12.0.0) (from
    `^11.0.0`, in `peerDependencies`)
- Updated dependencies
  [[`ce6d2465`](https://github.com/dotansimha/graphql-yoga/commit/ce6d24655eb3c59d9a506baf09dbe185da9a8b2b)]:
  - graphql-yoga@4.0.2

## 2.0.1

### Patch Changes

- Updated dependencies
  [[`bb739b05`](https://github.com/dotansimha/graphql-yoga/commit/bb739b0555e67a9ee40da9343cec323463a0f568),
  [`8f7d7abc`](https://github.com/dotansimha/graphql-yoga/commit/8f7d7abc7f71de33e428ea74f2903290f2b4ed70)]:
  - graphql-yoga@4.0.1

## 2.0.0

### Major Changes

- [#2767](https://github.com/dotansimha/graphql-yoga/pull/2767)
  [`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca)
  Thanks [@renovate](https://github.com/apps/renovate)! - Drop support for Node.js 14. Require
  Node.js `>=16`.

### Patch Changes

- Updated dependencies
  [[`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca),
  [`34ecb4bb`](https://github.com/dotansimha/graphql-yoga/commit/34ecb4bbad3823f1bfde8aa7e1e92139481f9daf),
  [`ec318fe6`](https://github.com/dotansimha/graphql-yoga/commit/ec318fe6d3945190abbe8b643223268ff9a5e0e9),
  [`cc370691`](https://github.com/dotansimha/graphql-yoga/commit/cc370691cc525fe5b15cb846c60621d99d313310),
  [`b309ca0d`](https://github.com/dotansimha/graphql-yoga/commit/b309ca0db1c45264878c3cec0137c3fdbd22fc97),
  [`dd699c4b`](https://github.com/dotansimha/graphql-yoga/commit/dd699c4bcef24b373ee49237c187df3f093e1dfc),
  [`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca),
  [`0522c740`](https://github.com/dotansimha/graphql-yoga/commit/0522c7408c69a1b72af5c220411cf19d7fa859e9)]:
  - graphql-yoga@4.0.0

## 1.1.1

### Patch Changes

- Updated dependencies
  [[`e1a60e21`](https://github.com/dotansimha/graphql-yoga/commit/e1a60e21f10813aa6d0f4673e4eb13979720c2c8),
  [`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010),
  [`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010)]:
  - graphql-yoga@3.9.1

## 1.1.0

### Patch Changes

- Updated dependencies
  [[`aff69200`](https://github.com/dotansimha/graphql-yoga/commit/aff69200d512c530751c617ee685f9b3f82303f8)]:
  - graphql-yoga@3.9.0

## 1.0.1

### Patch Changes

- Updated dependencies
  [[`ebb65b14`](https://github.com/dotansimha/graphql-yoga/commit/ebb65b14b29bbb4c50c6bb242262444315e99a73),
  [`528941cb`](https://github.com/dotansimha/graphql-yoga/commit/528941cb4d1670833ee0307de0c715e6b9681d7a)]:
  - graphql-yoga@3.8.1

## 1.0.0

### Major Changes

- [#2525](https://github.com/dotansimha/graphql-yoga/pull/2525)
  [`41f4a545`](https://github.com/dotansimha/graphql-yoga/commit/41f4a545637e3ab16cf8119c4950ea7fe5ab3eb6)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - GraphQL Yoga driver for NestJS GraphQL.

  ### BREAKING CHANGES
  - No more `subscriptionWithFilter` in YogaBaseDriver.
  - `YogaBaseDriver.yogaInstance` has been renamed to `YogaBaseDriver.yoga`
  - `YogaBaseDriver` has been renamed to `AbstractYogaDriver`
  - Drop `@envelop/apollo-server-errors`, if you want to use it - supply it to the plugins yourself
  - `graphql` is now a peer dependency
  - `graphql-yoga` is now a peer dependency
  - `installSubscriptionHandlers` driver option has been dropped, please use the `subscriptions`
    option
  - Apollo Federation v2 support
  - Apollo Federation driver has been moved to a separate package `@graphql-yoga/nestjs-federation`
  - Dropped support for `@nestjs/graphql@v10`, now at least v11 is required
    (https://github.com/nestjs/graphql/pull/2435)
  - Minimum Node.js engine is v14

### Patch Changes

- Updated dependencies
  [[`99b72696`](https://github.com/dotansimha/graphql-yoga/commit/99b726961b45b9c22d6383e2fe7212d21d324553),
  [`99b72696`](https://github.com/dotansimha/graphql-yoga/commit/99b726961b45b9c22d6383e2fe7212d21d324553),
  [`09d23a4b`](https://github.com/dotansimha/graphql-yoga/commit/09d23a4b3b22f520c41f3cebbe3b11ffbda39557)]:
  - graphql-yoga@3.8.0

## 0.3.1

### Patch Changes

- 05d838c: Make Fastify platform work (#79)

## 0.3.0

### Minor Changes

- 2c1f603: @nestjs/graphql should be a peer dependency

## 0.2.0

### Minor Changes

- 8161b3e: Support NestJS v9

## 0.1.0

### Minor Changes

- c58c7d5: Yoga v3

## 0.0.4

### Patch Changes

- b57dd7a: Fix Federated service code-first schema generation

## 0.0.3

### Patch Changes

- 486baac: fix build

## 0.0.2

### Patch Changes

- 3237986: update documentation
