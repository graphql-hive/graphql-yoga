import { setTimeout as setTimeout$ } from 'node:timers/promises';
import { useDeferStream } from '@graphql-yoga/plugin-defer-stream';
import { createDeferredPromise, fakePromise } from '@whatwg-node/server';
import type { FetchAPI } from '../src/index';
import { createSchema, createYoga, Logger, MemoryLogWriter } from '../src/index';
import { useExecutionCancellation } from '../src/plugins/use-execution-cancellation';

const variants: Array<[name: string, fetchAPI: undefined | FetchAPI]> = [
  ['Ponyfill', undefined],
  [
    'Native',
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore - URLPattern is not available in types
    globalThis,
  ],
];

function waitAFewMillisecondsToMakeSureGraphQLExecutionIsNotResumingInBackground() {
  return setTimeout$(5);
}

describe.each(variants)('request cancellation (%s)', (_, fetchAPI) => {
  it('request cancellation stops invocation of subsequent resolvers (GraphQL over HTTP)', async () => {
    const rootResolverGotInvokedD = createDeferredPromise();
    const requestGotCancelledD = createDeferredPromise();
    let aResolverGotInvoked = false;
    const schema = createSchema({
      typeDefs: /* GraphQL */ `
        type Query {
          root: A!
        }
        type A {
          a: String!
        }
      `,
      resolvers: {
        Query: {
          async root() {
            rootResolverGotInvokedD.resolve();
            await requestGotCancelledD.promise;
            return { a: 'a' };
          },
        },
        A: {
          a() {
            aResolverGotInvoked = true;
            return 'a';
          },
        },
      },
    });
    const writer = new MemoryLogWriter();
    const logger = new Logger({ level: 'debug', writers: [writer] });
    const yoga = createYoga({
      schema,
      fetchAPI,
      logging: logger,
      plugins: [useExecutionCancellation()],
    });
    const abortController = new AbortController();
    const promise = fakePromise(
      yoga.fetch('http://yoga/graphql', {
        method: 'POST',
        body: JSON.stringify({ query: '{ root { a } }' }),
        headers: {
          'Content-Type': 'application/json',
        },
        signal: abortController.signal,
      }),
    );
    await rootResolverGotInvokedD.promise;
    abortController.abort();
    requestGotCancelledD.resolve();
    await expect(promise).rejects.toThrow('This operation was aborted');
    await waitAFewMillisecondsToMakeSureGraphQLExecutionIsNotResumingInBackground();
    expect(aResolverGotInvoked).toBe(false);
    expect(writer.logs.filter(log => log.level === 'debug').map(log => log.msg)).toEqual([
      'Parsing request to extract GraphQL parameters',
      'Processing GraphQL Parameters',
      'Parsed GraphQL document',
      'Request aborted',
      'Running onResultProcess hook',
      'Result processor selected',
      'Sending response',
    ]);
  });

  it('request cancellation stops invocation of subsequent resolvers (GraphQL over SSE with Subscription)', async () => {
    const rootResolverGotInvokedD = createDeferredPromise();
    const requestGotCancelledD = createDeferredPromise();
    let aResolverGotInvoked = false;
    const schema = createSchema({
      typeDefs: /* GraphQL */ `
        type Query {
          root: A!
        }
        type Subscription {
          root: A!
        }
        type A {
          a: String!
        }
      `,
      resolvers: {
        Subscription: {
          root: {
            async *subscribe() {
              yield 1;
            },
            async resolve() {
              rootResolverGotInvokedD.resolve();
              await requestGotCancelledD.promise;
              return { a: 'a' };
            },
          },
        },
        A: {
          a() {
            aResolverGotInvoked = true;
            return 'a';
          },
        },
      },
    });
    const writer = new MemoryLogWriter();
    const logger = new Logger({ level: 'debug', writers: [writer] });
    const yoga = createYoga({
      schema,
      fetchAPI,
      logging: logger,
      plugins: [useExecutionCancellation()],
    });
    const abortController = new AbortController();
    const response = await yoga.fetch('http://yoga/graphql', {
      method: 'POST',
      body: JSON.stringify({ query: 'subscription { root { a } }' }),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      signal: abortController.signal,
    });
    expect(response.status).toBe(200);
    const iterator = response.body![Symbol.asyncIterator]() as AsyncIterator<Uint8Array>;
    // first we will always get a ping/keep alive for flushed headers
    const next = await iterator.next();
    expect(Buffer.from(next.value!).toString('utf-8')).toMatchInlineSnapshot(`
":

"
`);

    await rootResolverGotInvokedD.promise;
    const next$ = iterator.next().then(({ done, value }) => {
      // in case it resolves, parse the buffer to string for easier debugging.
      return { done, value: Buffer.from(value).toString('utf-8') };
    });

    abortController.abort();
    requestGotCancelledD.resolve();

    await expect(next$).rejects.toThrow('This operation was aborted');
    await waitAFewMillisecondsToMakeSureGraphQLExecutionIsNotResumingInBackground();
    expect(aResolverGotInvoked).toBe(false);

    expect(writer.logs.filter(log => log.level === 'debug').map(log => log.msg)).toEqual([
      'Parsing request to extract GraphQL parameters',
      'Processing GraphQL Parameters',
      'Parsed GraphQL document',
      'Processing GraphQL Parameters done.',
      'Running onResultProcess hook',
      'Result processor selected',
      'Sending response',
      'Request aborted',
    ]);
  });

  it('request cancellation stops invocation of subsequent resolvers (GraphQL over Multipart with defer/stream)', async () => {
    const aResolverGotInvokedD = createDeferredPromise();
    const requestGotCancelledD = createDeferredPromise();
    let bResolverGotInvoked = false;
    const schema = createSchema({
      typeDefs: /* GraphQL */ `
        type Query {
          root: A!
        }
        type A {
          a: B!
        }
        type B {
          b: String
        }
      `,
      resolvers: {
        Query: {
          async root() {
            return { a: 'a' };
          },
        },
        A: {
          async a() {
            aResolverGotInvokedD.resolve();
            await requestGotCancelledD.promise;
            return { b: 'b' };
          },
        },
        B: {
          b: obj => {
            bResolverGotInvoked = true;
            return obj.b;
          },
        },
      },
    });
    const writer = new MemoryLogWriter();
    const logger = new Logger({ level: 'debug', writers: [writer] });
    const yoga = createYoga({
      schema,
      plugins: [useDeferStream(), useExecutionCancellation()],
      fetchAPI,
      logging: logger,
    });

    const abortController = new AbortController();
    const response = await yoga.fetch('http://yoga/graphql', {
      method: 'POST',
      body: JSON.stringify({
        query: /* GraphQL */ `
          query {
            root {
              ... @defer {
                a {
                  b
                }
              }
            }
          }
        `,
      }),
      headers: {
        'content-type': 'application/json',
        accept: 'multipart/mixed',
      },
      signal: abortController.signal,
    });
    expect(response.status).toEqual(200);
    const iterator = response.body![Symbol.asyncIterator]() as AsyncIterator<Uint8Array>;
    let payload = '';

    // Shitty wait condition, but it works lol
    while (payload.split('\r\n').length < 6 || !payload.endsWith('---')) {
      const next = await iterator.next();
      payload += Buffer.from(next.value).toString('utf-8');
    }

    const next$ = iterator.next().then(({ done, value }) => {
      // in case it resolves, parse the buffer to string for easier debugging.
      return { done, value: Buffer.from(value).toString('utf-8') };
    });

    await aResolverGotInvokedD.promise;
    abortController.abort();
    requestGotCancelledD.resolve();
    await expect(next$).rejects.toThrow('This operation was aborted');
    await waitAFewMillisecondsToMakeSureGraphQLExecutionIsNotResumingInBackground();
    expect(bResolverGotInvoked).toBe(false);
    expect(writer.logs.filter(log => log.level === 'debug').map(log => log.msg)).toEqual([
      'Parsing request to extract GraphQL parameters',
      'Processing GraphQL Parameters',
      'Parsed GraphQL document',
      'Processing GraphQL Parameters done.',
      'Running onResultProcess hook',
      'Result processor selected',
      'Sending response',
      'Request aborted',
    ]);
  });

  it('closes the subscription source when the response is cancelled before it was read', async () => {
    let sourceClosed = false;
    const schema = createSchema({
      typeDefs: /* GraphQL */ `
        type Query {
          hello: String
        }
        type Subscription {
          counter: Int
        }
      `,
      resolvers: {
        Subscription: {
          counter: {
            subscribe() {
              const source: AsyncIterableIterator<number> = {
                [Symbol.asyncIterator]: () => source,
                // never yields, like a source that is waiting for an event
                next: () => new Promise(() => {}),
                return() {
                  sourceClosed = true;
                  return Promise.resolve({ done: true, value: undefined });
                },
              };
              return source;
            },
            resolve: (value: number) => value,
          },
        },
      },
    });
    const yoga = createYoga({ schema, fetchAPI, logging: false });
    const response = await yoga.fetch('http://yoga/graphql', {
      method: 'POST',
      body: JSON.stringify({ query: 'subscription { counter }' }),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
    });
    expect(response.status).toBe(200);
    // the client is gone before anything was read from the body
    await response.body!.cancel();
    expect(sourceClosed).toBe(true);
  });
});
