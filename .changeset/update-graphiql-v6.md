---
'@graphql-yoga/graphiql': patch
---

Update `graphiql` to `6.1.2` and `@graphiql/toolkit` to `1.2.0`.

`YogaGraphiQL`'s top-bar branding (the Yoga logo and title) now renders through GraphiQL's new
`brand` prop instead of the removed `GraphiQL.Logo` component. The public `logo` and `title` props
behave the same as before.
