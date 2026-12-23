# @graphql-yoga/nestjs-federation

## 5.2.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@5.2.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.2.1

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
  [[`d450b6e`](https://github.com/graphql-hive/graphql-yoga/commit/d450b6ea2acb7594dc4135c359a8989bd85ba2ba),
  [`6ec169b`](https://github.com/graphql-hive/graphql-yoga/commit/6ec169bf30c178083a680e666ddd5d5b23f766c0)]:
  - @envelop/core@6.0.2
  - @graphql-yoga/nestjs@5.2.0
  - @envelop/apollo-federation@9.0.2
  - @graphql-yoga/plugin-apollo-inline-trace@4.2.0

## 5.1.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@5.1.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.1.1

## 5.1.0

### Minor Changes

- [#4644](https://github.com/graphql-hive/graphql-yoga/pull/4644)
  [`50712e4`](https://github.com/graphql-hive/graphql-yoga/commit/50712e41d7e3f8c195237b62169c1913de880f82)
  Thanks [@jfairley](https://github.com/jfairley)! - Support the `@nestjs/platform-node` HTTP
  adapter (`'node'` platform)

### Patch Changes

- Updated dependencies
  [[`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`50712e4`](https://github.com/graphql-hive/graphql-yoga/commit/50712e41d7e3f8c195237b62169c1913de880f82)]:
  - @envelop/core@6.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.1.0
  - @graphql-yoga/nestjs@5.1.0
  - @envelop/apollo-federation@9.0.1

## 5.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@5.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@4.0.1

## 5.0.0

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

- Updated dependencies
  [[`862447a`](https://github.com/graphql-hive/graphql-yoga/commit/862447ad622be3cf945fe943b506add460eaf674),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b),
  [`be89d05`](https://github.com/graphql-hive/graphql-yoga/commit/be89d0595fbdc2f8db838befd5d08287fcaad13f),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)]:
  - @graphql-yoga/nestjs@5.0.0
  - @graphql-yoga/plugin-apollo-inline-trace@4.0.0
  - @envelop/apollo-federation@9.0.0
  - @envelop/core@6.0.0

## 4.0.4

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@4.0.4
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.6

## 4.0.3

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@4.0.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.5

## 4.0.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@4.0.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.4

## 4.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@4.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.3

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
    [`@nestjs/graphql@^14.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/graphql/v/14.0.0) (from
    `^13.0.0`, in `peerDependencies`)
- Updated dependencies
  [[`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a),
  [`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)]:
  - @graphql-yoga/nestjs@4.0.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.2

## 3.25.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.25.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.1

## 3.25.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)]:
  - @envelop/apollo-federation@8.2.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.24.0
  - @envelop/core@5.6.1
  - @graphql-yoga/nestjs@3.25.0

## 3.24.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.24.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.23.0

## 3.23.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - @envelop/apollo-federation@8.2.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.22.0
  - @envelop/core@5.6.0
  - @graphql-yoga/nestjs@3.23.0

## 3.22.3

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.22.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.3

## 3.22.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.22.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.2

## 3.22.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.22.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.1

## 3.22.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.22.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.21.0

## 3.21.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.21.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.20.0

## 3.20.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.20.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.19.0

## 3.19.1

### Patch Changes

- [#4346](https://github.com/graphql-hive/graphql-yoga/pull/4346)
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@workspace:^` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/workspace:^)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@envelop/core@workspace:^` ↗︎](https://www.npmjs.com/package/@envelop/core/v/workspace:^)
    (from `^5.3.0`, in `dependencies`)
- Updated dependencies
  [[`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.18.1
  - @graphql-yoga/nestjs@3.19.1

## 3.19.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.19.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.18.0

## 3.18.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.18.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.17.1

## 3.18.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.18.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.17.0

## 3.17.1

### Patch Changes

- [#4278](https://github.com/graphql-hive/graphql-yoga/pull/4278)
  [`b8d2f70`](https://github.com/graphql-hive/graphql-yoga/commit/b8d2f705a0461ede3ce190c49c4f55f98d5381f2)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^8.0.0` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/8.0.0)
    (from `^7.0.0`, in `dependencies`)
- Updated dependencies
  [[`b8d2f70`](https://github.com/graphql-hive/graphql-yoga/commit/b8d2f705a0461ede3ce190c49c4f55f98d5381f2)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.2
  - @graphql-yoga/nestjs@3.17.1

## 3.17.0

### Patch Changes

- Updated dependencies
  [[`3705256`](https://github.com/graphql-hive/graphql-yoga/commit/370525642b908d78c1d6238bf12c033a18cad0cd)]:
  - @graphql-yoga/nestjs@3.17.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.1

## 3.16.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.16.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.16.0

## 3.15.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.15.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.2

## 3.15.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.15.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.1

## 3.15.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.15.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.15.0

## 3.14.0

### Patch Changes

- [#4087](https://github.com/graphql-hive/graphql-yoga/pull/4087)
  [`6e04a7f`](https://github.com/graphql-hive/graphql-yoga/commit/6e04a7ff03295d5f12277b8f48428ba61f46f58e)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^7.0.0` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/7.0.0)
    (from `^6.1.3`, in `dependencies`)

- [#4088](https://github.com/graphql-hive/graphql-yoga/pull/4088)
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/core@^5.3.0` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.3.0) (from
    `^5.2.3`, in `dependencies`)
- Updated dependencies
  [[`6e04a7f`](https://github.com/graphql-hive/graphql-yoga/commit/6e04a7ff03295d5f12277b8f48428ba61f46f58e)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.14.0
  - @graphql-yoga/nestjs@3.14.0

## 3.13.5

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.13.5
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.5

## 3.13.4

### Patch Changes

- Updated dependencies
  [[`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.4
  - @graphql-yoga/nestjs@3.13.4

## 3.13.3

### Patch Changes

- Updated dependencies
  [[`3a7ef74`](https://github.com/graphql-hive/graphql-yoga/commit/3a7ef74eae1f1926213f671b20521bed14496873)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.3
  - @graphql-yoga/nestjs@3.13.3

## 3.13.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.13.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.2

## 3.13.1

### Patch Changes

- [#3865](https://github.com/dotansimha/graphql-yoga/pull/3865)
  [`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^6.1.3` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/6.1.3)
    (from `^6.1.1`, in `dependencies`)
  - Updated dependency
    [`@envelop/core@^5.2.3` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.2.3) (from
    `^5.2.1`, in `dependencies`)
- Updated dependencies
  [[`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.1
  - @graphql-yoga/nestjs@3.13.1

## 3.13.0

### Patch Changes

- [#3793](https://github.com/dotansimha/graphql-yoga/pull/3793)
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^6.1.1` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/6.1.1)
    (from `^6.0.0`, in `dependencies`)
  - Updated dependency
    [`@envelop/core@^5.2.1` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.2.1) (from
    `^5.0.0`, in `dependencies`)
- Updated dependencies
  [[`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.13.0
  - @graphql-yoga/nestjs@3.13.0

## 3.12.3

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.12.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.3

## 3.12.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.12.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.2

## 3.12.1

### Patch Changes

- Updated dependencies
  [[`1d438ce`](https://github.com/dotansimha/graphql-yoga/commit/1d438ce455b6fbee78dc4e9d33c72a4e74384a44)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.1

## 3.12.0

### Patch Changes

- [#3780](https://github.com/dotansimha/graphql-yoga/pull/3780)
  [`ea63828`](https://github.com/dotansimha/graphql-yoga/commit/ea6382820673b63b80885d5a317900a677bbc29a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^6.0.0` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/6.0.0)
    (from `^5.0.0`, in `dependencies`)
- Updated dependencies
  [[`ea63828`](https://github.com/dotansimha/graphql-yoga/commit/ea6382820673b63b80885d5a317900a677bbc29a)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.12.0
  - @graphql-yoga/nestjs@3.12.0

## 3.11.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.11.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.11.0

## 3.10.13

### Patch Changes

- Updated dependencies
  [[`31b7754`](https://github.com/dotansimha/graphql-yoga/commit/31b7754fd93d74682576b4f4765385805e78cf17)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.12

## 3.10.12

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.12
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.11

## 3.10.11

### Patch Changes

- [#3676](https://github.com/dotansimha/graphql-yoga/pull/3676)
  [`c9b167b`](https://github.com/dotansimha/graphql-yoga/commit/c9b167bc8fdf8478649f6507426b336836098c11)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@nestjs/graphql@^13.0.0` ↗︎](https://www.npmjs.com/package/@nestjs/graphql/v/13.0.0) (from
    `^12.0.0`, in `peerDependencies`)
- Updated dependencies
  [[`c9b167b`](https://github.com/dotansimha/graphql-yoga/commit/c9b167bc8fdf8478649f6507426b336836098c11)]:
  - @graphql-yoga/nestjs@3.10.11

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
- Updated dependencies
  [[`356d5f2`](https://github.com/dotansimha/graphql-yoga/commit/356d5f2be30b6a73fc1a4d7efab57a4213728684),
  [`d4cbae1`](https://github.com/dotansimha/graphql-yoga/commit/d4cbae12348a39a2f64d7048dc582ebbaac93a5b)]:
  - @graphql-yoga/nestjs@3.10.10
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.10

## 3.10.9

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.9
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.9

## 3.10.8

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.8
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.8

## 3.10.7

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.7
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.7

## 3.10.6

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.6
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.6

## 3.10.5

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.5
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.5

## 3.10.4

### Patch Changes

- Updated dependencies
  [[`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.4
  - @graphql-yoga/nestjs@3.10.4

## 3.10.3

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.3

## 3.10.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.10.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.2

## 3.10.1

### Patch Changes

- Updated dependencies
  [[`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.1
  - @graphql-yoga/nestjs@3.10.1

## 3.10.0

### Patch Changes

- Updated dependencies
  [[`6e2ab86`](https://github.com/dotansimha/graphql-yoga/commit/6e2ab86060b4e88f8ab80b8b8c7c844c866bb5a0)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.10.0
  - @graphql-yoga/nestjs@3.10.0

## 3.9.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.9.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.9.0

## 3.8.0

### Patch Changes

- Updated dependencies
  [[`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.8.0
  - @graphql-yoga/nestjs@3.8.0

## 3.7.0

### Patch Changes

- Updated dependencies
  [[`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.7.0
  - @graphql-yoga/nestjs@3.7.0

## 3.6.3

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.6.3
  - @graphql-yoga/plugin-apollo-inline-trace@3.6.3

## 3.6.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.6.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.6.2

## 3.6.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.6.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.6.1

## 3.6.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.6.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.6.0

## 3.5.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.5.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.5.0

## 3.4.0

### Patch Changes

- Updated dependencies
  [[`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546),
  [`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546)]:
  - @graphql-yoga/nestjs@3.4.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.4.0

## 3.3.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.3.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.3.1

## 3.3.0

### Patch Changes

- Updated dependencies
  [[`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.3.0
  - @graphql-yoga/nestjs@3.3.0

## 3.2.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.2.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.2.0

## 3.1.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.1.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.1.1

## 3.1.0

### Patch Changes

- Updated dependencies
  [[`b1f0e3a2`](https://github.com/dotansimha/graphql-yoga/commit/b1f0e3a2986956c6791a251df908e3f8b50ec966)]:
  - @graphql-yoga/nestjs@3.1.0
  - @graphql-yoga/plugin-apollo-inline-trace@3.1.0

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.0.2
  - @graphql-yoga/plugin-apollo-inline-trace@3.0.2

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@3.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@3.0.1

## 3.0.0

### Major Changes

- [#3070](https://github.com/dotansimha/graphql-yoga/pull/3070)
  [`5b615478`](https://github.com/dotansimha/graphql-yoga/commit/5b6154783957874281bdf180575cdf57fadb75bf)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/apollo-federation@^5.0.0` ↗︎](https://www.npmjs.com/package/@envelop/apollo-federation/v/5.0.0)
    (from `^4.0.0`, in `dependencies`)
  - Updated dependency
    [`@envelop/core@^5.0.0` ↗︎](https://www.npmjs.com/package/@envelop/core/v/5.0.0) (from
    `^4.0.0`, in `dependencies`)

- [#3063](https://github.com/dotansimha/graphql-yoga/pull/3063)
  [`01430e03`](https://github.com/dotansimha/graphql-yoga/commit/01430e03288f072a9cb09b0b898316b1f5b58a5f)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - **Breaking Change:** Drop support of
  Node.js 16

### Patch Changes

- Updated dependencies
  [[`5b615478`](https://github.com/dotansimha/graphql-yoga/commit/5b6154783957874281bdf180575cdf57fadb75bf),
  [`01430e03`](https://github.com/dotansimha/graphql-yoga/commit/01430e03288f072a9cb09b0b898316b1f5b58a5f)]:
  - @graphql-yoga/plugin-apollo-inline-trace@3.0.0
  - @graphql-yoga/nestjs@3.0.0

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@2.1.1
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.5

## 2.2.0

### Patch Changes

- Updated dependencies
  [[`bb583a11`](https://github.com/dotansimha/graphql-yoga/commit/bb583a112a99ea99e4af1af9d6d5e31adecfed3b)]:
  - @graphql-yoga/nestjs@2.1.0

## 2.1.0

### Minor Changes

- [#2966](https://github.com/dotansimha/graphql-yoga/pull/2966)
  [`5740159d`](https://github.com/dotansimha/graphql-yoga/commit/5740159d6f599affc04cb58ea40f9fcbe2efd32f)
  Thanks [@vasily-polonsky](https://github.com/vasily-polonsky)! - support subscriptions for nestjs
  federation

## 2.0.4

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@2.0.4
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies
  [[`5efb8250`](https://github.com/dotansimha/graphql-yoga/commit/5efb82502da245f2fe730cc18f4af283d31a835c)]:
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.3
  - @graphql-yoga/nestjs@2.0.3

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
  [[`9feb88f6`](https://github.com/dotansimha/graphql-yoga/commit/9feb88f6804ce05c28deb4c442fc21c0f23b8db8),
  [`93c96eed`](https://github.com/dotansimha/graphql-yoga/commit/93c96eedd43b63314a05181feea45bdedecd31b4)]:
  - @graphql-yoga/nestjs@2.0.2
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.2

## 2.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@2.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.1

## 2.0.0

### Major Changes

- [#2767](https://github.com/dotansimha/graphql-yoga/pull/2767)
  [`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca)
  Thanks [@renovate](https://github.com/apps/renovate)! - Drop support for Node.js 14. Require
  Node.js `>=16`.

### Patch Changes

- Updated dependencies
  [[`4228c1d5`](https://github.com/dotansimha/graphql-yoga/commit/4228c1d54ed785fac1fb9669d861ed46659872ca)]:
  - @graphql-yoga/plugin-apollo-inline-trace@2.0.0
  - @graphql-yoga/nestjs@2.0.0

## 1.1.1

### Patch Changes

- Updated dependencies
  [[`c50ea51c`](https://github.com/dotansimha/graphql-yoga/commit/c50ea51c992a6a480799655225727081585f0010)]:
  - @graphql-yoga/plugin-apollo-inline-trace@1.9.1
  - @graphql-yoga/nestjs@1.1.1

## 1.1.0

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@1.1.0
  - @graphql-yoga/plugin-apollo-inline-trace@1.9.0

## 1.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-yoga/nestjs@1.0.1
  - @graphql-yoga/plugin-apollo-inline-trace@1.8.1

## 1.0.0

### Major Changes

- [#2525](https://github.com/dotansimha/graphql-yoga/pull/2525)
  [`41f4a545`](https://github.com/dotansimha/graphql-yoga/commit/41f4a545637e3ab16cf8119c4950ea7fe5ab3eb6)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - GraphQL Yoga driver with Apollo Federation
  for NestJS GraphQL

### Patch Changes

- Updated dependencies
  [[`41f4a545`](https://github.com/dotansimha/graphql-yoga/commit/41f4a545637e3ab16cf8119c4950ea7fe5ab3eb6)]:
  - @graphql-yoga/nestjs@1.0.0
  - @graphql-yoga/plugin-apollo-inline-trace@1.8.0
