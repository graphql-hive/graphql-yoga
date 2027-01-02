---
'@graphql-yoga/graphiql': patch
---

Update `graphiql` to `6.1.2` and `@graphiql/toolkit` to `1.2.0`.

`YogaGraphiQL`'s top-bar branding (the Yoga logo and title) now renders through GraphiQL's new
`brand` prop instead of the removed `GraphiQL.Logo` component. The public `logo` and `title` props
behave the same as before.

`@graphiql/plugin-explorer` (wrapping the unmaintained OneGraph `graphiql-explorer`) is removed
in GraphiQL 6 and replaced with `@graphiql/plugin-query-builder`, the first-party visual query
builder GraphiQL now ships by default. `YogaGraphiQL` follows that migration: the "GraphiQL
Explorer" sidebar panel is now the "Query Builder" panel, with added support for fragments,
variables, and union/interface type conditions.
