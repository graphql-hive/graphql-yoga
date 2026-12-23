# @graphql-yoga/plugin-prometheus

## 7.2.1

### Patch Changes

- Updated dependencies
  [[`ca10da0`](https://github.com/graphql-hive/graphql-yoga/commit/ca10da031293ef7b86737fbb9c4914444c68afa3)]:
  - graphql-yoga@6.2.1

## 7.2.0

### Patch Changes

- Updated dependencies
  [[`69c5b3e`](https://github.com/graphql-hive/graphql-yoga/commit/69c5b3ea0cc21d15ffb73ee1b5870a48e2c595b8),
  [`3f0338c`](https://github.com/graphql-hive/graphql-yoga/commit/3f0338cc67259925c0220485a4acc20ac1d09c8f)]:
  - graphql-yoga@6.2.0
  - @envelop/prometheus@15.0.2

## 7.1.1

### Patch Changes

- Updated dependencies
  [[`ce73ba2`](https://github.com/graphql-hive/graphql-yoga/commit/ce73ba2c3b954dd8df9c43c2eaf0d378811fd06d),
  [`3285ba5`](https://github.com/graphql-hive/graphql-yoga/commit/3285ba5d9361f00221f4440d808f389a06b57aa2)]:
  - graphql-yoga@6.1.1

## 7.1.0

### Patch Changes

- Updated dependencies
  [[`045fc2f`](https://github.com/graphql-hive/graphql-yoga/commit/045fc2f77953d9b81a9e242d8351e9924039b531),
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8),
  [`cfd0092`](https://github.com/graphql-hive/graphql-yoga/commit/cfd00928667ccae8f0418938a2b24a4dae9d3314),
  [`35501fe`](https://github.com/graphql-hive/graphql-yoga/commit/35501fe17bfb15405c64759c7c41adb4559b1679),
  [`807c7af`](https://github.com/graphql-hive/graphql-yoga/commit/807c7afc78151457a09c5940e1985f59f15136f1)]:
  - graphql-yoga@6.1.0
  - @envelop/prometheus@15.0.1

## 7.0.1

### Patch Changes

- Updated dependencies
  [[`d73f61c`](https://github.com/graphql-hive/graphql-yoga/commit/d73f61cef09d7770282a2b777aa3771db7612f67)]:
  - graphql-yoga@6.0.1

## 7.0.0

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
  [`5334079`](https://github.com/graphql-hive/graphql-yoga/commit/5334079167b7e5008f933c8b005bb3617ddb9f86),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)]:
  - graphql-yoga@6.0.0
  - @envelop/prometheus@15.0.0

## 6.19.6

### Patch Changes

- Updated dependencies
  [[`9294289`](https://github.com/graphql-hive/graphql-yoga/commit/9294289db7063889059ac16ef130480d42997e8a)]:
  - graphql-yoga@5.24.6

## 6.19.5

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.24.5

## 6.19.4

### Patch Changes

- Updated dependencies
  [[`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)]:
  - graphql-yoga@5.24.4

## 6.19.3

### Patch Changes

- Updated dependencies
  [[`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)]:
  - graphql-yoga@5.24.3

## 6.19.2

### Patch Changes

- Updated dependencies
  [[`c08efde`](https://github.com/graphql-hive/graphql-yoga/commit/c08efdefec2c237b5456fe796d893e86d261415a)]:
  - graphql-yoga@5.24.2

## 6.19.1

### Patch Changes

- Updated dependencies
  [[`c6a9aa4`](https://github.com/graphql-hive/graphql-yoga/commit/c6a9aa4bf7e72762e6d296e052912315a0cf38b2)]:
  - graphql-yoga@5.24.1

## 6.19.0

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871),
  [`3763aca`](https://github.com/graphql-hive/graphql-yoga/commit/3763aca9ece351bb65b06babc05263d9a119c8f9)]:
  - @envelop/prometheus@14.2.1
  - graphql-yoga@5.24.0

## 6.18.0

### Patch Changes

- Updated dependencies
  [[`c80f43c`](https://github.com/graphql-hive/graphql-yoga/commit/c80f43cd6d9924f32ca4256861578c830564dd3d),
  [`d3b4164`](https://github.com/graphql-hive/graphql-yoga/commit/d3b41647cbc8c9266895002cf01ee5bd3b87dc84)]:
  - graphql-yoga@5.23.0

## 6.17.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - @envelop/prometheus@14.2.0
  - graphql-yoga@5.22.0

## 6.16.3

### Patch Changes

- Updated dependencies
  [[`04014d2`](https://github.com/graphql-hive/graphql-yoga/commit/04014d248ed9300835b1550a0d53ff61d83023b5)]:
  - graphql-yoga@5.21.3

## 6.16.2

### Patch Changes

- Updated dependencies
  [[`39b55ba`](https://github.com/graphql-hive/graphql-yoga/commit/39b55bada507c8796e84bdbac1dccc81bce8cff0)]:
  - graphql-yoga@5.21.2

## 6.16.1

### Patch Changes

- Updated dependencies
  [[`4b43efd`](https://github.com/graphql-hive/graphql-yoga/commit/4b43efd8f39a7200c4401a5efbd4dbff772b3355)]:
  - graphql-yoga@5.21.1

## 6.16.0

### Patch Changes

- Updated dependencies
  [[`e263f7e`](https://github.com/graphql-hive/graphql-yoga/commit/e263f7ec25855fb28fe7da2a94290ec8a0a3589e)]:
  - graphql-yoga@5.21.0

## 6.15.0

### Patch Changes

- Updated dependencies
  [[`93f1dc0`](https://github.com/graphql-hive/graphql-yoga/commit/93f1dc0d7231372b86450ab6aefd7e15df32a8c2)]:
  - graphql-yoga@5.20.0

## 6.14.0

### Patch Changes

- Updated dependencies
  [[`7e0aaf6`](https://github.com/graphql-hive/graphql-yoga/commit/7e0aaf63ab4abc8e3f76f53898c8a85de60c641b)]:
  - graphql-yoga@5.19.0

## 6.13.1

### Patch Changes

- [#4346](https://github.com/graphql-hive/graphql-yoga/pull/4346)
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@workspace:^` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/workspace:^)
    (from `^14.0.0`, in `dependencies`)
- Updated dependencies
  [[`9a221c3`](https://github.com/graphql-hive/graphql-yoga/commit/9a221c360c81e8ddda058c1f6a256cbfbe5dd6b9),
  [`f98149a`](https://github.com/graphql-hive/graphql-yoga/commit/f98149a8d79b3882dea3f045079825b26021b53e)]:
  - graphql-yoga@5.18.1

## 6.13.0

### Patch Changes

- Updated dependencies
  [[`3eabd17`](https://github.com/graphql-hive/graphql-yoga/commit/3eabd17faae2d85dae09608370707ba2833052bd)]:
  - graphql-yoga@5.18.0

## 6.12.1

### Patch Changes

- Updated dependencies
  [[`c27f550`](https://github.com/graphql-hive/graphql-yoga/commit/c27f5506f579318a333c86aaa5aa861f21b16784)]:
  - graphql-yoga@5.17.1

## 6.12.0

### Patch Changes

- Updated dependencies
  [[`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb),
  [`66c370c`](https://github.com/graphql-hive/graphql-yoga/commit/66c370cb185f632ec9d28cf642d3049a981effeb)]:
  - graphql-yoga@5.17.0

## 6.11.3

### Patch Changes

- [#4296](https://github.com/graphql-hive/graphql-yoga/pull/4296)
  [`d39201e`](https://github.com/graphql-hive/graphql-yoga/commit/d39201e4dcb02ebba995b3b88ee7fa8fd79619d2)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Plugin stops and handles parsing errors

  Previously it would throw an unhandled exception becauase Prometheus was expecting a GraphQL
  document in onParse hook always, but it can also be an error.

## 6.11.2

### Patch Changes

- [#4278](https://github.com/graphql-hive/graphql-yoga/pull/4278)
  [`b8d2f70`](https://github.com/graphql-hive/graphql-yoga/commit/b8d2f705a0461ede3ce190c49c4f55f98d5381f2)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^14.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/14.0.0)
    (from `^13.0.0`, in `dependencies`)

- [#4269](https://github.com/graphql-hive/graphql-yoga/pull/4269)
  [`a191076`](https://github.com/graphql-hive/graphql-yoga/commit/a1910762dccd6f0092be3e3afcce3507b04a1208)
  Thanks [@ardatan](https://github.com/ardatan)! - Disable the endpoint when `endpoint: false`

- Updated dependencies
  [[`ba38629`](https://github.com/graphql-hive/graphql-yoga/commit/ba38629974f7ad353a28efd7ab83b7ffe938881c)]:
  - graphql-yoga@5.16.2

## 6.11.1

### Patch Changes

- Updated dependencies
  [[`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a),
  [`e1f52b6`](https://github.com/graphql-hive/graphql-yoga/commit/e1f52b656c30e94d13d050a9211740c5b1d49913),
  [`6f83cea`](https://github.com/graphql-hive/graphql-yoga/commit/6f83cea1aa1e2166664304f6853e7d5f88f0739a)]:
  - graphql-yoga@5.16.1

## 6.11.0

### Patch Changes

- Updated dependencies
  [[`a4e1c5f`](https://github.com/graphql-hive/graphql-yoga/commit/a4e1c5f8bfbaada3ffea4a7a2b090ce7e015e715),
  [`0a7a635`](https://github.com/graphql-hive/graphql-yoga/commit/0a7a635f60886e6ecaa9a5e4245c15a00f9d9737)]:
  - graphql-yoga@5.16.0

## 6.10.2

### Patch Changes

- Updated dependencies
  [[`e7b8906`](https://github.com/graphql-hive/graphql-yoga/commit/e7b8906d2259c643b61a4fc1d8345df533a64eb9)]:
  - graphql-yoga@5.15.2

## 6.10.1

### Patch Changes

- Updated dependencies
  [[`ecd605b`](https://github.com/graphql-hive/graphql-yoga/commit/ecd605bc3d8ae3989dd09be31b89c1f5ae94c8be)]:
  - graphql-yoga@5.15.1

## 6.10.0

### Patch Changes

- Updated dependencies
  [[`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5),
  [`ccb5c53`](https://github.com/graphql-hive/graphql-yoga/commit/ccb5c536a81165a8581e63341c5a80109fe15cf5)]:
  - graphql-yoga@5.15.0

## 6.9.0

### Patch Changes

- [#4087](https://github.com/graphql-hive/graphql-yoga/pull/4087)
  [`6e04a7f`](https://github.com/graphql-hive/graphql-yoga/commit/6e04a7ff03295d5f12277b8f48428ba61f46f58e)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^13.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/13.0.0)
    (from `^12.1.3`, in `dependencies`)
- Updated dependencies
  [[`5f75a42`](https://github.com/graphql-hive/graphql-yoga/commit/5f75a42c8a739fad10f951e2d4953495e93b743e),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1),
  [`98c82a5`](https://github.com/graphql-hive/graphql-yoga/commit/98c82a5d70040f488d72cfda52b8afa81b5da2a1)]:
  - graphql-yoga@5.14.0

## 6.8.5

### Patch Changes

- Updated dependencies
  [[`8b41a52`](https://github.com/graphql-hive/graphql-yoga/commit/8b41a522917826b7ea24eca97e421b5aaeda6337)]:
  - graphql-yoga@5.13.5

## 6.8.4

### Patch Changes

- Updated dependencies
  [[`000c33d`](https://github.com/graphql-hive/graphql-yoga/commit/000c33dc043454f4b73d15f03c3e688cfb9d0901)]:
  - graphql-yoga@5.13.4

## 6.8.3

### Patch Changes

- Updated dependencies
  [[`1773c8c`](https://github.com/graphql-hive/graphql-yoga/commit/1773c8c193e7cf7dc34710da8422fb951c4f4a41),
  [`3a7ef74`](https://github.com/graphql-hive/graphql-yoga/commit/3a7ef74eae1f1926213f671b20521bed14496873)]:
  - graphql-yoga@5.13.3

## 6.8.2

### Patch Changes

- Updated dependencies
  [[`abe91bd`](https://github.com/dotansimha/graphql-yoga/commit/abe91bd9039376f50b81babae61bcfb8f7e01a36),
  [`9311842`](https://github.com/dotansimha/graphql-yoga/commit/9311842f82e098404c31921244a74695cd1f2392)]:
  - graphql-yoga@5.13.2

## 6.8.1

### Patch Changes

- [#3865](https://github.com/dotansimha/graphql-yoga/pull/3865)
  [`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^12.1.3` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/12.1.3)
    (from `^12.1.1`, in `dependencies`)
- Updated dependencies
  [[`dee7995`](https://github.com/dotansimha/graphql-yoga/commit/dee79952919d001bdd4f5b3d802be1bc62051565)]:
  - graphql-yoga@5.13.1

## 6.8.0

### Patch Changes

- [#3793](https://github.com/dotansimha/graphql-yoga/pull/3793)
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^12.1.1` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/12.1.1)
    (from `^12.0.0`, in `dependencies`)
- Updated dependencies
  [[`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`63b78d5`](https://github.com/dotansimha/graphql-yoga/commit/63b78d5a7f6f7fd1d5939e92ede2574fda9d08dd),
  [`6ed67e8`](https://github.com/dotansimha/graphql-yoga/commit/6ed67e8cd7e5fe6f982096a3056d3336f4a29752)]:
  - graphql-yoga@5.13.0

## 6.7.2

### Patch Changes

- Updated dependencies
  [[`a6b3de9`](https://github.com/dotansimha/graphql-yoga/commit/a6b3de917ca50806d691330a58ee17e31c87cd2c)]:
  - graphql-yoga@5.12.2

## 6.7.1

### Patch Changes

- Updated dependencies
  [[`fbf328c`](https://github.com/dotansimha/graphql-yoga/commit/fbf328c2af38f4d449221bf262561fd76c64db55)]:
  - graphql-yoga@5.12.1

## 6.7.0

### Patch Changes

- [#3780](https://github.com/dotansimha/graphql-yoga/pull/3780)
  [`ea63828`](https://github.com/dotansimha/graphql-yoga/commit/ea6382820673b63b80885d5a317900a677bbc29a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^12.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/12.0.0)
    (from `^11.1.0`, in `dependencies`)
- Updated dependencies
  [[`96498ee`](https://github.com/dotansimha/graphql-yoga/commit/96498ee25fd310d781ce006b1fe7064c66e64fc3),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b),
  [`5150146`](https://github.com/dotansimha/graphql-yoga/commit/5150146a2d0b8f444a3527950d7163126a0fe24b)]:
  - graphql-yoga@5.12.0

## 6.6.0

### Patch Changes

- Updated dependencies
  [[`5fd15b8`](https://github.com/dotansimha/graphql-yoga/commit/5fd15b851a0141839346ce918207a607c00ac205),
  [`d13b8a4`](https://github.com/dotansimha/graphql-yoga/commit/d13b8a4a25f665e8484d64214b566e207de73514)]:
  - graphql-yoga@5.11.0

## 6.5.9

### Patch Changes

- Updated dependencies
  [[`1c055f5`](https://github.com/dotansimha/graphql-yoga/commit/1c055f597b59a2c6c6ab8ae10b8e9b771c91c2c1)]:
  - graphql-yoga@5.10.11

## 6.5.8

### Patch Changes

- Updated dependencies []:
  - graphql-yoga@5.10.10

## 6.5.7

### Patch Changes

- [#3651](https://github.com/dotansimha/graphql-yoga/pull/3651)
  [`690294a`](https://github.com/dotansimha/graphql-yoga/commit/690294a97fb57bad9ddb38d69d14fcb3cbf5c4ff)
  Thanks [@ardatan](https://github.com/ardatan)! - `request` is missing when GraphQL WS is used as
  expected, and as we don't need HTTP/Yoga specific metrics, this should be skipped

## 6.5.6

### Patch Changes

- Updated dependencies
  [[`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3),
  [`d24c5d5`](https://github.com/dotansimha/graphql-yoga/commit/d24c5d58e05b6f3b59b7745a55ba9c8dc6fb3aa3)]:
  - graphql-yoga@5.10.9

## 6.5.5

### Patch Changes

- Updated dependencies
  [[`ed344ea`](https://github.com/dotansimha/graphql-yoga/commit/ed344ea7fed85163eba0c636b5b7f64c482ce150)]:
  - graphql-yoga@5.10.8

## 6.5.4

### Patch Changes

- Updated dependencies
  [[`8fee214`](https://github.com/dotansimha/graphql-yoga/commit/8fee214eac4be3e9e18935502d32de69f0a1484e),
  [`1df4912`](https://github.com/dotansimha/graphql-yoga/commit/1df4912693fad5efaf2fe99bf0433c9abc829004)]:
  - graphql-yoga@5.10.7

## 6.5.3

### Patch Changes

- Updated dependencies
  [[`121ccba`](https://github.com/dotansimha/graphql-yoga/commit/121ccbafcafb7e90d4ec6c210b62a439a040d41a)]:
  - graphql-yoga@5.10.6

## 6.5.2

### Patch Changes

- Updated dependencies
  [[`eca7cd1`](https://github.com/dotansimha/graphql-yoga/commit/eca7cd1163c58a5505ea371f745cb196f8bb20df),
  [`05fe345`](https://github.com/dotansimha/graphql-yoga/commit/05fe34588fbeb28de847db9d7d58c5a6ae90e36b)]:
  - graphql-yoga@5.10.5

## 6.5.1

### Patch Changes

- [#3520](https://github.com/dotansimha/graphql-yoga/pull/3520)
  [`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^11.1.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/11.1.0)
    (from `11.1.0`, in `dependencies`)
- Updated dependencies
  [[`944ecd5`](https://github.com/dotansimha/graphql-yoga/commit/944ecd55abb1b77e88950eb3396919939915feb7)]:
  - graphql-yoga@5.10.4

## 6.5.0

### Minor Changes

- [#3489](https://github.com/dotansimha/graphql-yoga/pull/3489)
  [`131dfa3`](https://github.com/dotansimha/graphql-yoga/commit/131dfa3f1b2e644501de4cfbc261d4b384bd20b1)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Allow to explicitly control which
  events and timing should be observe.

  Each metric can now be configured to observe events and timings only for certain GraphQL pipeline
  phases, or depending on the request context.

  ## Example: trace only execution and subscription errors

  ```ts
  import { execute, parse, specifiedRules, subscribe, validate } from 'graphql'
  import { envelop, useEngine } from '@envelop/core'
  import { usePrometheus } from '@envelop/prometheus'

  const TRACKED_OPERATION_NAMES = [
    // make a list of operation that you want to monitor
  ]

  const getEnveloped = envelop({
    plugins: [
      useEngine({ parse, validate, specifiedRules, execute, subscribe }),
      usePrometheus({
        metrics: {
          // Here, an array of phases can be provided to enable the metric only on certain phases.
          // In this example, only error happening during the execute and subscribe phases will tracked
          graphql_envelop_phase_error: ['execute', 'subscribe']
        }
      })
    ]
  })
  ```

  ## Example: Monitor timing only of a set of operations by name

  ```ts
  import { execute, parse, specifiedRules, subscribe, validate } from 'graphql'
  import { envelop, useEngine } from '@envelop/core'
  import { usePrometheus } from '@envelop/prometheus'

  const TRACKED_OPERATION_NAMES = [
    // make a list of operation that you want to monitor
  ]

  const getEnveloped = envelop({
    plugins: [
      useEngine({ parse, validate, specifiedRules, execute, subscribe }),
      usePrometheus({
        metrics: {
          graphql_yoga_http_duration: createHistogram({
            registry,
            histogram: {
              name: 'graphql_envelop_request_duration',
              help: 'Time spent on HTTP connection',
              labelNames: ['operationName']
            },
            fillLabelsFn: ({ operationName }, _rawContext) => ({ operationName }),
            phases: ['execute', 'subscribe'],

            // Here `shouldObserve` control if the request timing should be observed, based on context
            shouldObserve: ({ operationName }) => TRACKED_OPERATIONS.includes(operationName)
          })
        }
      })
    ]
  })
  ```

  ## Default Behavior Change

  A metric is enabled using `true` value in metrics options will observe in every phases available.

  Previously, which phase was observe was depending on which other metric were enabled. For example,
  this config would only trace validation error:

  ```ts
  usePrometheus({
    metrics: {
      graphql_envelop_phase_error: true,
      graphql_envelop_phase_validate: true
    }
  })
  ```

  This is no longer the case. If you were relying on this behavior, please use an array of string to
  restrict observed phases.

  ```ts
  usePrometheus({
    metrics: {
      graphql_envelop_phase_error: ['validate']
    }
  })
  ```

  ## Deprecation

  The `fillLabelFn` function was provided the `response` and `request` through the `context`
  argument.

  This is now deprecated, `request` and `response` are now available in the first `params` argument.
  This change allows to provide better typing, since `context` is not typed.

### Patch Changes

- [#3489](https://github.com/dotansimha/graphql-yoga/pull/3489)
  [`131dfa3`](https://github.com/dotansimha/graphql-yoga/commit/131dfa3f1b2e644501de4cfbc261d4b384bd20b1)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@11.1.0-alpha-20241122091727-adade563355e3d213f27427a9a1d86adf9431d41` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/11.1.0)
    (from `11.0.0`, in `dependencies`)

- [#3519](https://github.com/dotansimha/graphql-yoga/pull/3519)
  [`ca1e8b4`](https://github.com/dotansimha/graphql-yoga/commit/ca1e8b44c26e509397bee5cfdb5074f6e809fc34)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@11.1.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/11.1.0)
    (from `11.1.0-alpha-20241122091727-adade563355e3d213f27427a9a1d86adf9431d41`, in `dependencies`)

## 6.4.3

### Patch Changes

- Updated dependencies
  [[`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b),
  [`c93366d`](https://github.com/dotansimha/graphql-yoga/commit/c93366df8b4a2edd209d1eb94d989eaba3b7031b)]:
  - graphql-yoga@5.10.3

## 6.4.2

### Patch Changes

- Updated dependencies
  [[`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da),
  [`7a413bc`](https://github.com/dotansimha/graphql-yoga/commit/7a413bc4fac839fbdc4fbb3cd5241c7828b2f6da)]:
  - graphql-yoga@5.10.2

## 6.4.1

### Patch Changes

- Updated dependencies
  [[`20cd9b6`](https://github.com/dotansimha/graphql-yoga/commit/20cd9b6cd58b507580e3d39621eb3dbc2ca4e781)]:
  - graphql-yoga@5.10.1

## 6.4.0

### Patch Changes

- Updated dependencies
  [[`f81501c`](https://github.com/dotansimha/graphql-yoga/commit/f81501c70213330323a1d6ee9d45b3206af3675f)]:
  - graphql-yoga@5.10.0

## 6.3.0

### Patch Changes

- Updated dependencies
  [[`2523d9f`](https://github.com/dotansimha/graphql-yoga/commit/2523d9fa954b82e11412918aab2ae6fe7e7611d6),
  [`87ee333`](https://github.com/dotansimha/graphql-yoga/commit/87ee333724c0c6e0b9f72aa50e38a0a8a080593f)]:
  - graphql-yoga@5.9.0

## 6.2.0

### Patch Changes

- Updated dependencies
  [[`18fe916`](https://github.com/dotansimha/graphql-yoga/commit/18fe916853fc6192b8b2a607f91b67f3a7cae7bc),
  [`6bb19ed`](https://github.com/dotansimha/graphql-yoga/commit/6bb19edf5b103d6d9b6088e2e22cfa71a85f26f7)]:
  - graphql-yoga@5.8.0

## 6.1.0

### Patch Changes

- Updated dependencies
  [[`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752),
  [`5dae4ab`](https://github.com/dotansimha/graphql-yoga/commit/5dae4abeb6a4aa82f396a19d31d0155fe10bc752)]:
  - graphql-yoga@5.7.0

## 6.0.0

### Major Changes

- [#3391](https://github.com/dotansimha/graphql-yoga/pull/3391)
  [`0788d8a`](https://github.com/dotansimha/graphql-yoga/commit/0788d8ab90642a87af0623cfacfdb85aa9f38500)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - **Breaking Change:** Rename all metrics
  options to their actual metric name to avoid confusion.

  All metric options have been moved under a mandatory `metrics` key, and the name of each options
  have been renamed to match the default metric name.

  The plugin option argument is also now mandatory.

  ```diff
  export const serveConfig = defineConfig({
    plugins: pluginCtx => [
      usePrometheus({
        ...pluginCtx,

        // Enable all available metrics
  -     http: true
  -     requestSummary: true,
  -     parse: true,
  -     validate: true,
  -     contextBuilding: true,
  -     execute: true,
  -     subscribe: true,
  -     errors: true,
  -     deprecatedFields: true,
  -     requestTotalDuration: true,
  -     schemaChangeCount: true,

        // Warning: enabling resolvers level metrics will introduce significant overhead
  -     resolvers: true,
  +     metrics: {
  +       graphql_yoga_http_duration: true,
  +       graphql_envelop_request_time_summary: true,
  +       graphql_envelop_phase_parse: true,
  +       graphql_envelop_phase_validate: true,
  +       graphql_envelop_phase_context: true,
  +       graphql_envelop_phase_execute: true,
  +       graphql_envelop_phase_subscribe: true,
  +       graphql_envelop_error_result: true,
  +       graphql_envelop_deprecated_field: true,
  +       graphql_envelop_request_duration: true,
  +       graphql_envelop_schema_change: true,

          // Warning: enabling resolvers level metrics will introduce significant overhead
  +       graphql_envelop_execute_resolver: true,
  +     }
      })
    ]
  })
  ```

- [#3408](https://github.com/dotansimha/graphql-yoga/pull/3408)
  [`88393b3`](https://github.com/dotansimha/graphql-yoga/commit/88393b3fae602c969ce99a0075439e1322c896d3)
  Thanks [@dotansimha](https://github.com/dotansimha)! - By default, the following metrics are now
  enabled:
  - `graphql_envelop_deprecated_field`
  - `graphql_envelop_request`
  - `graphql_envelop_request_duration`
  - `graphql_envelop_request_time_summary`
  - `graphql_envelop_phase_parse`
  - `graphql_envelop_phase_validate`
  - `graphql_envelop_phase_context`
  - `graphql_envelop_error_result`
  - `graphql_envelop_phase_execute`
  - `graphql_envelop_phase_subscribe`
  - `graphql_envelop_schema_change`
  - `graphql_yoga_http_duration`

### Minor Changes

- [#3391](https://github.com/dotansimha/graphql-yoga/pull/3391)
  [`0788d8a`](https://github.com/dotansimha/graphql-yoga/commit/0788d8ab90642a87af0623cfacfdb85aa9f38500)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Add missing labels `path` and `phase`
  of `graphql_envelop_error_result` metric to the configuration.

  Add missing labels `method` and `statusCode` of `graphql_yoga_http_duration` metric to the
  configuration.

### Patch Changes

- [#3391](https://github.com/dotansimha/graphql-yoga/pull/3391)
  [`0788d8a`](https://github.com/dotansimha/graphql-yoga/commit/0788d8ab90642a87af0623cfacfdb85aa9f38500)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@11.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/11.0.0)
    (from `^10.0.0`, in `dependencies`)

## 5.3.3

### Patch Changes

- Updated dependencies
  [[`0866c1b`](https://github.com/dotansimha/graphql-yoga/commit/0866c1be8868eb891a0a62e36c9270d87f205330)]:
  - graphql-yoga@5.6.3

## 5.3.2

### Patch Changes

- Updated dependencies
  [[`b7bf47b`](https://github.com/dotansimha/graphql-yoga/commit/b7bf47bf72f3c04de6de7866aa68cdd5eac90566),
  [`81a736b`](https://github.com/dotansimha/graphql-yoga/commit/81a736be76cb91049fc9ef54f536ce79e0c90e16)]:
  - graphql-yoga@5.6.2

## 5.3.1

### Patch Changes

- Updated dependencies
  [[`4252e3d`](https://github.com/dotansimha/graphql-yoga/commit/4252e3d0e664e3c247c709cd47a0645c68dc527a)]:
  - graphql-yoga@5.6.1

## 5.3.0

### Patch Changes

- Updated dependencies
  [[`9f3f945`](https://github.com/dotansimha/graphql-yoga/commit/9f3f94522a9e8a7a19657efdd445a360ec244d55)]:
  - graphql-yoga@5.6.0

## 5.2.0

### Patch Changes

- Updated dependencies
  [[`0208024`](https://github.com/dotansimha/graphql-yoga/commit/02080249adb8b120d44a89126571145dc3be8e4e)]:
  - graphql-yoga@5.5.0

## 5.1.0

### Patch Changes

- [#3300](https://github.com/dotansimha/graphql-yoga/pull/3300)
  [`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`graphql-yoga@workspace:^` ↗︎](https://www.npmjs.com/package/graphql-yoga/v/workspace:^) (from
    `^5.3.1`, in `peerDependencies`)

- [#3278](https://github.com/dotansimha/graphql-yoga/pull/3278)
  [`edf3737`](https://github.com/dotansimha/graphql-yoga/commit/edf37376ff3bdbc718114faae3174f1b8574c77a)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Fix labels not filled properly on
  invalid operations

- Updated dependencies
  [[`4cd43b9`](https://github.com/dotansimha/graphql-yoga/commit/4cd43b9ff56ad9358dc897f4bb87a6a94f953047),
  [`fdd902c`](https://github.com/dotansimha/graphql-yoga/commit/fdd902c2a713c6bd951e1b1e6570164b6ff2d546),
  [`d5dfe99`](https://github.com/dotansimha/graphql-yoga/commit/d5dfe99af030a5afac26968ba8dd81dee6df0dc2),
  [`7335a82`](https://github.com/dotansimha/graphql-yoga/commit/7335a82a4b0696c464311a5027a43b16c7f68156),
  [`f9aa1cd`](https://github.com/dotansimha/graphql-yoga/commit/f9aa1cdc968816a9f83f054dbd24799c85f71a2c)]:
  - graphql-yoga@5.4.0

## 5.0.0

### Major Changes

- [#3251](https://github.com/dotansimha/graphql-yoga/pull/3251)
  [`a8ddac54`](https://github.com/dotansimha/graphql-yoga/commit/a8ddac54ebee796563d0002d2d09d2a8129499b4)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Adds a cache for metrics definition
  (Summary, Histogram and Counter).

  Fixes an issue preventing this plugin to be initialized multiple times, leading to metrics
  duplication error (https://github.com/ardatan/graphql-mesh/issues/6545).

  ## Behavior Breaking Change:

  Due to Prometheus client API limitations, a metric is only defined once for a given registry. This
  means that if the configuration of the metrics, it will be silently ignored on plugin
  re-initialization.

  This is to avoid potential loss of metrics data produced between the plugin re-initialization and
  the last pull by the prometheus agent.

  If you need to be sure metrics configuration is up to date after a plugin re-initialization, you
  can either:
  - restart the whole node process instead of just recreating a graphql server at runtime
  - clear the registry using `registry.clear()` before plugin re-initialization:
    ```ts
    function usePrometheusWithReset() {
      registry.clear()
      return usePrometheus({ ... })
    }
    ```
  - use a new registry for each plugin instance:
    ```ts
    function usePrometheusWithRegistry() {
      const registry = new Registry()
      return usePrometheus({
        registry,
        ...
      })
    }
    ```

  Keep in mind that this implies potential data loss in pull mode.

  ## API Breaking Change:

  To ensure metrics from being registered multiple times on the same registry, the signature of
  `createHistogram`, `createSummary` and `createCounter` have been changed to now include the
  registry as a mandatory parameter.

  If you were customizing metrics parameters, you will need to update the metric definitions

  ```diff
  usePrometheus({
    execute: createHistogram({
  +   registry: registry
      histogram: new Histogram({
        name: 'my_custom_name',
        help: 'HELP ME',
        labelNames: ['opText'] as const,
  -     registers: [registry],
      }),
      fillLabelsFn: () => {}
    }),
    requestCount: createCounter({
  +   registry: registry
      histogram: new Histogram({
        name: 'my_custom_name',
        help: 'HELP ME',
        labelNames: ['opText'] as const,
  -     registers: [registry],
      }),
      fillLabelsFn: () => {}
    }),
    requestSummary: createSummary({
  +   registry: registry
      histogram: new Histogram({
        name: 'my_custom_name',
        help: 'HELP ME',
        labelNames: ['opText'] as const,
  -     registers: [registry],
      }),
      fillLabelsFn: () => {}
    }),
  })
  ```

### Patch Changes

- [#3251](https://github.com/dotansimha/graphql-yoga/pull/3251)
  [`a8ddac54`](https://github.com/dotansimha/graphql-yoga/commit/a8ddac54ebee796563d0002d2d09d2a8129499b4)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@^10.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/10.0.0)
    (from `^9.4.0`, in `dependencies`)
- Updated dependencies
  [[`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca),
  [`3324bbab`](https://github.com/dotansimha/graphql-yoga/commit/3324bbabf1f32e8b4ee95ea8700acfb06f87f8ca)]:
  - graphql-yoga@5.3.1

## 4.2.0

### Patch Changes

- Updated dependencies
  [[`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f775b341`](https://github.com/dotansimha/graphql-yoga/commit/f775b341729145cee68747ab966aa9f4a9ea0389),
  [`f89a1aa2`](https://github.com/dotansimha/graphql-yoga/commit/f89a1aa2a0bd6efc145627a674370b1b22e231fa)]:
  - graphql-yoga@5.3.0

## 4.1.0

### Minor Changes

- [`9047d76d`](https://github.com/dotansimha/graphql-yoga/commit/9047d76db2294d3ed16c6a869ff10435fb23a7b0)
  Thanks [@ardatan](https://github.com/ardatan)! - Ability to rename the metrics without creating a
  new histogram

### Patch Changes

- Updated dependencies
  [[`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf),
  [`71db7548`](https://github.com/dotansimha/graphql-yoga/commit/71db754876612bb9a1df496f478eaf1b94f342cf)]:
  - graphql-yoga@5.2.0

## 4.0.0

### Major Changes

- [#3179](https://github.com/dotansimha/graphql-yoga/pull/3179)
  [`7dc37e62`](https://github.com/dotansimha/graphql-yoga/commit/7dc37e62d87ac92fa51d0fc4f82bca8d386c13cd)
  Thanks [@darren-west](https://github.com/darren-west)! - Removed labels that cause high
  cardinality

## 3.1.2

### Patch Changes

- [`41c87b6f`](https://github.com/dotansimha/graphql-yoga/commit/41c87b6f654843dc814447f3d9c190bd65c58459)
  Thanks [@ardatan](https://github.com/ardatan)! - Ability to disable prometheus endpoint

- [`0bf4661b`](https://github.com/dotansimha/graphql-yoga/commit/0bf4661b0efa45ec57318f6d750d7908a722b96f)
  Thanks [@ardatan](https://github.com/ardatan)! - Update Envelop plugin

## 3.1.1

### Patch Changes

- Updated dependencies
  [[`3ef877a7`](https://github.com/dotansimha/graphql-yoga/commit/3ef877a75c5b19e082121ece08981183422618f0)]:
  - graphql-yoga@5.1.1

## 3.1.0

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

- [#3050](https://github.com/dotansimha/graphql-yoga/pull/3050)
  [`17343a1e`](https://github.com/dotansimha/graphql-yoga/commit/17343a1e6b6ed9f4879d49e0d73b32b3eea31ce9)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`prom-client@^15.0.0` ↗︎](https://www.npmjs.com/package/prom-client/v/15.0.0) (from
    `^13 || ^14.0.0`, in `peerDependencies`)

- [#3070](https://github.com/dotansimha/graphql-yoga/pull/3070)
  [`5b615478`](https://github.com/dotansimha/graphql-yoga/commit/5b6154783957874281bdf180575cdf57fadb75bf)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@9.0.0` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/9.0.0)
    (from `8.0.3`, in `dependencies`)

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

## 2.0.6

### Patch Changes

- [#2985](https://github.com/dotansimha/graphql-yoga/pull/2985)
  [`75ee8523`](https://github.com/dotansimha/graphql-yoga/commit/75ee8523b5507ab44947abfd6e8fe612baee1ada)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@8.0.1` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/8.0.1)
    (from `8.0.0`, in `dependencies`)

- [#3026](https://github.com/dotansimha/graphql-yoga/pull/3026)
  [`365d0284`](https://github.com/dotansimha/graphql-yoga/commit/365d0284ceb3aaab74342793fea19dcf0b9609f7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@8.0.3` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/8.0.3)
    (from `8.0.1`, in `dependencies`)
- Updated dependencies
  [[`bf602edf`](https://github.com/dotansimha/graphql-yoga/commit/bf602edf790590de1db26b5f3fc39f895104055c)]:
  - graphql-yoga@4.0.5

## 2.0.5

### Patch Changes

- [#2980](https://github.com/dotansimha/graphql-yoga/pull/2980)
  [`6fd67f7e`](https://github.com/dotansimha/graphql-yoga/commit/6fd67f7e45b359c0f27b503146c934cde179b981)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@8.0.1` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/8.0.1)
    (from `8.0.0`, in `dependencies`)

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

- [#2472](https://github.com/dotansimha/graphql-yoga/pull/2472)
  [`ae18a7cb`](https://github.com/dotansimha/graphql-yoga/commit/ae18a7cb5306764c3812c6a9ddbd4f60a009ca3a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@7.0.6` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/7.0.6)
    (from `7.0.5`, in `dependencies`)
- Updated dependencies
  [[`9fdd94b5`](https://github.com/dotansimha/graphql-yoga/commit/9fdd94b5697b55693a2a7bd48a2da4c3ba8ac3f8),
  [`47b1c4a4`](https://github.com/dotansimha/graphql-yoga/commit/47b1c4a4fa72043b02307822395c016bd523f949),
  [`02ac055c`](https://github.com/dotansimha/graphql-yoga/commit/02ac055cad3f7cb0fb08bb003a8a1971e4f48a23),
  [`02ac055c`](https://github.com/dotansimha/graphql-yoga/commit/02ac055cad3f7cb0fb08bb003a8a1971e4f48a23)]:
  - graphql-yoga@3.7.1

## 1.7.0

### Patch Changes

- [#2452](https://github.com/dotansimha/graphql-yoga/pull/2452)
  [`64f769ec`](https://github.com/dotansimha/graphql-yoga/commit/64f769ec41f41a0c625bc7d4c749435f573e690c)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@7.0.5` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/7.0.5)
    (from `7.0.4`, in `dependencies`)

- [#2460](https://github.com/dotansimha/graphql-yoga/pull/2460)
  [`aff16d01`](https://github.com/dotansimha/graphql-yoga/commit/aff16d016f24b6bd07ac0cefd472cf422ee2f543)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/prometheus@7.0.5` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/7.0.5)
    (from `7.0.4`, in `dependencies`)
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

- [#2411](https://github.com/dotansimha/graphql-yoga/pull/2411)
  [`a747d249`](https://github.com/dotansimha/graphql-yoga/commit/a747d24976de5ed6bd05013ba451bffea05f4e8c)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`graphql@^15.2.0 || ^16.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/15.2.0) (to
    `peerDependencies`)

- [#2411](https://github.com/dotansimha/graphql-yoga/pull/2411)
  [`a747d249`](https://github.com/dotansimha/graphql-yoga/commit/a747d24976de5ed6bd05013ba451bffea05f4e8c)
  Thanks [@ardatan](https://github.com/ardatan)! - Allow customizations in prometheus plugin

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
    [`@envelop/prometheus@7.0.4` ↗︎](https://www.npmjs.com/package/@envelop/prometheus/v/7.0.4)
    (from `7.0.3`, in `dependencies`)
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

- [#1910](https://github.com/dotansimha/graphql-yoga/pull/1910)
  [`dc1dd6bc`](https://github.com/dotansimha/graphql-yoga/commit/dc1dd6bc194ea024478e62f0c77da8199f2f1dea)
  Thanks [@ardatan](https://github.com/ardatan)! - New Prometheus Plugin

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

## 1.0.0-next.6

### Patch Changes

- Updated dependencies
  [[`73e56068`](https://github.com/dotansimha/graphql-yoga/commit/73e56068fd1c1c06a0cf08150d5b79ce7c49992a)]:
  - graphql-yoga@3.0.0-next.12

## 1.0.0-next.5

### Patch Changes

- Updated dependencies
  [[`720898db`](https://github.com/dotansimha/graphql-yoga/commit/720898dbf923a7aa52ff63e50e25527be1e8921b),
  [`9f991a27`](https://github.com/dotansimha/graphql-yoga/commit/9f991a2767d374f1d6ab37445e65f748d5a1fe6d),
  [`ef191eee`](https://github.com/dotansimha/graphql-yoga/commit/ef191eeeba63d96a4a141126c6fc5f4cf992e2d2)]:
  - graphql-yoga@3.0.0-next.11

## 1.0.0-next.4

### Patch Changes

- Updated dependencies
  [[`8773a27f`](https://github.com/dotansimha/graphql-yoga/commit/8773a27ffb7f50a4b1f8c044d2a0c428d14e4fee),
  [`cedde92f`](https://github.com/dotansimha/graphql-yoga/commit/cedde92fead65bcc4c08bb31d4c2400f92fd83d2),
  [`bf69a561`](https://github.com/dotansimha/graphql-yoga/commit/bf69a561b3c18b8b2736c2a72da0a59244f6f62b)]:
  - graphql-yoga@3.0.0-next.10

## 1.0.0-next.3

### Patch Changes

- Updated dependencies
  [[`b19a9104`](https://github.com/dotansimha/graphql-yoga/commit/b19a910447d27e2203bb5e22aaba6ab72d54b560),
  [`87a6c333`](https://github.com/dotansimha/graphql-yoga/commit/87a6c3331a81503c07f211296e75ca0c5e060f0a)]:
  - graphql-yoga@3.0.0-next.9

## 1.0.0-next.2

### Patch Changes

- Updated dependencies
  [[`6e250209`](https://github.com/dotansimha/graphql-yoga/commit/6e25020916670fb50fecb5ff7c25f7216db3d78a)]:
  - graphql-yoga@3.0.0-next.8

## 1.0.0-next.1

### Patch Changes

- Updated dependencies
  [[`cebca219`](https://github.com/dotansimha/graphql-yoga/commit/cebca219c4913f45509c3a40f0f5aa6697f5914d),
  [`5f5b1160`](https://github.com/dotansimha/graphql-yoga/commit/5f5b116084cff45ed49f0c74cc449ff20fd775ac)]:
  - graphql-yoga@3.0.0-next.7

## 1.0.0-next.0

### Major Changes

- [#1910](https://github.com/dotansimha/graphql-yoga/pull/1910)
  [`dc1dd6bc`](https://github.com/dotansimha/graphql-yoga/commit/dc1dd6bc194ea024478e62f0c77da8199f2f1dea)
  Thanks [@ardatan](https://github.com/ardatan)! - New Prometheus Plugin

### Patch Changes

- Updated dependencies
  [[`dc45a7b5`](https://github.com/dotansimha/graphql-yoga/commit/dc45a7b57d4248501429c1bf66c0cd6ca36926fd)]:
  - graphql-yoga@3.0.0-next.6
