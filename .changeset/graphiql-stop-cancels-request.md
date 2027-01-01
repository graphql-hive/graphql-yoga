---
'@graphql-yoga/graphiql': patch
---

Pressing the stop button in GraphiQL now aborts the in-flight request. Before, stopping a query or mutation left the HTTP request running, so `request.signal` never aborted on the server, and the result still appeared in the response pane when it arrived. A custom `fetcher` passed to GraphiQL is used as before. (closes #3216)
