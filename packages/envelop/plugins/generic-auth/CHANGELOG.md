# @envelop/generic-auth

## 12.0.3

### Patch Changes

- [#4697](https://github.com/graphql-hive/graphql-yoga/pull/4697)
  [`acb8ad3`](https://github.com/graphql-hive/graphql-yoga/commit/acb8ad3709924a166827c5029f38fd483dd0a394)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Support `@authenticated`, `@requiresScopes`
  and `@policy` on scalar and enum type definitions. Fields returning such types (including through
  list and non-null wrappers) require the directive's conditions in addition to the ones declared on
  the field and its parent type.

- Updated dependencies
  [[`d450b6e`](https://github.com/graphql-hive/graphql-yoga/commit/d450b6ea2acb7594dc4135c359a8989bd85ba2ba)]:
  - @envelop/core@6.0.2
  - @envelop/extended-validation@8.0.3

## 12.0.2

### Patch Changes

- [`170e128`](https://github.com/graphql-hive/graphql-yoga/commit/170e12866b4dbf6c7f72b23bb3aa5fd547379643)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Enforce authorization directives consistently
  across interfaces and their implementing types

  `@authenticated`, `@requiresScopes` and `@policy` directives are now enforced on every selection
  of a field, regardless of whether it is selected on an interface or on an implementing object
  type:
  - Directives declared on an interface (including transitively implemented interfaces) also apply
    to the implementing object types.
  - Fields selected on an interface are authorized against the actual type of each resolved object.
    Objects whose type allows the field resolve normally, while objects whose type requires
    authorization are denied when they are resolved. With `rejectUnauthenticated` (the default),
    such a denial rejects the result (or the individual subscription event) with `data: null`; since
    the actual type is only known during execution, resolvers that already ran (including mutation
    side effects) are not undone. With `rejectUnauthenticated: false`, the denied field resolves to
    `null` with an error, following regular GraphQL null propagation.
  - To check the actual type, resolvers of object type fields that implement interface fields are
    wrapped when the schema is set. The checks are tracked per execution, so executions sharing a
    context or a parsed document never use each other's checks. Fields without their own resolver
    get one too, so executions that bypass envelop and rely on a custom `fieldResolver` use the
    default field resolver for them.
  - When multiple sources declare the auth directive with different arguments, a custom
    `validateUser` function is invoked for each distinct declaration and access is denied if any of
    them fails.
  - An explicitly declared empty `scopes` or `policies` list is treated as unsatisfiable instead of
    as "no requirement".

- Updated dependencies
  [[`170e128`](https://github.com/graphql-hive/graphql-yoga/commit/170e12866b4dbf6c7f72b23bb3aa5fd547379643),
  [`170e128`](https://github.com/graphql-hive/graphql-yoga/commit/170e12866b4dbf6c7f72b23bb3aa5fd547379643)]:
  - @envelop/extended-validation@8.0.2

## 12.0.1

### Patch Changes

- [#4658](https://github.com/graphql-hive/graphql-yoga/pull/4658)
  [`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/promise-helpers@^2.0.2` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/2.0.2)
    (from `^2.0.0`, in `dependencies`)
- Updated dependencies
  [[`38e9f1b`](https://github.com/graphql-hive/graphql-yoga/commit/38e9f1bf5500a4100104d00832b2208e234ba1d8)]:
  - @envelop/core@6.0.1
  - @envelop/extended-validation@8.0.1

## 12.0.0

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

### Minor Changes

- [#4625](https://github.com/graphql-hive/graphql-yoga/pull/4625)
  [`51701f4`](https://github.com/graphql-hive/graphql-yoga/commit/51701f4d7d7ef717fb66268cb60f2e8efd429bf7)
  Thanks [@User](https://github.com/User)! - Fix partial authorization responses incorrectly forcing
  HTTP 401 when using `mode: 'protect-granular'` with `rejectUnauthenticated: false`

  Default authorization errors no longer include `extensions.http` in this mode. Unauthorized fields
  are still returned as `null` with an `UNAUTHORIZED_FIELD_OR_TYPE` error, while permitted fields
  continue to execute. The HTTP server determines the response status normally, allowing partial
  GraphQL responses to return HTTP 200 instead of 401.

  For example, configure the plugin to resolve an already verified JWT payload and allow partial
  responses:

  ```ts
  useGenericAuth({
    mode: 'protect-granular',
    resolveUserFn: context => context.jwt?.payload,
    rejectUnauthenticated: false
  })
  ```

  Given this schema:

  ```graphql
  directive @requiresScopes(scopes: [[String!]!]!) on OBJECT | FIELD_DEFINITION

  type Query {
   @requiresScopes(scopes: [["read:profile"]])
  }

  type User {
    name: String
    email: String @requiresScopes(scopes: [["read:email"]])
  }
  ```

  A user whose JWT payload contains `scope: 'read:profile'`, but not `read:email`, can request:

  ```graphql
  {
    user {
      name
      email
    }
  }
  ```

  The response contains the permitted data and the field-level authorization error, without an HTTP
  status override:

  ```json
  {
    "data": {
      "user": {
        "name": "Jane",
        "email": null
      }
    },
    "errors": [
      {
        "message": "Unauthorized field or type",
        "locations": [{ "line": 4, "column": 5 }],
        "path": ["user", "email"],
        "extensions": {
          "code": "UNAUTHORIZED_FIELD_OR_TYPE"
        }
      }
    ]
  }
  ```

  Whole-operation rejection remains unchanged: setting `rejectUnauthenticated: true`, or omitting
  it, still rejects unauthorized operations with HTTP 401. Explicit HTTP statuses returned by a
  custom `validateUser` function are also preserved, even when `rejectUnauthenticated: false`.

### Patch Changes

- Updated dependencies
  [[`862447a`](https://github.com/graphql-hive/graphql-yoga/commit/862447ad622be3cf945fe943b506add460eaf674),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b),
  [`be89d05`](https://github.com/graphql-hive/graphql-yoga/commit/be89d0595fbdc2f8db838befd5d08287fcaad13f),
  [`79b0e8b`](https://github.com/graphql-hive/graphql-yoga/commit/79b0e8b0fc344b5e205e5d99aed33fdf0a98bd6b)]:
  - @envelop/core@6.0.0
  - @envelop/extended-validation@8.0.0

## 11.2.3

### Patch Changes

- [#4607](https://github.com/graphql-hive/graphql-yoga/pull/4607)
  [`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/executor@^2.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor/v/2.0.3)
    (from `^1.5.7`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^12.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.3)
    (from `^11.2.2`, in `dependencies`)
- Updated dependencies
  [[`d8b8860`](https://github.com/graphql-hive/graphql-yoga/commit/d8b8860c4c0deea72bb8aec7948caef695fa7d2a)]:
  - @envelop/extended-validation@7.2.3

## 11.2.2

### Patch Changes

- [#4604](https://github.com/graphql-hive/graphql-yoga/pull/4604)
  [`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^11.2.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.2.2)
    (from `^11.2.0`, in `dependencies`)
- Updated dependencies
  [[`c6febdc`](https://github.com/graphql-hive/graphql-yoga/commit/c6febdc34e7f0d791c91f2e745ff0d388bf25b0c)]:
  - @envelop/extended-validation@7.2.2

## 11.2.1

### Patch Changes

- [#4577](https://github.com/graphql-hive/graphql-yoga/pull/4577)
  [`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Add homepage and bugs.url to package.json
  files

- Updated dependencies
  [[`7bff35c`](https://github.com/graphql-hive/graphql-yoga/commit/7bff35cf0274d59ad5eaeeee3bfd0390fe593871)]:
  - @envelop/extended-validation@7.2.1
  - @envelop/core@5.6.1

## 11.2.0

### Minor Changes

- [#4545](https://github.com/graphql-hive/graphql-yoga/pull/4545)
  [`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Update to support graphql-js 17

  Bump package versions, fix expected typing, and update compatability with subscribe.

### Patch Changes

- Updated dependencies
  [[`94ebe5b`](https://github.com/graphql-hive/graphql-yoga/commit/94ebe5b875d05c65506c5f0f9dcf89a84a9b6d76)]:
  - @envelop/extended-validation@7.2.0
  - @envelop/core@5.6.0

## 11.1.1

### Patch Changes

- Updated dependencies
  [[`0bfde27`](https://github.com/graphql-hive/envelop/commit/0bfde27f55ca7ad082c80425211afbd85a1f3e51)]:
  - @envelop/core@5.5.1
  - @envelop/extended-validation@7.1.1

## 11.1.0

### Patch Changes

- [#2827](https://github.com/graphql-hive/envelop/pull/2827)
  [`dc2327d`](https://github.com/graphql-hive/envelop/commit/dc2327df6b1d46d53d000eadcfac3850c5a41daf)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^11.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.0.0)
    (from `^10.5.1`, in `dependencies`)
- Updated dependencies
  [[`dc2327d`](https://github.com/graphql-hive/envelop/commit/dc2327df6b1d46d53d000eadcfac3850c5a41daf),
  [`d3d83bc`](https://github.com/graphql-hive/envelop/commit/d3d83bca20ba03e6c145fbd6449d5b56602627af)]:
  - @envelop/extended-validation@7.1.0
  - @envelop/core@5.5.0

## 11.0.0

### Patch Changes

- Updated dependencies
  [[`0434fbd`](https://github.com/graphql-hive/envelop/commit/0434fbdf9e6a33a64f5cb5fe34662ea4815647eb)]:
  - @envelop/core@5.4.0
  - @envelop/extended-validation@7.0.0

## 10.0.1

### Patch Changes

- [#2742](https://github.com/graphql-hive/envelop/pull/2742)
  [`62a8915`](https://github.com/graphql-hive/envelop/commit/62a891547ee2e24185e2c9c0362a5168784be300)
  Thanks [@enisdenjo](https://github.com/enisdenjo)! - Remove empty and unused nodes from redacted
  query after validation

- Updated dependencies
  [[`62a8915`](https://github.com/graphql-hive/envelop/commit/62a891547ee2e24185e2c9c0362a5168784be300)]:
  - @envelop/extended-validation@6.1.0

## 10.0.0

### Patch Changes

- Updated dependencies
  [[`3ebaa3b`](https://github.com/graphql-hive/envelop/commit/3ebaa3b75b34f9a61aa517166f538796b383bfad)]:
  - @envelop/core@5.3.0
  - @envelop/extended-validation@6.0.0

## 9.1.3

### Patch Changes

- Updated dependencies
  [[`914f9ed`](https://github.com/n1ru4l/envelop/commit/914f9ed3b753f771d938b4beb8fd31753b48771e),
  [`914f9ed`](https://github.com/n1ru4l/envelop/commit/914f9ed3b753f771d938b4beb8fd31753b48771e)]:
  - @envelop/core@5.2.3
  - @envelop/extended-validation@5.1.3

## 9.1.2

### Patch Changes

- Updated dependencies
  [[`26137e7`](https://github.com/n1ru4l/envelop/commit/26137e7c3d0ff349af90724867c715f3b3809a7d),
  [`26137e7`](https://github.com/n1ru4l/envelop/commit/26137e7c3d0ff349af90724867c715f3b3809a7d)]:
  - @envelop/core@5.2.2
  - @envelop/extended-validation@5.1.2

## 9.1.1

### Patch Changes

- [#2473](https://github.com/n1ru4l/envelop/pull/2473)
  [`90dd1a6`](https://github.com/n1ru4l/envelop/commit/90dd1a665e027ec309df4411f04a310806ee8f15)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Added dependency
    [`@whatwg-node/promise-helpers@^1.2.1` ↗︎](https://www.npmjs.com/package/@whatwg-node/promise-helpers/v/1.2.1)
    (to `dependencies`)

- [#2473](https://github.com/n1ru4l/envelop/pull/2473)
  [`90dd1a6`](https://github.com/n1ru4l/envelop/commit/90dd1a665e027ec309df4411f04a310806ee8f15)
  Thanks [@renovate](https://github.com/apps/renovate)! - Use Promise helpers

- Updated dependencies
  [[`90dd1a6`](https://github.com/n1ru4l/envelop/commit/90dd1a665e027ec309df4411f04a310806ee8f15),
  [`90dd1a6`](https://github.com/n1ru4l/envelop/commit/90dd1a665e027ec309df4411f04a310806ee8f15)]:
  - @envelop/core@5.2.1
  - @envelop/extended-validation@5.1.1

## 9.1.0

### Patch Changes

- Updated dependencies
  [[`a107c89`](https://github.com/n1ru4l/envelop/commit/a107c896d7a7b1af7417ed0708be336db2ecbb54),
  [`a107c89`](https://github.com/n1ru4l/envelop/commit/a107c896d7a7b1af7417ed0708be336db2ecbb54)]:
  - @envelop/core@5.2.0
  - @envelop/extended-validation@5.1.0

## 9.0.1

### Patch Changes

- Updated dependencies
  [[`5b6a166`](https://github.com/n1ru4l/envelop/commit/5b6a166f5e2c12e6aa4679eb4e3209de43b0efc1)]:
  - @envelop/core@5.1.1
  - @envelop/extended-validation@5.0.1

## 9.0.0

### Patch Changes

- Updated dependencies
  [[`9bd1b20`](https://github.com/n1ru4l/envelop/commit/9bd1b207861540f9bee085026b9fab725a88e84e)]:
  - @envelop/core@5.1.0
  - @envelop/extended-validation@5.0.0

## 8.0.1

### Patch Changes

- [#2347](https://github.com/n1ru4l/envelop/pull/2347)
  [`8b7e657`](https://github.com/n1ru4l/envelop/commit/8b7e657997cff286db145502d6d86cf7bc956cd0)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Added dependency
    [`@graphql-tools/executor@^1.3.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/executor/v/1.3.6)
    (to `dependencies`)

- [#2347](https://github.com/n1ru4l/envelop/pull/2347)
  [`8b7e657`](https://github.com/n1ru4l/envelop/commit/8b7e657997cff286db145502d6d86cf7bc956cd0)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle operations with \`@include\` and \`@skip\`
  correctly when they have default values in the operation definition

  ```ts
  {
      query: /* GraphQL */ `
        query MyQuery($include: Boolean = true) {
          field @include(if: $include)
        }
      `,
      variables: {}
  }
  ```

  should be considered same as

  ```ts
  {
      query: /* GraphQL */ `
        query MyQuery($include: Boolean!) {
          field @include(if: $include)
        }
      `,
      variables: {
          include: true
      }
  }
  ```

## 8.0.0

### Major Changes

- [#2281](https://github.com/n1ru4l/envelop/pull/2281)
  [`70d4d7a`](https://github.com/n1ru4l/envelop/commit/70d4d7a1fc359315e50704e52f96d98ba1506575)
  Thanks [@UserType;](https://github.com/UserType;)! - Refactor Generic Auth plugin;
  - [BREAKING] - Now `@auth` directive is renamed to `@authenticated`. If you want to keep the old
    name you can configure the plugin to use the old name.

  ```ts
  useGenericAuth({
    // ...
    authDirectiveName: 'auth'
  })
  ```

  - [BREAKING] - Now `directiveOrExtensionFieldName` is renamed to `authDirectiveName`.

  ```diff
  useGenericAuth({
    // ...
  - directiveOrExtensionFieldName: 'auth',
  + authDirectiveName: 'auth',
  });
  ```

  - Now auth directives support `OBJECT` and `INTERFACE` locations, so you can use the auth
    directive on types as well.

  ```graphql
  directive @authenticated on OBJECT | INTERFACE

  type User @authenticated {
    id: ID!
    name: String!
  }
  ```

  - `validateUser` function does not receive `fieldAuthDirectiveNode` and `fieldAuthExtension`
    anymore. Instead, it takes `fieldAuthArgs` which is an object that contains the arguments of the
    auth directive or extension. So you don't need to parse the arguments manually anymore.

  ```ts
  const validateUser: ValidateUserFn = params => {
    if (!params.fieldAuthArgs.roles.includes('admin')) {
      return createUnauthorizedError(params)
    }
  }
  ```

  - `validateUser`'s `objectType` parameter is now renamed to `parentType`. And it takes the
    original composite type instead of the `GraphQLObjectType` instance. Now it can be
    `GraphQLInterfaceType` as well.
  - `validateUser`'s current parameters are now;

  ```ts
  export type ValidateUserFnParams<UserType> = {
    /** The user object. */

    /** The field node from the operation that is being validated. */
    fieldNode: FieldNode
    /** The parent type which has the field that is being validated. */
    parentType: GraphQLObjectType | GraphQLInterfaceType
    /** The auth directive arguments for the type */
    typeAuthArgs?: Record<string, any>
    /** The directives for the type */
    typeDirectives?: ReturnType<typeof getDirectiveExtensions>
    /** Scopes that type requires */
    typeScopes?: string[][]
    /** Policies that type requires */
    typePolicies?: string[][]
    /** The object field */
    field: GraphQLField<any, any>
    /** The auth directive arguments for the field */
    fieldAuthArgs?: Record<string, any>
    /** The directives for the field */
    fieldDirectives?: ReturnType<typeof getDirectiveExtensions>
    /** Scopes that field requires */
    fieldScopes?: string[][]
    /** Policies that field requires */
    fieldPolicies?: string[][]
    /** Extracted scopes from the user object */
    userScopes: string[]
    /** Policies for the user */
    userPolicies: string[]
    /** The args passed to the execution function (including operation context and variables) **/
    executionArgs: ExecutionArgs
    /** Resolve path */
    path: ReadonlyArray<string | number>
  }
  ```

  - New directives for role-based auth are added `@requiresScopes` and `@policy` for more granular
    control over the auth logic.

  ```graphql
  directive @requiresScopes(scopes: [String!]!) on OBJECT | INTERFACE | FIELD_DEFINITION

  directive @policy(policy: String!) on OBJECT | INTERFACE | FIELD_DEFINITION
  ```

  Check README for more information.

### Patch Changes

- [#2281](https://github.com/n1ru4l/envelop/pull/2281)
  [`70d4d7a`](https://github.com/n1ru4l/envelop/commit/70d4d7a1fc359315e50704e52f96d98ba1506575)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^10.5.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.5.1)
    (from `^10.0.6`, in `dependencies`)
- Updated dependencies
  [[`70d4d7a`](https://github.com/n1ru4l/envelop/commit/70d4d7a1fc359315e50704e52f96d98ba1506575)]:
  - @envelop/extended-validation@4.1.0

## 7.0.0

### Major Changes

- [#1986](https://github.com/n1ru4l/envelop/pull/1986)
  [`68e7a2a5`](https://github.com/n1ru4l/envelop/commit/68e7a2a59a2f9872652b4bae28f30c3a2fb70487)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - **Breaking Change:** Support of Node 16
  is dropped.

- Updated dependencies
  [[`68e7a2a5`](https://github.com/n1ru4l/envelop/commit/68e7a2a59a2f9872652b4bae28f30c3a2fb70487),
  [`f7ef03c0`](https://github.com/n1ru4l/envelop/commit/f7ef03c07ae1af3abf08de86bc95fe626bbc7913)]:
  - @envelop/core@5.0.0

### Patch Changes

- Updated dependencies
  [[`68e7a2a5`](https://github.com/n1ru4l/envelop/commit/68e7a2a59a2f9872652b4bae28f30c3a2fb70487)]:
  - @envelop/extended-validation@4.0.0

## 6.1.1

### Patch Changes

- [#1927](https://github.com/n1ru4l/envelop/pull/1927)
  [`e3c90116`](https://github.com/n1ru4l/envelop/commit/e3c9011640b73aaede4e5e472a5d45aab947165c)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@envelop/extended-validation@^3.0.2` ↗︎](https://www.npmjs.com/package/@envelop/extended-validation/v/3.0.2)
    (from `^3.0.1`, in `dependencies`)
  - Updated dependency
    [`@envelop/core@^4.0.2` ↗︎](https://www.npmjs.com/package/@envelop/core/v/4.0.2) (from
    `^4.0.1`, in `peerDependencies`)

- Updated dependencies
  [[`dee6b8d2`](https://github.com/n1ru4l/envelop/commit/dee6b8d215f21301660090037b6685e86d217593)]:
  - @envelop/core@4.0.3
- Updated dependencies
  [[`e3c90116`](https://github.com/n1ru4l/envelop/commit/e3c9011640b73aaede4e5e472a5d45aab947165c)]:
  - @envelop/extended-validation@3.0.3

## 6.1.0

### Minor Changes

- [#1950](https://github.com/n1ru4l/envelop/pull/1950)
  [`4e368f61`](https://github.com/n1ru4l/envelop/commit/4e368f611cf06332407ab35641619cfb9b0d65ff)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Handle @skip and @include directive by
  skipping validation of this fields.

### Patch Changes

- [#1950](https://github.com/n1ru4l/envelop/pull/1950)
  [`4e368f61`](https://github.com/n1ru4l/envelop/commit/4e368f611cf06332407ab35641619cfb9b0d65ff)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - dependencies updates:
  - Added dependency
    [`@graphql-tools/utils@^10.0.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.6)
    (to `dependencies`)

- Updated dependencies
  [[`db20864a`](https://github.com/n1ru4l/envelop/commit/db20864aac3fcede3e265ae63b2e8cb4664ba23a)]:
  - @envelop/core@4.0.2
- Updated dependencies []:
  - @envelop/extended-validation@3.0.2

## 6.0.1

### Patch Changes

- Updated dependencies []:
  - @envelop/core@4.0.1
- Updated dependencies []:
  - @envelop/extended-validation@3.0.1

## 6.0.0

### Major Changes

- [#1776](https://github.com/n1ru4l/envelop/pull/1776)
  [`332f1f22`](https://github.com/n1ru4l/envelop/commit/332f1f221f655421a850adb834afe549d50b4fac)
  Thanks [@ardatan](https://github.com/ardatan)! - Drop Node 14 and require Node 16 or higher

- Updated dependencies
  [[`332f1f22`](https://github.com/n1ru4l/envelop/commit/332f1f221f655421a850adb834afe549d50b4fac),
  [`a36925c7`](https://github.com/n1ru4l/envelop/commit/a36925c7df0538f88b51682e4e23f4b16f6fae2b)]:
  - @envelop/core@4.0.0

### Patch Changes

- [#1755](https://github.com/n1ru4l/envelop/pull/1755)
  [`17afb252`](https://github.com/n1ru4l/envelop/commit/17afb2521294ea60213c6aed0d8095ae50112842)
  Thanks [@EmrysMyrddin](https://github.com/EmrysMyrddin)! - Fix documentation to remove references
  to async `validateUser` and throwing to report errors

- Updated dependencies
  [[`332f1f22`](https://github.com/n1ru4l/envelop/commit/332f1f221f655421a850adb834afe549d50b4fac),
  [`332f1f22`](https://github.com/n1ru4l/envelop/commit/332f1f221f655421a850adb834afe549d50b4fac)]:
  - @envelop/extended-validation@3.0.0

## 5.0.6

### Patch Changes

- [#1725](https://github.com/n1ru4l/envelop/pull/1725)
  [`c1eb2c09`](https://github.com/n1ru4l/envelop/commit/c1eb2c09ac535b076a5c13430c3892d98f7ef957)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency [`tslib@^2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.4.0`, in `dependencies`)

- Updated dependencies
  [[`c1eb2c09`](https://github.com/n1ru4l/envelop/commit/c1eb2c09ac535b076a5c13430c3892d98f7ef957)]:
  - @envelop/core@3.0.6
- Updated dependencies
  [[`c1eb2c09`](https://github.com/n1ru4l/envelop/commit/c1eb2c09ac535b076a5c13430c3892d98f7ef957)]:
  - @envelop/extended-validation@2.0.6

## 5.0.5

### Patch Changes

- Updated dependencies
  [[`270249cf`](https://github.com/n1ru4l/envelop/commit/270249cfb7650f8ad64f0167bb45a99475a03b04)]:
  - @envelop/core@3.0.5
- Updated dependencies []:
  - @envelop/extended-validation@2.0.5

## 5.0.4

### Patch Changes

- Updated dependencies []:
  - @envelop/core@3.0.4
- Updated dependencies []:
  - @envelop/extended-validation@2.0.4

## 5.0.3

### Patch Changes

- Updated dependencies
  [[`6b48ef96`](https://github.com/n1ru4l/envelop/commit/6b48ef962020eb7dfd2918626b8a394bff673e4f)]:
  - @envelop/core@3.0.3
- Updated dependencies []:
  - @envelop/extended-validation@2.0.3

## 5.0.2

### Patch Changes

- Updated dependencies
  [[`22f5ccfb`](https://github.com/n1ru4l/envelop/commit/22f5ccfbe69eb052cda6c1908425b63e3d906243)]:
  - @envelop/core@3.0.2
- Updated dependencies []:
  - @envelop/extended-validation@2.0.2

## 5.0.0

### Major Changes

- Updated dependencies
  [[`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f),
  [`dc1e24b5`](https://github.com/n1ru4l/envelop/commit/dc1e24b5340ed7eba300a702b17f9be5cff65a8f)]:
  - @envelop/core@3.0.0

### Patch Changes

- Updated dependencies []:
  - @envelop/extended-validation@2.0.0

## 4.6.0

### Minor Changes

- give access to execute args in `validateUser` function.

  This is useful in conjunction with the `fieldAuthExtension` parameter to achieve custom per field
  validation:

  ```ts
  import { ValidateUserFn } from '@envelop/generic-auth'

  const validateUser: ValidateUserFn<UserType> = async ({ user, executionArgs, fieldAuthExtension }) => {
    if (!user) {
      throw new Error(`Unauthenticated!`)
    }

    // You have access to the object define in the resolver tree, allowing to define any custom logic you want.
    const validate = fieldAuthExtension?.validate
    if (validate) {
      await validate({ user, variables: executionArgs.variableValues, context: executionArgs.contextValue })
    }
  }

  const resolvers = {
    Query: {

        resolve: (_, { userId }) => getUser(userId),
        extensions: {
          auth: {
            validate: ({ user, variables, context }) => {
              // We can now have access to the operation and variables to decide if the user can execute the query
              if (user.id !== variables.userId) {
                throw new Error(`Unauthorized`)
              }
            }
          }
        }
      }
    }
  }
  ```

## 4.5.0

### Minor Changes

- [#1499](https://github.com/n1ru4l/envelop/pull/1499)
  [`1f7af02b`](https://github.com/n1ru4l/envelop/commit/1f7af02b9f1a16058a6d69fcd48425a93be655c6)
  Thanks [@viniciuspalma](https://github.com/viniciuspalma)! - Adding tslib to package dependencies

  Projects that currently are using yarn Berry with PnP or any strict dependency resolver, that
  requires that all dependencies are specified on package.json otherwise it would endue in an error
  if not treated correct

  Since https://www.typescriptlang.org/tsconfig#importHelpers is currently being used, tslib should
  be exported as a dependency to external runners get the proper import.

  Change on each package:

  ```json
  // package.json
  {
    "dependencies": {
      "tslib": "^2.4.0"
    }
  }
  ```

- Updated dependencies
  [[`1f7af02b`](https://github.com/n1ru4l/envelop/commit/1f7af02b9f1a16058a6d69fcd48425a93be655c6),
  [`ae7bc9a3`](https://github.com/n1ru4l/envelop/commit/ae7bc9a36abd595b0a91f7b4e133017d3eb99a4a)]:
  - @envelop/core@2.6.0

### Patch Changes

- Updated dependencies
  [[`1f7af02b`](https://github.com/n1ru4l/envelop/commit/1f7af02b9f1a16058a6d69fcd48425a93be655c6)]:
  - @envelop/extended-validation@1.9.0

## 4.4.0

### Minor Changes

- Updated dependencies
  [[`5a5f5c04`](https://github.com/n1ru4l/envelop/commit/5a5f5c04177b9e1379fd77db5d6383160879d449),
  [`d828f129`](https://github.com/n1ru4l/envelop/commit/d828f1291254a0f9dfdc3654611087859e4c9708)]:
  - @envelop/core@2.5.0

### Patch Changes

- Updated dependencies []:
  - @envelop/extended-validation@1.8.0

## 4.3.2

### Patch Changes

- 071f946: Fix CommonJS TypeScript resolution with `moduleResolution` `node16` or `nodenext`
- Updated dependencies [071f946]
  - @envelop/core@2.4.2
- Updated dependencies [071f946]
  - @envelop/extended-validation@1.7.2

## 4.3.1

### Patch Changes

- Updated dependencies [787d28a2]
  - @envelop/core@2.4.1
  - @envelop/extended-validation@1.7.1

## 4.3.0

### Minor Changes

- 8bb2738: Support TypeScript module resolution.
- Updated dependencies [8bb2738]
  - @envelop/core@2.4.0

### Patch Changes

- Updated dependencies [8bb2738]
  - @envelop/extended-validation@1.7.0

## 4.2.4

### Patch Changes

- ddd0e4f: `useGenericAuth`'s `ContextType` generic used to accept the types that has an index
  signature which makes it impossible to use it with "fixed types". Now it defaults to
  `DefaultContext` without extending it so any kind of type can be used as `ContextType`.

  Also `useGenericAuth` now takes a third generic which is the name of the field name that contains
  the user data in the context. It can be also inferred from `contextFieldName` of the plugin
  options.

## 4.2.3

### Patch Changes

- fbf6155: update package.json repository links to point to the new home
- Updated dependencies [fbf6155]
  - @envelop/core@2.3.3
- Updated dependencies [fbf6155]
  - @envelop/extended-validation@1.6.3

## 4.2.2

### Patch Changes

- Updated dependencies [07d029b]
  - @envelop/core@2.3.2
  - @envelop/extended-validation@1.6.2

## 4.2.1

### Patch Changes

- Updated dependencies [d5c2c9a]
  - @envelop/core@2.3.1
  - @envelop/extended-validation@1.6.1

## 4.2.0

### Minor Changes

- Updated dependencies [af23408]
  - @envelop/core@2.3.0

### Patch Changes

- @envelop/extended-validation@1.6.0

## 4.1.0

### Minor Changes

- Updated dependencies [ada7fb0]
- Updated dependencies [d5115b4]
- Updated dependencies [d5115b4]
  - @envelop/core@2.2.0

### Patch Changes

- @envelop/extended-validation@1.5.0

## 4.0.1

### Patch Changes

- Updated dependencies [01c8dd6]
  - @envelop/extended-validation@1.4.1

## 4.0.0

### Major Changes

- 7f78839: Use the extended validation phase instead of resolver wrapping for applying
  authentication rules.

  `onResolverCalled` results in wrapping all resolvers in the schema and can be a severe performance
  bottle-neck.

  Now the authorization rules are applied statically before running any execution logic, which
  results in the WHOLE operation being rejected as soon as a field in the selection set does not
  have sufficient permissions.

  The mode `protect-auth-directive` has been renamed to `protect-granular`.

  The `authDirectiveName` option got renamed to `directiveOrExtensionFieldName`.

  Authorization rules for the `protect-all` and `protect-granular`, can be applied via field
  extensions:

  ```typescript
  // schema.ts
  import { GraphQLInt, GraphQLObjectType } from 'graphql'

  const GraphQLQueryType = new GraphQLObjectType({
    name: 'Query',
    fields: {
      foo: {
        type: GraphQLInt,
        resolve: () => 1,
        extensions: {
          skipAuth: true
          // or auth: true for mode "protect-granular".
        }
      }
    }
  })
  ```

  The `validateUser` function is no longer attached to the `context` object passed to the resolvers.
  You can add your own `validateUser` function to the context using `useExtendContext`.

  ```typescript
  const getEnveloped = envelop({
    plugins: [
      useSchema(schema),
      useGenericAuth(options),
      useExtendContext(() => ({ validateUser }))
    ]
  })
  ```

### Minor Changes

- Updated dependencies [78b3db2]
- Updated dependencies [f5eb436]
  - @envelop/core@2.1.0

### Patch Changes

- Updated dependencies [78b3db2]
- Updated dependencies [8030244]
  - @envelop/extended-validation@1.4.0

## 3.0.0

### Patch Changes

- Updated dependencies [4106e08]
- Updated dependencies [aac65ef]
- Updated dependencies [4106e08]
  - @envelop/core@2.0.0

## 2.0.0

### Patch Changes

- Updated dependencies [d9cfb7c]
  - @envelop/core@1.7.0

## 1.2.1

### Patch Changes

- b1a0331: Properly list `@envelop/core` as a `peerDependency` in plugins.

  This resolves issues where the bundled envelop plugins published to npm had logic inlined from the
  `@envelop/core` package, causing `instanceof` check of `EnvelopError` to fail.

- Updated dependencies [b1a0331]
  - @envelop/core@1.6.1

## 1.2.0

### Minor Changes

- 090cae4: GraphQL v16 support

## 1.1.0

### Minor Changes

- 04120de: add support for GraphQL.js 16

### Patch Changes

- 9f63dac: Add `skipAuth` directive to `protect-all` auth option

## 1.0.1

### Patch Changes

- 546db6c: Fix issue with inaccessible directiveNode

## 1.0.1

### Patch Changes

- Fix issue with inaccessible directiveNode

## 1.0.0

### Major Changes

- 40bc444: v1 major release for envelop packages

## 0.2.0

### Minor Changes

- 83b2b92: Extend plugin errors from GraphQLError.

## 0.1.1

### Patch Changes

- 28ad742: Improve TypeScript types

## 0.1.0

### Minor Changes

- eb6f53b: ESM Support for all plugins and envelop core

## 0.0.2

### Patch Changes

- 5fc65a4: Improved type-safety for internal context

## 0.0.1

### Patch Changes

- 55a13bd: NEW PLUGIN!
