---
'graphql-yoga': patch
---

Close the source of a subscription (or other async iterable result) when its SSE or multipart response is cancelled before the stream started. Previously the source was only acquired when the stream started, so an early cancel found nothing to close and left the subscription open.
