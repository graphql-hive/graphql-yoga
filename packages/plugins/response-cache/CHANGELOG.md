# @graphql-yoga/plugin-response-cache

## 4.2.1

### Patch Changes

- Updated dependencies
  [[`ca10da0`](https://github.com/graphql-hive/graphql-yoga/commit/ca10da031293ef7b86737fbb9c4914444c68afa3)]:
  - graphql-yoga@6.2.1

## 4.2.0

### Patch Changes

- Updated dependencies
  [[`d450b6e`](https://github.com/graphql-hive/graphql-yoga/commit/d450b6ea2acb7594dc4135c359a8989bd85ba2ba),
  [`69c5b3e`](https://github.com/graphql-hive/graphql-yoga/commit/69c5b3ea0cc21d15ffb73ee1b5870a48e2c595b8)]:
  - @envelop/core@6.0.2
  - graphql-yoga@6.2.0
  - @envelop/response-cache@10.0.2

## 4.1.1

### Patch Changes

- Updated dependencies
  [[`ce73ba2`](https://github.com/graphql-hive/graphql-yoga/commit/ce73ba2c3b954dd8df9c43c2eaf0d378811fd06d),
  [`3285ba5`](https://github.com/graphql-hive/graphql-yoga/commit/3285ba5d9361f00221f4440d808f389a06b57aa2)]:
  - graphql-yoga@6.1.1

## 4.1.0

### Patch Changes

- [#4658](https://github.com/graphql-hive/graphql-yoga/pull/4658)
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/promise-helpers@^2.0.2` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.2)
    (from `^2.0.0`, in `dependencies`)
- Updated dependencies
  [[`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`045fc2f`](https://github.com/graphql-hive/graphql-yoga/commit/045fc2f77953d9b81a9e242d8351e9924039b531),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`cfd0092`](https://github.com/graphql-hive/graphql-yoga/commit/cfd00928667ccae8f0418938a2b24a4dae9d3314),
  [`35501fe`](https://github.com/graphql-hive/graphql-yoga/commit/35501fe17bfb15405c64759c7c41adb4559b1679),
  [`807c7af`](https://github.com/graphql-hive/graphql-yoga/commit/807c7afc78151457a09c5940e1985f59f15136f1)]:
  - @envelop/core@6.0.1
  - @envelop/response-cache@10.0.1
  - graphql-yoga@6.1.0

## 4.0.1

### Patch Changes

- Updated dependencies
  [[`d73f61c`](https://github.com/graphql-hive/graphql-yoga/commit/d73f61cef09d7770282a2b777aa3771db7612f67)]:
  - graphql-yoga@6.0.1

## 4.0.0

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
  - @envelop/response-cache@10.0.0
  - @envelop/core@6.0.0

## 3.26.6

### Patch Changes

- Updated dependencies
  [[`9fde867`](https://github.com/graphql-hive/graphql-yoga/commit/9fde867200666a7dbe62397ef42341088bbe3601),
  [`9294289`](https://github.com/graphql-hive/graphql-yoga/commit/9294289db7063889059ac16ef130480d42997e8a)]:
  - @envelop/response-cache@9.3.4
  - graphql-yoga@5.24.6

## 3.26.5

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.24.5

## 3.26.4

### Patch Changes

- Updated dependencies
  [[`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a),
  [`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)]:
  - @envelop/response-cache@9.3.3
  - graphql-yoga@5.24.4

## 3.26.3

### Patch Changes

- Updated dependencies
  [[`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c),
  [`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)]:
  - @envelop/response-cache@9.3.2
  - graphql-yoga@5.24.3

## 3.26.2

### Patch Changes

- Updated dependencies
  [[`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)]:
  - graphql-yoga@5.24.2

## 3.26.1

### Patch Changes

- Updated dependencies
  [[`c6a9aa4`](https://github.com/graphql-hive/graphql-yoga/commit/c6a9aa4bf7e72762e6d296e052912315a0cf38b2)]:
  - graphql-yoga@5.24.1

## 3.26.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871),
  [`3763aca`](https://github.com/graphql-hive/graphql-yoga/commit/3763aca9ece351bb65b06babc05263d9a119c8f9)]:
  - @envelop/response-cache@9.3.1
  - @envelop/core@5.6.1
  - graphql-yoga@5.24.0

## 3.25.0

### Patch Changes

- Updated dependencies
  [[`c80f43c`](https://github.com/graphql-hive/graphql-yoga/commit/c80f43cd6d9924f32ca4256861578c830564dd3d),
  [`ab4aeaa`](https://github.com/graphql-hive/graphql-yoga/commit/ab4aeaa85768f548328e8537dabdee25b88cf03c),
  [`d3b4164`](https://github.com/graphql-hive/graphql-yoga/commit/d3b41647cbc8c9266895002cf01ee5bd3b87dc84)]:
  - graphql-yoga@5.23.0
  - @envelop/response-cache@9.3.0

## 3.24.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - @envelop/response-cache@9.2.0
  - @envelop/core@5.6.0
  - graphql-yoga@5.22.0

## 3.23.3

### Patch Changes

- Updated dependencies
  [[`04014d2`](https://github.com/graphql-hive/graphql-yoga/commit/04014d248ed9300835b1550a0d53ff61d83023b5)]:
  - graphql-yoga@5.21.3

## 3.23.2

### Patch Changes

- Updated dependencies
  [[`39b55ba`](https://github.com/graphql-hive/graphql-yoga/commit/39b55bada507c8796e84bdbac1dccc81bce8cff0)]:
  - graphql-yoga@5.21.2

## 3.23.1

### Patch Changes

- [#4492](https://github.com/graphql-hive/graphql-yoga/pull/4492)
  [`fbd8436`](https://github.com/graphql-hive/graphql-yoga/commit/fbd84362d9fc9a404a232f5aaae90eb773163203)
  Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Include the
  `Last-Modified` header in early `304 Not Modified` responses returned by the response-cache
  plugin's `onRequest` short-circuit path.

  Previously, this path returned only `ETag`. Now it returns both `ETag` and `Last-Modified` from
  cached response metadata so conditional revalidation responses are consistent with the original
  cached `200` response headers.

  This improves interoperability with HTTP intermediaries and edge caches that rely on both
  validators (`If-None-Match` and `If-Modified-Since`) during revalidation, helping avoid unstable
  cache states when only one validator is present in a `304` response.

- Updated dependencies
  [[`4b43efd`](https://github.com/graphql-hive/graphql-yoga/commit/4b43efd8f39a7200c4401a5efbd4dbff772b3355)]:
  - graphql-yoga@5.21.1

## 3.23.0

### Patch Changes

- Updated dependencies
  [[`e263f7e`](https://github.com/graphql-hive/graphql-yoga/commit/e263f7ec25855fb28fe7da2a94290ec8a0a3589e)]:
  - graphql-yoga@5.21.0

## 3.22.0

### Patch Changes

- Updated dependencies
  [[`93f1dc0`](https://github.com/graphql-hive/graphql-yoga/commit/93f1dc0d7231372b86450ab6aefd7e15df32a8c2)]:
  - graphql-yoga@5.20.0

## 3.21.0

### Patch Changes

- Updated dependencies
  [[`7e0aaf6`](https://github.com/graphql-hive/graphql-yoga/commit/7e0aaf63ab4abc8e3f76f53898c8a85de60c641b)]:
  - graphql-yoga@5.19.0

## 3.20.1

### Patch Changes

- [#4346](https://github.com/graphql-hive/graphql-yoga/pull/4346)
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/core@workspace:^` ↗︎](https://www.npmjs.com/package/@envelop/core/v/workspace:^)
    (from `^5.3.0`, in `dependencies`)
  - Updated dependency
    [`@envelop/response-cache@workspace:^` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/workspace:^)
    (from `^9.0.0`, in `dependencies`)
- Updated dependencies
  [[`9a221c3`](https://github.com/graphql-hive/graphql-yoga/commit/9a221c360c81e8ddda058c1f6a256cbfbe5dd6b9),
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)]:
  - graphql-yoga@5.18.1

## 3.20.0

### Patch Changes

- Updated dependencies
  [[`3eabd17`](https://github.com/graphql-hive/graphql-yoga/commit/3eabd17faae2d85dae09608370707ba2833052bd)]:
  - graphql-yoga@5.18.0

## 3.19.1

### Patch Changes

- [#4302](https://github.com/graphql-hive/graphql-yoga/pull/4302)
  [`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)
  Thanks [@beaumontjonathan](https://github.com/beaumontjonathan)! - Bump
  @whatwg-node/promise-helpers to fix missing export unfakePromise

- Updated dependencies
  [[`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)]:
  - graphql-yoga@5.17.1

## 3.19.0

### Patch Changes

- Updated dependencies
  [[`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb),
  [`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb)]:
  - graphql-yoga@5.17.0

## 3.18.2

### Patch Changes

- [#4278](https://github.com/graphql-hive/graphql-yoga/pull/4278)
  [`b8d2f70`](https://github.com/graphql-hive/graphql-yoga/commit/b8d2f705a0461ede3ce190c49c4f55f98d5381f2)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^9.0.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/9.0.0)
    (from `^8.0.0`, in `dependencies`)
- Updated dependencies
  [[`ba38629`](https://github.com/graphql-hive/graphql-yoga/commit/ba38629974f7ad353a28efd7ab83b7ffe938881c)]:
  - graphql-yoga@5.16.2

## 3.18.1

### Patch Changes

- Updated dependencies
  [[`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a),
  [`e1f52b6`](https://github.com/graphql-hive/graphql-yoga/commit/e1f52b656c30e94d13d050a9211740c5b1d49913),
  [`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a)]:
  - graphql-yoga@5.16.1

## 3.18.0

### Patch Changes

- [#4184](https://github.com/graphql-hive/graphql-yoga/pull/4184)
  [`3841884`](https://github.com/graphql-hive/graphql-yoga/commit/3841884cb5d90e8e3c54b98f4e43a976201974a8)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Fix types for the `cache` option.
  Envelop cache implementations (redis and CloudFlare KV) are now usable without TS errors.
- Updated dependencies
  [[`a4e1c5f`](https://github.com/graphql-hive/graphql-yoga/commit/a4e1c5f8bfbaada3ffea4a7a2b090ce7e015e715),
  [`0a7a635`](https://github.com/graphql-hive/graphql-yoga/commit/0a7a635f60886e6ecaa9a5e4245c15a00f9d9737)]:
  - graphql-yoga@5.16.0

## 3.17.2

### Patch Changes

- Updated dependencies
  [[`e7b8906`](https://github.com/graphql-hive/graphql-yoga/commit/e7b8906d2259c643b61a4fc1d8345df533a64eb9)]:
  - graphql-yoga@5.15.2

## 3.17.1

### Patch Changes

- Updated dependencies
  [[`ecd605b`](https://github.com/graphql-hive/graphql-yoga/commit/ecd605bc3d8ae3989dd09be31b89c1f5ae94c8be)]:
  - graphql-yoga@5.15.1

## 3.17.0

### Patch Changes

- Updated dependencies
  [[`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5),
  [`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5)]:
  - graphql-yoga@5.15.0

## 3.16.0

### Patch Changes

- [#4087](https://github.com/graphql-hive/graphql-yoga/pull/4087)
  [`6e04a7f`](https://github.com/graphql-hive/graphql-yoga/commit/6e04a7ff03295d5f12277b8f48428ba61f46f58e)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^8.0.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/8.0.0)
    (from `^7.1.3`, in `dependencies`)

- [#4088](https://github.com/graphql-hive/graphql-yoga/pull/4088)
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/core@^5.3.0` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.3.0) (from
    `^5.2.3`, in `dependencies`)
- Updated dependencies
  [[`5f75a42`](https://github.com/graphql-hive/graphql-yoga/commit/5f75a42c8a739fad10f951e2d4953495e93b743e),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)]:
  - graphql-yoga@5.14.0

## 3.15.6

### Patch Changes

- Updated dependencies
  [[`8b41a52`](https://github.com/graphql-hive/graphql-yoga/commit/8b41a522917826b7ea24eca97e421b5aaeda6337)]:
  - graphql-yoga@5.13.5

## 3.15.5

### Patch Changes

- Updated dependencies
  [[`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)]:
  - graphql-yoga@5.13.4

## 3.15.4

### Patch Changes

- Updated dependencies
  [[`1773c8c`](https://github.com/graphql-hive/graphql-yoga/commit/1773c8c193e7cf7dc34710da8422fb951c4f4a41),
  [`3a7ef74`](https://github.com/graphql-hive/graphql-yoga/commit/3a7ef74eae1f1926213f671b20521bed14496873)]:
  - graphql-yoga@5.13.3

## 3.15.3

### Patch Changes

- Updated dependencies
  [[`abe91bd`](https://github.com/dotansimha/graphql-yoga/commit/abe91bd9039376f50b81babae61bcfb8f7e01a36),
  [`9311842`](https://github.com/dotansimha/graphql-yoga/commit/9311842f82e098404c31921244a74695cd1f2392)]:
  - graphql-yoga@5.13.2

## 3.15.2

### Patch Changes

- [#3865](https://github.com/dotansimha/graphql-yoga/pull/3865)
  [`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/core@^5.2.3` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.2.3) (from
    `^5.2.1`, in `dependencies`)
  - Updated dependency
    [`@envelop/response-cache@^7.1.3` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/7.1.3)
    (from `^7.1.1`, in `dependencies`)
- Updated dependencies
  [[`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)]:
  - graphql-yoga@5.13.1

## 3.15.1

### Patch Changes

- [#3860](https://github.com/dotansimha/graphql-yoga/pull/3860)
  [`9599d45`](https://github.com/dotansimha/graphql-yoga/commit/9599d459a0076edea53e447080da857be7059b7a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Added dependency
    [`@whatwg-node/promise-helpers@^1.2.4` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/1.2.4)
    (to `dependencies`)

## 3.15.0

### Patch Changes

- [#3793](https://github.com/dotansimha/graphql-yoga/pull/3793)
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/core@^5.2.1` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.2.1) (from
    `^5.0.2`, in `dependencies`)
  - Updated dependency
    [`@envelop/response-cache@^7.1.1` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/7.1.1)
    (from `^7.0.0`, in `dependencies`)
- Updated dependencies
  [[`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`6ed67e8`](https://github.com/dotansimha/graphql-yoga/commit/6ed67e8cd7e5fe6f982096a3056d3336f4a29752)]:
  - graphql-yoga@5.13.0

## 3.14.2

### Patch Changes

- Updated dependencies
  [[`a6b3de9`](https://github.com/dotansimha/graphql-yoga/commit/a6b3de917ca50806d691330a58ee17e31c87cd2c)]:
  - graphql-yoga@5.12.2

## 3.14.1

### Patch Changes

- Updated dependencies
  [[`fbf328c`](https://github.com/dotansimha/graphql-yoga/commit/fbf328c2af38f4d449221bf262561fd76c64db55)]:
  - graphql-yoga@5.12.1

## 3.14.0

### Patch Changes

- [#3780](https://github.com/dotansimha/graphql-yoga/pull/3780)
  [`ea63828`](https://github.com/dotansimha/graphql-yoga/commit/ea6382820673b63b80885d5a317900a677bbc29a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^7.0.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/7.0.0)
    (from `^6.1.2`, in `dependencies`)
- Updated dependencies
  [[`96498ee`](https://github.com/dotansimha/graphql-yoga/commit/96498ee25fd310d781ce006b1fe7064c66e64fc3),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b)]:
  - graphql-yoga@5.12.0

## 3.13.1

### Patch Changes

- [#3759](https://github.com/dotansimha/graphql-yoga/pull/3759)
  [`bba7a83`](https://github.com/dotansimha/graphql-yoga/commit/bba7a834a177825939a3f1d6dbed7375455279ca)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Provide cache key per oparation in a batched
  request

  Instead of per request, which would give out the same cache key for every operation in a batched
  request.

## 3.13.0

### Patch Changes

- Updated dependencies
  [[`5fd15b8`](https://github.com/dotansimha/graphql-yoga/commit/5fd15b851a0141839346ce918207a607c00ac205),
  [`d13b8a4`](https://github.com/dotansimha/graphql-yoga/commit/d13b8a4a25f665e8484d64214b566e207de73514)]:
  - graphql-yoga@5.11.0

## 3.12.11

### Patch Changes

- Updated dependencies
  [[`1c055f5`](https://github.com/dotansimha/graphql-yoga/commit/1c055f597b59a2c6c6ab8ae10b8e9b771c91c2c1)]:
  - graphql-yoga@5.10.11

## 3.12.10

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.10.10

## 3.12.9

### Patch Changes

- Updated dependencies
  [[`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3),
  [`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3)]:
  - graphql-yoga@5.10.9

## 3.12.8

### Patch Changes

- Updated dependencies
  [[`ed344ea`](https://github.com/dotansimha/graphql-yoga/commit/ed344ea7fed85163eba0c636b5b7f64c482ce150)]:
  - graphql-yoga@5.10.8

## 3.12.7

### Patch Changes

- Updated dependencies
  [[`8fee214`](https://github.com/dotansimha/graphql-yoga/commit/8fee214eac4be3e9e18935502d32de69f0a1484e),
  [`1df4912`](https://github.com/dotansimha/graphql-yoga/commit/1df4912693fad5efaf2fe99bf0433c9abc829004)]:
  - graphql-yoga@5.10.7

## 3.12.6

### Patch Changes

- Updated dependencies
  [[`121ccba`](https://github.com/dotansimha/graphql-yoga/commit/121ccbafcafb7e90d4ec6c210b62a439a040d41a)]:
  - graphql-yoga@5.10.6

## 3.12.5

### Patch Changes

- Updated dependencies
  [[`eca7cd1`](https://github.com/dotansimha/graphql-yoga/commit/eca7cd1163c58a5505ea371f745cb196f8bb20df),
  [`05fe345`](https://github.com/dotansimha/graphql-yoga/commit/05fe34588fbeb28de847db9d7d58c5a6ae90e36b)]:
  - graphql-yoga@5.10.5

## 3.12.4

### Patch Changes

- [#3520](https://github.com/dotansimha/graphql-yoga/pull/3520)
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`@envelop/core@^5.0.2` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.0.2) (to
    `dependencies`)

- [#3520](https://github.com/dotansimha/graphql-yoga/pull/3520)
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)
  Thanks [@ardatan](https://github.com/ardatan)! - Pass \`context\` to `session` and
  `buildResponseCacheKey`

  So now `session` can get the context to use the JWT token extracted by JWT Plugin for instance;

  ```ts
  useResponseCache({
    session: (req, ctx) => ctx.jwt.token
  })
  ```

- Updated dependencies
  [[`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)]:
  - graphql-yoga@5.10.4

## 3.12.3

### Patch Changes

- Updated dependencies
  [[`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b),
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)]:
  - graphql-yoga@5.10.3

## 3.12.2

### Patch Changes

- Updated dependencies
  [[`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da),
  [`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da)]:
  - graphql-yoga@5.10.2

## 3.12.1

### Patch Changes

- Updated dependencies
  [[`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)]:
  - graphql-yoga@5.10.1

## 3.12.0

### Patch Changes

- Updated dependencies
  [[`f81501c`](https://github.com/dotansimha/graphql-yoga/commit/f81501c70213330323a1d6ee9d45b3206af3675f)]:
  - graphql-yoga@5.10.0

## 3.11.0

### Patch Changes

- Updated dependencies
  [[`2523d9f`](https://github.com/dotansimha/graphql-yoga/commit/2523d9fa954b82e11412918aab2ae6fe7e7611d6),
  [`87ee333`](https://github.com/dotansimha/graphql-yoga/commit/87ee333724c0c6e0b9f72aa50e38a0a8a080593f)]:
  - graphql-yoga@5.9.0

## 3.10.0

### Patch Changes

- Updated dependencies
  [[`18fe916`](https://github.com/dotansimha/graphql-yoga/commit/18fe916853fc6192b8b2a607f91b67f3a7cae7bc),
  [`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)]:
  - graphql-yoga@5.8.0

## 3.9.0

### Patch Changes

- Updated dependencies
  [[`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)]:
  - graphql-yoga@5.7.0

## 3.8.3

### Patch Changes

- Updated dependencies
  [[`0866c1b`](https://github.com/dotansimha/graphql-yoga/commit/0866c1be8868eb891a0a62e36c9270d87f205330)]:
  - graphql-yoga@5.6.3

## 3.8.2

### Patch Changes

- Updated dependencies
  [[`b7bf47b`](https://github.com/dotansimha/graphql-yoga/commit/b7bf47bf72f3c04de6de7866aa68cdd5eac90566),
  [`81a736b`](https://github.com/dotansimha/graphql-yoga/commit/81a736be76cb91049fc9ef54f536ce79e0c90e16)]:
  - graphql-yoga@5.6.2

## 3.8.1

### Patch Changes

- Updated dependencies
  [[`4252e3d`](https://github.com/dotansimha/graphql-yoga/commit/4252e3d0e664e3c247c709cd47a0645c68dc527a)]:
  - graphql-yoga@5.6.1

## 3.8.0

### Patch Changes

- Updated dependencies
  [[`9f3f945`](https://github.com/dotansimha/graphql-yoga/commit/9f3f94522a9e8a7a19657efdd445a360ec244d55)]:
  - graphql-yoga@5.6.0

## 3.7.0

### Patch Changes

- Updated dependencies
  [[`0208024`](https://github.com/dotansimha/graphql-yoga/commit/02080249adb8b120d44a89126571145dc3be8e4e)]:
  - graphql-yoga@5.5.0

## 3.6.0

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

## 3.5.1

### Patch Changes

- Updated dependencies
  [[`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca),
  [`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca)]:
  - graphql-yoga@5.3.1

## 3.5.0

### Patch Changes

- Updated dependencies
  [[`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f89a1aa2`](https://github.com/dotansimha/graphql-yoga/commit/f89a1aa2a0bd6efc145627a674370b1b22e231fa)]:
  - graphql-yoga@5.3.0

## 3.4.0

### Patch Changes

- [#3181](https://github.com/dotansimha/graphql-yoga/pull/3181)
  [`35387c04`](https://github.com/dotansimha/graphql-yoga/commit/35387c047a517a9a883eb096e009448b9406fae2)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - Type fix to match
  `@envelop/response-cache-redis`

- Updated dependencies
  [[`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf),
  [`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf)]:
  - graphql-yoga@5.2.0

## 3.3.0

### Minor Changes

- [#3164](https://github.com/dotansimha/graphql-yoga/pull/3164)
  [`353c0fed`](https://github.com/dotansimha/graphql-yoga/commit/353c0fed9435e8e81d854e2d9986270af8d424f4)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add `servedFromResponseCache` symbol property to
  responses served from the response cache in order to allow other plugins to determine, whether a
  response was served from the cache and apply custom logic based on that.

## 3.2.1

### Patch Changes

- Updated dependencies
  [[`3ef877a7`](https://github.com/dotansimha/graphql-yoga/commit/3ef877a75c5b19e082121ece08981183422618f0)]:
  - graphql-yoga@5.1.1

## 3.2.0

### Patch Changes

- Updated dependencies
  [[`b1f0e3a2`](https://github.com/dotansimha/graphql-yoga/commit/b1f0e3a2986956c6791a251df908e3f8b50ec966)]:
  - graphql-yoga@5.1.0

## 3.1.3

### Patch Changes

- [#3135](https://github.com/dotansimha/graphql-yoga/pull/3135)
  [`5fc1cb08`](https://github.com/dotansimha/graphql-yoga/commit/5fc1cb0845b6534b8f3ddd65ed05fa2b971a8487)
  Thanks [@klippx](https://github.com/klippx)! - Stop excessive/incorrect warn level log

## 3.1.2

### Patch Changes

- Updated dependencies
  [[`77d107fe`](https://github.com/dotansimha/graphql-yoga/commit/77d107fe1a01044f4ba017ca960bb1bd58407ed7)]:
  - graphql-yoga@5.0.2

## 3.1.1

### Patch Changes

- Updated dependencies
  [[`3fea19f2`](https://github.com/dotansimha/graphql-yoga/commit/3fea19f2a01c85b7d837163d763fae107e8f5a53)]:
  - graphql-yoga@5.0.1

## 3.1.0

### Minor Changes

- [#3092](https://github.com/dotansimha/graphql-yoga/pull/3092)
  [`befaf3ce`](https://github.com/dotansimha/graphql-yoga/commit/befaf3cea171abcc963a062da8298f1b4f534e1d)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Expose `hashSHA256` sha256
  implementation to ease cache key factory customisation.

### Patch Changes

- [#3092](https://github.com/dotansimha/graphql-yoga/pull/3092)
  [`befaf3ce`](https://github.com/dotansimha/graphql-yoga/commit/befaf3cea171abcc963a062da8298f1b4f534e1d)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^6.1.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/6.1.0)
    (from `^6.0.0`, in `dependencies`)

- [#3092](https://github.com/dotansimha/graphql-yoga/pull/3092)
  [`befaf3ce`](https://github.com/dotansimha/graphql-yoga/commit/befaf3cea171abcc963a062da8298f1b4f534e1d)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Fix missing export of `Cache` type and
  `cacheControlDirective` exports

## 3.0.0

### Major Changes

- [#3070](https://github.com/dotansimha/graphql-yoga/pull/3070)
  [`5b615478`](https://github.com/dotansimha/graphql-yoga/commit/5b6154783957874281bdf180575cdf57fadb75bf)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^6.0.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/6.0.0)
    (from `^5.3.2`, in `dependencies`)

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

## 2.2.0

### Minor Changes

- [#2993](https://github.com/dotansimha/graphql-yoga/pull/2993)
  [`0c6625ad`](https://github.com/dotansimha/graphql-yoga/commit/0c6625ad362db284e26b526e508d8506e1aa3a10)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - support @cacheControl(scope:
  CacheControlScope), allowing to enforce cache depending on session

- [#2993](https://github.com/dotansimha/graphql-yoga/pull/2993)
  [`0c6625ad`](https://github.com/dotansimha/graphql-yoga/commit/0c6625ad362db284e26b526e508d8506e1aa3a10)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add support for @stream and @defer
  directives

### Patch Changes

- [#2993](https://github.com/dotansimha/graphql-yoga/pull/2993)
  [`0c6625ad`](https://github.com/dotansimha/graphql-yoga/commit/0c6625ad362db284e26b526e508d8506e1aa3a10)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^5.3.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/5.3.0)
    (from `^5.1.0`, in `dependencies`)

- [#3006](https://github.com/dotansimha/graphql-yoga/pull/3006)
  [`2a122360`](https://github.com/dotansimha/graphql-yoga/commit/2a1223601d24d8f5589a0a7be639a5ff2929d7f0)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^5.3.2` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/5.3.2)
    (from `^5.3.0`, in `dependencies`)

- [#3000](https://github.com/dotansimha/graphql-yoga/pull/3000)
  [`caf75884`](https://github.com/dotansimha/graphql-yoga/commit/caf758844064ddcbbb1becfd1ff444b639c2fa13)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Fix incompatible type of in-memory
  cache factory with `cache` option

- Updated dependencies
  [[`bf602edf`](https://github.com/dotansimha/graphql-yoga/commit/bf602edf790590de1db26b5f3fc39f895104055c)]:
  - graphql-yoga@4.0.5

## 2.1.1

### Patch Changes

- Updated dependencies
  [[`5f182006`](https://github.com/dotansimha/graphql-yoga/commit/5f1820066e8a340ad214b55232fcf439793f91bf)]:
  - graphql-yoga@4.0.4

## 2.1.0

### Minor Changes

- [`96882491`](https://github.com/dotansimha/graphql-yoga/commit/968824919efefc7d239ea7fd742944ddc90ad0fd)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add @cacheControl directive to
  configure cache in a schema first approach

### Patch Changes

- [`96882491`](https://github.com/dotansimha/graphql-yoga/commit/968824919efefc7d239ea7fd742944ddc90ad0fd)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^5.1.0` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/5.1.0)
    (from `^5.0.0`, in `dependencies`)
- Updated dependencies
  [[`5efb8250`](https://github.com/dotansimha/graphql-yoga/commit/5efb82502da245f2fe730cc18f4af283d31a835c)]:
  - graphql-yoga@4.0.3

## 2.0.2

### Patch Changes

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

## 1.9.1

### Patch Changes

- Updated dependencies
  [[`e1a60e21`](https://github.com/dotansimha/graphql-yoga/commit/e1a60e21f10813aa6d0f4673e4eb13979720c2c8),
  [`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010),
  [`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010)]:
  - graphql-yoga@3.9.1

## 1.9.0

### Patch Changes

- Updated dependencies
  [[`aff69200`](https://github.com/dotansimha/graphql-yoga/commit/aff69200d512c530751c617ee685f9b3f82303f8)]:
  - graphql-yoga@3.9.0

## 1.8.1

### Patch Changes

- Updated dependencies
  [[`ebb65b14`](https://github.com/dotansimha/graphql-yoga/commit/ebb65b14b29bbb4c50c6bb242262444315e99a73),
  [`528941cb`](https://github.com/dotansimha/graphql-yoga/commit/528941cb4d1670833ee0307de0c715e6b9681d7a)]:
  - graphql-yoga@3.8.1

## 1.8.0

### Patch Changes

- Updated dependencies
  [[`99b72696`](https://github.com/dotansimha/graphql-yoga/commit/99b726961b45b9c22d6383e2fe7212d21d324553),
  [`99b72696`](https://github.com/dotansimha/graphql-yoga/commit/99b726961b45b9c22d6383e2fe7212d21d324553),
  [`09d23a4b`](https://github.com/dotansimha/graphql-yoga/commit/09d23a4b3b22f520c41f3cebbe3b11ffbda39557)]:
  - graphql-yoga@3.8.0

## 1.7.3

### Patch Changes

- [#2540](https://github.com/dotansimha/graphql-yoga/pull/2540)
  [`195dcfb0`](https://github.com/dotansimha/graphql-yoga/commit/195dcfb0a4052ca83a227cdce7f04ddf9fde87eb)
  Thanks [@ardatan](https://github.com/ardatan)! - Fix `enabled` flag

- Updated dependencies
  [[`46e75917`](https://github.com/dotansimha/graphql-yoga/commit/46e75917f784abcb4ea9968bf3d73660df157b21)]:
  - graphql-yoga@3.7.3

## 1.7.2

### Patch Changes

- Updated dependencies
  [[`7ad50529`](https://github.com/dotansimha/graphql-yoga/commit/7ad505294ecccf21a0449b739c359396bc97121f)]:
  - graphql-yoga@3.7.2

## 1.7.1

### Patch Changes

- Updated dependencies
  [[`9fdd94b5`](https://github.com/dotansimha/graphql-yoga/commit/9fdd94b5697b55693a2a7bd48a2da4c3ba8ac3f8),
  [`47b1c4a4`](https://github.com/dotansimha/graphql-yoga/commit/47b1c4a4fa72043b02307822395c016bd523f949),
  [`02ac055c`](https://github.com/dotansimha/graphql-yoga/commit/02ac055cad3f7cb0fb08bb003a8a1971e4f48a23),
  [`02ac055c`](https://github.com/dotansimha/graphql-yoga/commit/02ac055cad3f7cb0fb08bb003a8a1971e4f48a23)]:
  - graphql-yoga@3.7.1

## 1.7.0

### Minor Changes

- [#2252](https://github.com/dotansimha/graphql-yoga/pull/2252)
  [`4e824b3d`](https://github.com/dotansimha/graphql-yoga/commit/4e824b3d6224604ef5b06f1eb6bdf55e8a70fc23)
  Thanks [@ardatan](https://github.com/ardatan)! - Support `ETag` and `If-None-Match` headers for
  HTTP Caching to improve the performance on the client side, also reduce the load on the server.

  [Learn how it works](https://the-guild.dev/graphql/yoga-server/docs/features/response-caching)

### Patch Changes

- [#2452](https://github.com/dotansimha/graphql-yoga/pull/2452)
  [`64f769ec`](https://github.com/dotansimha/graphql-yoga/commit/64f769ec41f41a0c625bc7d4c749435f573e690c)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^4.0.6` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/4.0.6)
    (from `4.0.5`, in `dependencies`)

- [#2459](https://github.com/dotansimha/graphql-yoga/pull/2459)
  [`9e743db5`](https://github.com/dotansimha/graphql-yoga/commit/9e743db5f43a8e6e5944667ddec349005dbb2cd9)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@^4.0.6` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/4.0.6)
    (from `4.0.5`, in `dependencies`)
- Updated dependencies
  [[`23d1b26c`](https://github.com/dotansimha/graphql-yoga/commit/23d1b26cde5d86e21deb74846348e077b4fdf620),
  [`9e743db5`](https://github.com/dotansimha/graphql-yoga/commit/9e743db5f43a8e6e5944667ddec349005dbb2cd9),
  [`23d1b26c`](https://github.com/dotansimha/graphql-yoga/commit/23d1b26cde5d86e21deb74846348e077b4fdf620)]:
  - graphql-yoga@3.7.0

## 1.6.1

### Patch Changes

- Updated dependencies
  [[`3c8c8434`](https://github.com/dotansimha/graphql-yoga/commit/3c8c843409fa1c06873d8599ebd7b02f6819dad4)]:
  - graphql-yoga@3.6.1

## 1.6.0

### Patch Changes

- [#2391](https://github.com/dotansimha/graphql-yoga/pull/2391)
  [`87d39f03`](https://github.com/dotansimha/graphql-yoga/commit/87d39f03f424a876c46c933818047d6dca149a07)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@4.0.5` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/4.0.5)
    (from `4.0.4`, in `dependencies`)
- Updated dependencies
  [[`790330be`](https://github.com/dotansimha/graphql-yoga/commit/790330beac3e6f2e85e128f9df9ba0bb1c53d5f5),
  [`6bc1410f`](https://github.com/dotansimha/graphql-yoga/commit/6bc1410f0d23dd88dfc708dad8dceecfaa5fab78),
  [`ddb2607d`](https://github.com/dotansimha/graphql-yoga/commit/ddb2607d5495245b360e29e38b826609ff93f2ce),
  [`6bc1410f`](https://github.com/dotansimha/graphql-yoga/commit/6bc1410f0d23dd88dfc708dad8dceecfaa5fab78),
  [`1caac99b`](https://github.com/dotansimha/graphql-yoga/commit/1caac99b39a09594d54402665a852e2933f0b7da),
  [`790330be`](https://github.com/dotansimha/graphql-yoga/commit/790330beac3e6f2e85e128f9df9ba0bb1c53d5f5),
  [`7587d5c5`](https://github.com/dotansimha/graphql-yoga/commit/7587d5c575bffb746d611cbbce36d2ee5cbe4f69),
  [`cc0d3899`](https://github.com/dotansimha/graphql-yoga/commit/cc0d389912538f2dd290976a738f1b09f1d87b8d),
  [`a747d249`](https://github.com/dotansimha/graphql-yoga/commit/a747d24976de5ed6bd05013ba451bffea05f4e8c),
  [`2933fc89`](https://github.com/dotansimha/graphql-yoga/commit/2933fc895702a26d13a466035e0d613629f569ec),
  [`543e490b`](https://github.com/dotansimha/graphql-yoga/commit/543e490b12e4b86934133e8c6cd08450247451c1)]:
  - graphql-yoga@3.6.0

## 1.5.1

### Patch Changes

- Updated dependencies
  [[`3a8446df`](https://github.com/dotansimha/graphql-yoga/commit/3a8446dfb50c6d234e030cd1e4260c5de9daefc4)]:
  - graphql-yoga@3.5.1

## 1.5.0

### Patch Changes

- Updated dependencies
  [[`03597a5a`](https://github.com/dotansimha/graphql-yoga/commit/03597a5accfab9aa10380188e1fd0b7c0727a59c)]:
  - graphql-yoga@3.5.0

## 1.4.1

### Patch Changes

- Updated dependencies
  [[`00843174`](https://github.com/dotansimha/graphql-yoga/commit/008431747787dd6c6b26f4cb44c7c6f3053f162e),
  [`00843174`](https://github.com/dotansimha/graphql-yoga/commit/008431747787dd6c6b26f4cb44c7c6f3053f162e)]:
  - graphql-yoga@3.4.1

## 1.4.0

### Patch Changes

- Updated dependencies
  [[`76c1ecb9`](https://github.com/dotansimha/graphql-yoga/commit/76c1ecb985887ee45f0f934216b7a629e3c2db6d),
  [`8cd8b5a5`](https://github.com/dotansimha/graphql-yoga/commit/8cd8b5a5ab1dd28e2a2ddd7424c98c0493c535ad),
  [`6e8bddba`](https://github.com/dotansimha/graphql-yoga/commit/6e8bddba7eb21b596cea0a2d4c313bb84a5c3aa1),
  [`6ee252db`](https://github.com/dotansimha/graphql-yoga/commit/6ee252dbed6f38840284bbe47c72c453ac8e648b),
  [`8f139e15`](https://github.com/dotansimha/graphql-yoga/commit/8f139e155b5cd59ca97912cccdc45b8b7d2909e6),
  [`9beef914`](https://github.com/dotansimha/graphql-yoga/commit/9beef91485e076f19928e73fdc65aa2979f88eef),
  [`c46d75e8`](https://github.com/dotansimha/graphql-yoga/commit/c46d75e82456d7aecd8e562cf85bd314d19d2a97),
  [`f9ab8a70`](https://github.com/dotansimha/graphql-yoga/commit/f9ab8a70a5498ea8bb924a01b9873f439bd1a0c8)]:
  - graphql-yoga@3.4.0

## 1.3.1

### Patch Changes

- Updated dependencies
  [[`d4dab446`](https://github.com/dotansimha/graphql-yoga/commit/d4dab446046695932a92ea4ccabb537a57bf3d00)]:
  - graphql-yoga@3.3.1

## 1.3.0

### Patch Changes

- Updated dependencies
  [[`3e5f688f`](https://github.com/dotansimha/graphql-yoga/commit/3e5f688f2cbe02dd2fb4be69831d268aee52c5b5),
  [`3e5f688f`](https://github.com/dotansimha/graphql-yoga/commit/3e5f688f2cbe02dd2fb4be69831d268aee52c5b5),
  [`8b288a23`](https://github.com/dotansimha/graphql-yoga/commit/8b288a23c882ec643406c7e3cf7a19980abdd381)]:
  - graphql-yoga@3.3.0

## 1.2.1

### Patch Changes

- Updated dependencies
  [[`5528d312`](https://github.com/dotansimha/graphql-yoga/commit/5528d312d46281651b330c12f1b9f7a7d64ef3da)]:
  - graphql-yoga@3.2.1

## 1.2.0

### Patch Changes

- Updated dependencies
  [[`a86aaa0f`](https://github.com/dotansimha/graphql-yoga/commit/a86aaa0f673037e9207ca12e48f54e7e43963a47),
  [`82f58934`](https://github.com/dotansimha/graphql-yoga/commit/82f5893446e3c55519194a1ca1d784120cbe7098),
  [`290c7f7f`](https://github.com/dotansimha/graphql-yoga/commit/290c7f7fde5e604b2a8ac90f93b15e143ea09a92)]:
  - graphql-yoga@3.2.0

## 1.1.2

### Patch Changes

- Updated dependencies
  [[`c5b1cc46`](https://github.com/dotansimha/graphql-yoga/commit/c5b1cc46f67c4516fcaeb6247f56da4ca7dd7511),
  [`c152105e`](https://github.com/dotansimha/graphql-yoga/commit/c152105eeed34be2f6380406739a57310729f353),
  [`26d780cd`](https://github.com/dotansimha/graphql-yoga/commit/26d780cd683b15d38880387081455311b57da4ec),
  [`d2958781`](https://github.com/dotansimha/graphql-yoga/commit/d2958781d4f3959f89056092f6f12a2953f5497b)]:
  - graphql-yoga@3.1.2

## 1.1.1

### Patch Changes

- Updated dependencies
  [[`534780c9`](https://github.com/dotansimha/graphql-yoga/commit/534780c99ed61dd761826d44d99a83748630cb61)]:
  - graphql-yoga@3.1.1

## 1.1.0

### Patch Changes

- Updated dependencies
  [[`86fe453c`](https://github.com/dotansimha/graphql-yoga/commit/86fe453c0ae1183af62359df0d61bba421d9f627),
  [`ea81e1dd`](https://github.com/dotansimha/graphql-yoga/commit/ea81e1dda6c074e384221f19bd8a925693fa3427),
  [`ea81e1dd`](https://github.com/dotansimha/graphql-yoga/commit/ea81e1dda6c074e384221f19bd8a925693fa3427)]:
  - graphql-yoga@3.1.0

## 1.0.3

### Patch Changes

- [#2156](https://github.com/dotansimha/graphql-yoga/pull/2156)
  [`491ef5da`](https://github.com/dotansimha/graphql-yoga/commit/491ef5da7c6bcc3038fdb0909fd333a2b5217046)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/response-cache@4.0.4` ↗︎](https://www.npmjs.com/package/@envelop/response-cache/v/4.0.4)
    (from `4.0.3`, in `dependencies`)
- Updated dependencies
  [[`491ef5da`](https://github.com/dotansimha/graphql-yoga/commit/491ef5da7c6bcc3038fdb0909fd333a2b5217046)]:
  - graphql-yoga@3.0.3

## 1.0.2

### Patch Changes

- Updated dependencies
  [[`0007c58d`](https://github.com/dotansimha/graphql-yoga/commit/0007c58d3ebc13cac694e561409fb2578ca5b882),
  [`39a8fe89`](https://github.com/dotansimha/graphql-yoga/commit/39a8fe8977ec3c85d5ce5c643002aa79e6283f79)]:
  - graphql-yoga@3.0.2

## 1.0.1

### Patch Changes

- Updated dependencies
  [[`d63fe841`](https://github.com/dotansimha/graphql-yoga/commit/d63fe84157662896c372feb013b73c6f290a2d3b)]:
  - graphql-yoga@3.0.1

## 1.0.0

### Major Changes

- [#1359](https://github.com/dotansimha/graphql-yoga/pull/1359)
  [`5629a5cb`](https://github.com/dotansimha/graphql-yoga/commit/5629a5cb675291a0a152ca203611d88d1f45b1bf)
  Thanks [@ardatan](https://github.com/ardatan)! - _New Response Cache Plugin!!!_

  On top of [`@envelop/response-cache`](https://www.envelop.dev/plugins/use-response-cache), this
  new plugin allows you to skip execution phase even before all the GraphQL execution phases
  immediately after the GraphQL request parameters is parsed by Yoga.

  Also it doesn't need to have `documentString` stored in somewhere in order to get it back during
  the execution to generate the cache key.

  All the features of the same except for the following:
  - `session` factory function takes `GraphQLParams` and `Request` objects instead of GraphQL
    context as arguments.
    - `type SessionIdFactory = (params: GraphQLParams, request: Request) => Maybe<string>`

  - `enabled` function takes `GraphQLParams` and `Request` objects instead of GraphQL context as
    arguments.
    - `type EnabledFn = (params: GraphQLParams, request: Request) => boolean`

### Patch Changes

- Updated dependencies
  [[`2e0c4824`](https://github.com/dotansimha/graphql-yoga/commit/2e0c482418af2281c9cf0c34dd16f207d850cdb7),
  [`8773a27f`](https://github.com/dotansimha/graphql-yoga/commit/8773a27ffb7f50a4b1f8c044d2a0c428d14e4fee),
  [`720898db`](https://github.com/dotansimha/graphql-yoga/commit/720898dbf923a7aa52ff63e50e25527be1e8921b),
  [`9f991a27`](https://github.com/dotansimha/graphql-yoga/commit/9f991a2767d374f1d6ab37445e65f748d5a1fe6d),
  [`6e250209`](https://github.com/dotansimha/graphql-yoga/commit/6e25020916670fb50fecb5ff7c25f7216db3d78a),
  [`cebca219`](https://github.com/dotansimha/graphql-yoga/commit/cebca219c4913f45509c3a40f0f5aa6697f5914d),
  [`eeaced00`](https://github.com/dotansimha/graphql-yoga/commit/eeaced008fdd1b209d6db81f3351803f2a0a1089),
  [`74e1f830`](https://github.com/dotansimha/graphql-yoga/commit/74e1f830b09bc21a970f7468af1363a22b8b592b),
  [`e7a47b56`](https://github.com/dotansimha/graphql-yoga/commit/e7a47b56fbdf3abbb8f0d590ade867805a84157e),
  [`5f5b1160`](https://github.com/dotansimha/graphql-yoga/commit/5f5b116084cff45ed49f0c74cc449ff20fd775ac),
  [`1d7f810a`](https://github.com/dotansimha/graphql-yoga/commit/1d7f810a8ee3fc00f6dbde461010683eb354da2d),
  [`209b1620`](https://github.com/dotansimha/graphql-yoga/commit/209b1620055cf64647943b1c334852a314aff3a4),
  [`098e139f`](https://github.com/dotansimha/graphql-yoga/commit/098e139f2b08196bfee04a71bcd024501dceacd8),
  [`73e56068`](https://github.com/dotansimha/graphql-yoga/commit/73e56068fd1c1c06a0cf08150d5b79ce7c49992a),
  [`02d2aecd`](https://github.com/dotansimha/graphql-yoga/commit/02d2aecdee55e4c54454c48c2ca0fd7425796ae0),
  [`74e1f830`](https://github.com/dotansimha/graphql-yoga/commit/74e1f830b09bc21a970f7468af1363a22b8b592b),
  [`c4b3a9c8`](https://github.com/dotansimha/graphql-yoga/commit/c4b3a9c8031f7b61420bb9cdc4bc6e7fc22615a5),
  [`b079c93b`](https://github.com/dotansimha/graphql-yoga/commit/b079c93ba47dc94d58f7d2b738a9423c29a149a1),
  [`71554172`](https://github.com/dotansimha/graphql-yoga/commit/715541729f76be82d9f959a96e7af6126836df87),
  [`b19a9104`](https://github.com/dotansimha/graphql-yoga/commit/b19a910447d27e2203bb5e22aaba6ab72d54b560),
  [`1d5cde96`](https://github.com/dotansimha/graphql-yoga/commit/1d5cde96ce5b7647de7d329f9f56e398463a9152),
  [`44878a5b`](https://github.com/dotansimha/graphql-yoga/commit/44878a5b1be937ab0ffefccc327400c80bd62847),
  [`1d508495`](https://github.com/dotansimha/graphql-yoga/commit/1d50849526f5a8b23beac3c542826a70ac286ae7)]:
  - graphql-yoga@3.0.0

## 1.0.0-next.12

### Patch Changes

- Updated dependencies
  [[`73e56068`](https://github.com/dotansimha/graphql-yoga/commit/73e56068fd1c1c06a0cf08150d5b79ce7c49992a)]:
  - graphql-yoga@3.0.0-next.12

## 1.0.0-next.11

### Patch Changes

- Updated dependencies
  [[`720898db`](https://github.com/dotansimha/graphql-yoga/commit/720898dbf923a7aa52ff63e50e25527be1e8921b),
  [`9f991a27`](https://github.com/dotansimha/graphql-yoga/commit/9f991a2767d374f1d6ab37445e65f748d5a1fe6d),
  [`ef191eee`](https://github.com/dotansimha/graphql-yoga/commit/ef191eeeba63d96a4a141126c6fc5f4cf992e2d2)]:
  - graphql-yoga@3.0.0-next.11

## 1.0.0-next.10

### Patch Changes

- Updated dependencies
  [[`8773a27f`](https://github.com/dotansimha/graphql-yoga/commit/8773a27ffb7f50a4b1f8c044d2a0c428d14e4fee),
  [`cedde92f`](https://github.com/dotansimha/graphql-yoga/commit/cedde92fead65bcc4c08bb31d4c2400f92fd83d2),
  [`bf69a561`](https://github.com/dotansimha/graphql-yoga/commit/bf69a561b3c18b8b2736c2a72da0a59244f6f62b)]:
  - graphql-yoga@3.0.0-next.10

## 1.0.0-next.9

### Patch Changes

- Updated dependencies
  [[`b19a9104`](https://github.com/dotansimha/graphql-yoga/commit/b19a910447d27e2203bb5e22aaba6ab72d54b560),
  [`87a6c333`](https://github.com/dotansimha/graphql-yoga/commit/87a6c3331a81503c07f211296e75ca0c5e060f0a)]:
  - graphql-yoga@3.0.0-next.9

## 1.0.0-next.8

### Patch Changes

- Updated dependencies
  [[`6e250209`](https://github.com/dotansimha/graphql-yoga/commit/6e25020916670fb50fecb5ff7c25f7216db3d78a)]:
  - graphql-yoga@3.0.0-next.8

## 1.0.0-next.7

### Patch Changes

- Updated dependencies
  [[`cebca219`](https://github.com/dotansimha/graphql-yoga/commit/cebca219c4913f45509c3a40f0f5aa6697f5914d),
  [`5f5b1160`](https://github.com/dotansimha/graphql-yoga/commit/5f5b116084cff45ed49f0c74cc449ff20fd775ac)]:
  - graphql-yoga@3.0.0-next.7

## 1.0.0-next.6

### Patch Changes

- Updated dependencies
  [[`dc45a7b5`](https://github.com/dotansimha/graphql-yoga/commit/dc45a7b57d4248501429c1bf66c0cd6ca36926fd)]:
  - graphql-yoga@3.0.0-next.6

## 1.0.0-next.5

### Patch Changes

- Updated dependencies
  [[`71554172`](https://github.com/dotansimha/graphql-yoga/commit/715541729f76be82d9f959a96e7af6126836df87)]:
  - graphql-yoga@3.0.0-next.5

## 1.0.0-next.4

### Patch Changes

- Updated dependencies
  [[`02d2aecd`](https://github.com/dotansimha/graphql-yoga/commit/02d2aecdee55e4c54454c48c2ca0fd7425796ae0),
  [`b079c93b`](https://github.com/dotansimha/graphql-yoga/commit/b079c93ba47dc94d58f7d2b738a9423c29a149a1)]:
  - graphql-yoga@3.0.0-next.4

## 1.0.0-next.3

### Patch Changes

- Updated dependencies
  [[`64e06d74`](https://github.com/dotansimha/graphql-yoga/commit/64e06d74132a118f30b42b51c0e71abced0506a4)]:
  - graphql-yoga@3.0.0-next.3

## 1.0.0-next.2

### Patch Changes

- Updated dependencies
  [[`8c674c36`](https://github.com/dotansimha/graphql-yoga/commit/8c674c365e0bac176ca296e8d531fcd28d228d5b)]:
  - graphql-yoga@3.0.0-next.2

## 1.0.0-next.1

### Patch Changes

- Updated dependencies
  [[`44878a5b`](https://github.com/dotansimha/graphql-yoga/commit/44878a5b1be937ab0ffefccc327400c80bd62847)]:
  - graphql-yoga@3.0.0-next.1

## 1.0.0-next.0

### Major Changes

- [#1359](https://github.com/dotansimha/graphql-yoga/pull/1359)
  [`5629a5cb`](https://github.com/dotansimha/graphql-yoga/commit/5629a5cb675291a0a152ca203611d88d1f45b1bf)
  Thanks [@ardatan](https://github.com/ardatan)! - _New Response Cache Plugin!!!_

  On top of [`@envelop/response-cache`](https://www.envelop.dev/plugins/use-response-cache), this
  new plugin allows you to skip execution phase even before all the GraphQL execution phases
  immediately after the GraphQL request parameters is parsed by Yoga.

  Also it doesn't need to have `documentString` stored in somewhere in order to get it back during
  the execution to generate the cache key.

  All the features of the same except for the following:
  - `session` factory function takes `GraphQLParams` and `Request` objects instead of GraphQL
    context as arguments.
    - `type SessionIdFactory = (params: GraphQLParams, request: Request) => Maybe<string>`

  - `enabled` function takes `GraphQLParams` and `Request` objects instead of GraphQL context as
    arguments.
    - `type EnabledFn = (params: GraphQLParams, request: Request) => boolean`

### Patch Changes

- Updated dependencies
  [[`2e0c4824`](https://github.com/dotansimha/graphql-yoga/commit/2e0c482418af2281c9cf0c34dd16f207d850cdb7),
  [`f46addd7`](https://github.com/dotansimha/graphql-yoga/commit/f46addd767f38bc3a48d796b0f2cb02c5f5668ef),
  [`f4b23387`](https://github.com/dotansimha/graphql-yoga/commit/f4b233876c2db52886eb5211b029377450fdb7f1),
  [`eeaced00`](https://github.com/dotansimha/graphql-yoga/commit/eeaced008fdd1b209d6db81f3351803f2a0a1089),
  [`74e1f830`](https://github.com/dotansimha/graphql-yoga/commit/74e1f830b09bc21a970f7468af1363a22b8b592b),
  [`e7a47b56`](https://github.com/dotansimha/graphql-yoga/commit/e7a47b56fbdf3abbb8f0d590ade867805a84157e),
  [`1d7f810a`](https://github.com/dotansimha/graphql-yoga/commit/1d7f810a8ee3fc00f6dbde461010683eb354da2d),
  [`209b1620`](https://github.com/dotansimha/graphql-yoga/commit/209b1620055cf64647943b1c334852a314aff3a4),
  [`098e139f`](https://github.com/dotansimha/graphql-yoga/commit/098e139f2b08196bfee04a71bcd024501dceacd8),
  [`74e1f830`](https://github.com/dotansimha/graphql-yoga/commit/74e1f830b09bc21a970f7468af1363a22b8b592b),
  [`c4b3a9c8`](https://github.com/dotansimha/graphql-yoga/commit/c4b3a9c8031f7b61420bb9cdc4bc6e7fc22615a5),
  [`1d5cde96`](https://github.com/dotansimha/graphql-yoga/commit/1d5cde96ce5b7647de7d329f9f56e398463a9152)]:
  - graphql-yoga@3.0.0-next.0
