import type { ExecutionArgs } from 'graphql';
// eslint-disable-next-line no-restricted-imports
import { execute, parse, subscribe } from 'graphql';
import { LRUCache } from 'lru-cache';
import { documentStringMap } from '@envelop/core';
import { useParserCache } from '@envelop/parser-cache';
import {
  assertSingleExecutionValue,
  assertStreamExecutionValue,
  collectAsyncIteratorValues,
  createTestkit,
} from '@envelop/testing';
import { makeExecutableSchema } from '@graphql-tools/schema';
import type { ExecutionResultWithSerializer, JITCache } from '../src/index.js';
import { useGraphQlJit } from '../src/index.js';

describe('useGraphQlJit', () => {
  const schema = makeExecutableSchema({
    typeDefs: /* GraphQL */ `
      type Query {
        test: String!
      }
      type Subscription {
        count: Int!
      }
    `,
    resolvers: {
      Query: {
        test: async () => 'boop',
      },
      Subscription: {
        count: {
          async *subscribe() {
            for (let i = 0; i < 10; i++) {
              yield { count: i };
            }
          },
        },
      },
    },
  });

  it('Should override execute function', async () => {
    const onExecuteSpy = jest.fn();

    const testInstance = createTestkit(
      [
        useGraphQlJit(),
        {
          onExecute: onExecuteSpy,
        },
      ],
      schema,
    );

    await testInstance.execute(`query { test }`);

    expect(onExecuteSpy).toHaveBeenCalledTimes(1);
    expect(onExecuteSpy.mock.calls[0][0].executeFn).not.toBe(execute);
  });

  it('Should override subscribe function', async () => {
    const onSubscribeSpy = jest.fn();

    const testInstance = createTestkit(
      [
        useGraphQlJit(),
        {
          onSubscribe: onSubscribeSpy,
        },
      ],
      schema,
    );

    await testInstance.execute(`subscription { count }`);

    expect(onSubscribeSpy).toHaveBeenCalledTimes(1);
    expect(onSubscribeSpy.mock.calls[0][0].subscribeFn).not.toBe(subscribe);
  });

  it('Should not override execute function when enableIf returns false', async () => {
    const onExecuteSpy = jest.fn();

    const testInstance = createTestkit(
      [
        useGraphQlJit(
          {},
          {
            enableIf: () => false,
          },
        ),
        {
          onExecute: onExecuteSpy,
        },
      ],
      schema,
    );

    await testInstance.execute(`query { test }`);

    expect(onExecuteSpy).toHaveBeenCalledTimes(1);
    expect(onExecuteSpy.mock.calls[0][0].executeFn).toBe(execute);
    expect(onExecuteSpy.mock.calls[0][0].executeFn.name).not.toBe('jitExecutor');
  });

  it('Should not override subscribe function when enableIf returns false', async () => {
    const onSubscribeSpy = jest.fn();

    const testInstance = createTestkit(
      [
        useGraphQlJit(
          {},
          {
            enableIf: () => false,
          },
        ),
        {
          onSubscribe: onSubscribeSpy,
        },
      ],
      schema,
    );

    await testInstance.execute(`subscription { count }`);

    expect(onSubscribeSpy).toHaveBeenCalledTimes(1);
    expect(onSubscribeSpy.mock.calls[0][0].subscribeFn).toBe(subscribe);
    expect(onSubscribeSpy.mock.calls[0][0].subscribeFn.name).not.toBe('jitSubscriber');
  });

  it('Should execute correctly', async () => {
    const testInstance = createTestkit([useGraphQlJit()], schema);
    const result = await testInstance.execute(`query { test }`);
    assertSingleExecutionValue(result);
    expect(result.data?.test).toBe('boop');
  });

  it('Should apply SDL default values for omitted arguments', async () => {
    const schemaWithDefaults = makeExecutableSchema({
      typeDefs: /* GraphQL */ `
        type Query {
          page(page: Int! = 0, size: Int! = 50): String!
        }
      `,
      resolvers: {
        Query: {
          page: (_: unknown, args: { page: number; size: number }) => `${args.page}/${args.size}`,
        },
      },
    });
    const testInstance = createTestkit([useGraphQlJit()], schemaWithDefaults);
    const result = await testInstance.execute(`query { page }`);
    assertSingleExecutionValue(result);
    expect(result.errors).toBeUndefined();
    expect(result.data?.page).toBe('0/50');
  });

  it('Should subscribe correctly', async () => {
    const testInstance = createTestkit([useGraphQlJit()], schema);
    const result = await testInstance.execute(`subscription { count }`);
    assertStreamExecutionValue(result);
    const values = await collectAsyncIteratorValues(result);
    for (let i = 0; i < 10; i++) {
      expect(values[i]?.data?.count).toBe(i);
    }
  });

  it('Should use the provided cache instance', async () => {
    const cache: JITCache = new LRUCache({
      max: 100,
    });
    jest.spyOn(cache, 'set');
    jest.spyOn(cache, 'get');

    const testInstance = createTestkit(
      [
        useGraphQlJit(
          {},
          {
            cache,
          },
        ),
      ],
      schema,
    );

    await testInstance.execute(`query { test }`);
    expect(cache.get).toHaveBeenCalled();
    expect(cache.set).toHaveBeenCalled();
  });

  it('never hits LRU cache when parsed document is cached', async () => {
    const cache: JITCache = new LRUCache({
      max: 100,
    });
    jest.spyOn(cache, 'set');
    jest.spyOn(cache, 'get');

    const testInstance = createTestkit(
      [
        useParserCache(),
        useGraphQlJit(
          {},
          {
            cache,
          },
        ),
      ],
      schema,
    );

    await testInstance.execute(`query { test }`);
    await testInstance.execute(`query { test }`);
    await testInstance.execute(`query { test }`);
    expect(cache.get).toHaveBeenCalledTimes(1);
    expect(cache.set).toHaveBeenCalledTimes(1);
  });

  it('executes the requested operation when the parsed document is cached', async () => {
    const testInstance = createTestkit([useParserCache(), useGraphQlJit()], schema);
    const document = `query First { first: test } query Second { second: test }`;

    const first = await testInstance.execute(document, {}, {}, 'First');
    assertSingleExecutionValue(first);
    expect(first.data).toEqual({ first: 'boop' });

    const second = await testInstance.execute(document, {}, {}, 'Second');
    assertSingleExecutionValue(second);
    expect(second.data).toEqual({ second: 'boop' });
  });

  it('executes the requested operation when the custom cache has the document', async () => {
    const cache: JITCache = new LRUCache({
      max: 100,
    });
    const testInstance = createTestkit([useGraphQlJit({}, { cache })], schema);
    const document = `query First { first: test } query Second { second: test }`;

    const first = await testInstance.execute(document, {}, {}, 'First');
    assertSingleExecutionValue(first);
    expect(first.data).toEqual({ first: 'boop' });

    const second = await testInstance.execute(document, {}, {}, 'Second');
    assertSingleExecutionValue(second);
    expect(second.data).toEqual({ second: 'boop' });
  });

  describe('custom cache key', () => {
    function createDirectExecutor(cache: JITCache) {
      const plugin = useGraphQlJit({}, { cache, log: { error() {} } as any });
      let executeFn: (args: ExecutionArgs) => any;
      plugin.onExecute!({
        args: {} as ExecutionArgs,
        setExecuteFn(fn: any) {
          executeFn = fn;
        },
      } as any);
      return async (source: string, operationName?: string, documentSource = source) => {
        const document = parse(source);
        documentStringMap.set(document, documentSource);
        return executeFn({ schema, document, operationName });
      };
    }

    it('keeps the bare document string for unnamed operations', async () => {
      const cache = new Map<string, any>();
      const run = createDirectExecutor(cache);
      await run(`query { test }`);
      expect([...cache.keys()]).toEqual([`query { test }`]);
    });

    it('does not mix a named request with an anonymous document that spells the same string', async () => {
      const cache = new Map<string, any>();
      const run = createDirectExecutor(cache);

      const named = await run(`{ test }`, 'query');
      expect(named.errors).toBeDefined();

      const anonymous = await run(`query\n{ test }`);
      expect(anonymous.errors).toBeUndefined();
      expect(anonymous.data).toEqual({ test: 'boop' });
    });

    it('does not mix an anonymous request with a named document that spells the same string', async () => {
      const cache = new Map<string, any>();
      const run = createDirectExecutor(cache);

      const anonymous = await run(`query\n{ test }`);
      expect(anonymous.data).toEqual({ test: 'boop' });

      const named = await run(`{ test }`, 'query');
      expect(named.errors).toBeDefined();
      expect(named.data).toBeUndefined();
    });

    it('does not let a newline shift between operation name and document', async () => {
      const cache = new Map<string, any>();
      const run = createDirectExecutor(cache);

      const first = await run(`query A { first: test }`, 'A', 'B\nC');
      expect(first.data).toEqual({ first: 'boop' });

      const second = await run(`{ second: test }`, 'A\nB', 'C');
      expect(second.data).toBeUndefined();
      expect(second.errors).toBeDefined();
    });

    it('serves a single operation document requested with and without a name', async () => {
      const cache = new Map<string, any>();
      const run = createDirectExecutor(cache);
      const document = `query Only { only: test }`;

      const unnamed = await run(document);
      const named = await run(document, 'Only');
      expect(unnamed.data).toEqual({ only: 'boop' });
      expect(named.data).toEqual({ only: 'boop' });
    });
  });

  describe('unknown operation names', () => {
    function createSpiedExecutor(onError?: (r: any) => void) {
      const store = new Map<string, any>();
      const cache = {
        get: jest.fn((key: string) => store.get(key)),
        set: jest.fn((key: string, value: any) => {
          store.set(key, value);
        }),
      };
      const plugin = useGraphQlJit({}, { cache, onError, log: { error() {} } as any });
      let executeFn: (args: ExecutionArgs) => any;
      plugin.onExecute!({
        args: {} as ExecutionArgs,
        setExecuteFn(fn: any) {
          executeFn = fn;
        },
      } as any);
      const document = parse(`query A { a: test } query B { b: test }`);
      documentStringMap.set(document, `query A { a: test } query B { b: test }`);
      return {
        cache,
        store,
        run: async (operationName?: string) => executeFn({ schema, document, operationName }),
      };
    }

    it('does not retain entries for operation names missing from the document', async () => {
      const { cache, store, run } = createSpiedExecutor();
      await run('A');
      expect(cache.set).toHaveBeenCalledTimes(1);

      for (let i = 0; i < 50; i++) {
        await run(`garbage${i}`);
      }
      await run();
      await run('');

      expect(cache.set).toHaveBeenCalledTimes(1);
      expect(cache.get).toHaveBeenCalledTimes(1);
      expect([...store.keys()]).toEqual([
        JSON.stringify(['A', `query A { a: test } query B { b: test }`]),
      ]);
    });

    it('does not retain entries for a garbage name on an anonymous single operation document', async () => {
      const store = new Map<string, any>();
      const cache = {
        get: (k: string) => store.get(k),
        set: jest.fn((k: string, v: any) => store.set(k, v)),
      };
      const plugin = useGraphQlJit({}, { cache: cache as JITCache, log: { error() {} } as any });
      let executeFn!: (args: ExecutionArgs) => any;
      plugin.onExecute!({
        args: {} as ExecutionArgs,
        setExecuteFn(fn: any) {
          executeFn = fn;
        },
      } as any);
      const document = parse(`{ test }`);
      documentStringMap.set(document, `{ test }`);

      for (let i = 0; i < 10; i++) {
        const result = await executeFn({ schema, document, operationName: `junk${i}` });
        expect(result.errors).toBeDefined();
      }
      expect(cache.set).not.toHaveBeenCalled();

      const ok = await executeFn({ schema, document });
      expect(ok.data).toEqual({ test: 'boop' });
      expect(cache.set).toHaveBeenCalledTimes(1);
      expect([...store.keys()]).toEqual([`{ test }`]);
    });

    it('still caches and reuses valid operation names', async () => {
      const { cache, run } = createSpiedExecutor();

      const first = await run('A');
      const second = await run('A');
      const other = await run('B');

      expect(first.data).toEqual({ a: 'boop' });
      expect(second.data).toEqual({ a: 'boop' });
      expect(other.data).toEqual({ b: 'boop' });
      expect(cache.set).toHaveBeenCalledTimes(2);
    });

    it('returns the unknown operation error without compiling, logging or calling onError', async () => {
      const onError = jest.fn();
      const error = jest.fn();
      const store = new Map<string, any>();
      const cache = {
        get: (k: string) => store.get(k),
        set: (k: string, v: any) => store.set(k, v),
      };
      const plugin = useGraphQlJit({}, { cache, onError, log: { error } as any });
      let executeFn!: (args: ExecutionArgs) => any;
      plugin.onExecute!({
        args: {} as ExecutionArgs,
        setExecuteFn(fn: any) {
          executeFn = fn;
        },
      } as any);
      const document = parse(`query A { a: test } query B { b: test }`);

      for (let i = 0; i < 3; i++) {
        const result = await executeFn({ schema, document, operationName: 'missing' });
        expect(result.data).toBeUndefined();
        expect(result.errors).toHaveLength(1);
        expect(result.errors[0].message).toBe('Unknown operation named "missing".');
      }
      expect(onError).not.toHaveBeenCalled();
      expect(error).not.toHaveBeenCalled();
    });
  });

  it('provides a custom serializer', async () => {
    const testInstance = createTestkit([useGraphQlJit()], schema);

    const result = (await testInstance.execute(`query { test }`)) as ExecutionResultWithSerializer;
    expect(result.stringify?.(result)).toMatch(
      JSON.stringify({
        data: {
          test: 'boop',
        },
      }),
    );
  });
});
