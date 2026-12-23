import type { DocumentNode, ExecutionArgs, ExecutionResult } from 'graphql';
import { getOperationAST, GraphQLError } from 'graphql';
import type { CompiledQuery, CompilerOptions } from 'graphql-jit';
import { compileQuery, isCompiledQuery } from 'graphql-jit';
import type { Plugin } from '@envelop/core';
import { getDocumentString, makeExecute, makeSubscribe } from '@envelop/core';
import { Logger } from '@graphql-hive/logger';
import { handleMaybePromise } from '@whatwg-node/promise-helpers';

type JSONStringifier = (result: any) => string;

type JITCacheEntry = {
  query: CompiledQuery['query'];
  subscribe?: CompiledQuery['subscribe'];
  stringify: JSONStringifier;
};

export type ExecutionResultWithSerializer = ExecutionResult & {
  stringify?: JSONStringifier;
};

export interface JITCache {
  get(key: string): JITCacheEntry | undefined;
  set(key: string, value: JITCacheEntry): void;
}

export const useGraphQlJit = (
  compilerOptions: Partial<CompilerOptions> = {},
  pluginOptions: {
    /**
     * A helper function that helps to conditionally enable JIT based on incoming request
     */
    enableIf?: (executionArgs: ExecutionArgs) => boolean | Promise<boolean>;
    /**
     * Callback triggered in case of GraphQL Jit compilation error.
     */
    onError?: (r: ExecutionResultWithSerializer) => void;
    /**
     * Custom cache instance
     */
    cache?: JITCache;
    /**
     * Logger used for the plugin's own diagnostic messages.
     * @default new Logger()
     */
    log?: Logger;
  } = {},
): Plugin => {
  const jitCacheByDocumentString = pluginOptions.cache;
  const log = pluginOptions.log ?? new Logger();

  const jitCacheByDocument = new WeakMap<DocumentNode, Map<string, JITCacheEntry>>();

  function compile(args: ExecutionArgs): JITCacheEntry {
    const compilationResult = compileQuery(
      args.schema,
      args.document,
      args.operationName ?? undefined,
      compilerOptions,
    );

    if (isCompiledQuery(compilationResult)) {
      return compilationResult;
    }
    if (pluginOptions?.onError) {
      pluginOptions.onError(compilationResult);
    } else {
      log.error({ errors: compilationResult.errors });
    }
    return {
      query: () => compilationResult,
      stringify: r => JSON.stringify(r),
    };
  }

  function getCacheEntry(args: ExecutionArgs): JITCacheEntry {
    const operation = getOperationAST(args.document, args.operationName);
    if (!operation) {
      if (args.operationName) {
        const result: ExecutionResult = {
          errors: [new GraphQLError(`Unknown operation named "${args.operationName}".`)],
        };
        return {
          query: () => result,
          stringify: r => JSON.stringify(r),
        };
      }
      return compile(args);
    }
    const operationName = operation.name?.value ?? '';

    let cacheByOperationName = jitCacheByDocument.get(args.document);
    if (!cacheByOperationName) {
      cacheByOperationName = new Map();
      jitCacheByDocument.set(args.document, cacheByOperationName);
    }

    let cacheEntry = cacheByOperationName.get(operationName);

    let documentCacheKey: string | undefined;
    if (!cacheEntry && jitCacheByDocumentString) {
      const documentSource = getDocumentString(args.document);
      if (documentSource) {
        documentCacheKey = operationName
          ? JSON.stringify([operationName, documentSource])
          : documentSource;
        cacheEntry = jitCacheByDocumentString.get(documentCacheKey);
      }
    }

    if (!cacheEntry) {
      cacheEntry = compile(args);
      cacheByOperationName.set(operationName, cacheEntry);
      if (jitCacheByDocumentString && documentCacheKey) {
        jitCacheByDocumentString.set(documentCacheKey, cacheEntry);
      }
    }
    return cacheEntry;
  }

  function jitExecutor(args: ExecutionArgs) {
    const cacheEntry = getCacheEntry(args);
    const executeFn = cacheEntry.subscribe ?? cacheEntry.query;

    return handleMaybePromise(
      () =>
        executeFn(
          args.rootValue,
          args.contextValue,
          args.variableValues,
        ) as ExecutionResultWithSerializer,
      result => {
        result.stringify = cacheEntry.stringify;
        return result;
      },
    );
  }

  const executeFn = makeExecute(jitExecutor);
  const subscribeFn = makeSubscribe(jitExecutor);
  const enableIfFn = pluginOptions.enableIf;

  return {
    onExecute({ args, setExecuteFn }) {
      if (enableIfFn) {
        return handleMaybePromise(
          () => enableIfFn(args),
          enableIfRes => {
            if (enableIfRes) {
              setExecuteFn(executeFn);
            }
          },
        );
      }
      setExecuteFn(executeFn);
    },
    onSubscribe({ args, setSubscribeFn }) {
      if (enableIfFn) {
        return handleMaybePromise(
          () => enableIfFn(args),
          enableIfRes => {
            if (enableIfRes) {
              setSubscribeFn(subscribeFn);
            }
          },
        );
      }
      setSubscribeFn(subscribeFn);
    },
  };
};
