---
'@envelop/generic-auth': patch
---

Support `@authenticated`, `@requiresScopes` and `@policy` on scalar and enum type definitions. Fields returning such types (including through list and non-null wrappers) require the directive's conditions in addition to the ones declared on the field and its parent type.
