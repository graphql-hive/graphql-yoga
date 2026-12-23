import { getOperationAST } from 'graphql';
import type { GetEnvelopedFn } from '@envelop/core';
import type { Logger } from '@graphql-hive/logger';
import type { ExecutionArgs } from '@graphql-tools/executor';
import type { MaybePromise } from '@whatwg-node/promise-helpers';
import { handleMaybePromise, iterateAsync } from '@whatwg-node/promise-helpers';
import type { ServerAdapterInitialContext } from '@whatwg-node/server';
import { assertHaltAllowedForDocument, resolveOnError } from './on-error.js';
import { getIncrementalSpecForRequest } from './plugins/result-processor/accept.js';
import { closeAsyncIterable } from './plugins/result-processor/close-async-iterable.js';
import type { OnResultProcess, ResultProcessor, ResultProcessorInput } from './plugins/types.js';
import type { FetchAPI, GraphQLParams, YogaConfigContext } from './types.js';

export function processResult<TServerContext>({
  request,
  result,
  fetchAPI,
  onResultProcessHooks,
  serverContext,
}: {
  request: Request;
  result: ResultProcessorInput;
  fetchAPI: FetchAPI;
  /**
   * Response Hooks
   */
  onResultProcessHooks: OnResultProcess<TServerContext>[];
  serverContext: TServerContext & ServerAdapterInitialContext & YogaConfigContext;
}): MaybePromise<Response> {
  const log = serverContext.log;
  let resultProcessor: ResultProcessor | undefined;

  const acceptableMediaTypes: string[] = [];
  let acceptedMediaType = '*/*';

  return handleMaybePromise(
    () =>
      iterateAsync(onResultProcessHooks, onResultProcessHook => {
        log.debug('Running onResultProcess hook');
        return onResultProcessHook({
          request,
          acceptableMediaTypes,
          result,
          setResult(newResult) {
            result = newResult;
          },
          resultProcessor,
          setResultProcessor(newResultProcessor, newAcceptedMimeType) {
            resultProcessor = newResultProcessor;
            acceptedMediaType = newAcceptedMimeType;
          },
          serverContext,
        });
      }),
    () => {
      // If no result processor found for this result, return an error
      if (!resultProcessor) {
        log.debug(
          { accept: request.headers.get('accept'), acceptableMediaTypes },
          'No result processor matched, responding 406',
        );
        closeAsyncIterable(result);
        const response = new fetchAPI.Response(null, {
          status: 406,
          statusText: 'Not Acceptable',
          headers: {
            accept: acceptableMediaTypes.join('; charset=utf-8, '),
          },
        });
        log.debug({ status: response.status }, 'Sending response');
        return response;
      }

      log.debug({ acceptedMediaType }, 'Result processor selected');
      return handleMaybePromise(
        () => resultProcessor!(result, fetchAPI, acceptedMediaType),
        response => {
          log.debug({ status: response.status }, 'Sending response');
          return response;
        },
      );
    },
  );
}

export function processRequest({
  params,
  enveloped,
  request,
  log,
  onOperationType,
}: {
  params: GraphQLParams;
  enveloped: ReturnType<GetEnvelopedFn<unknown>>;
  request?: Request;
  log: Logger;
  /** Reports the resolved operation type once known, for the per-request summary log. */
  onOperationType?: (operationType: string | undefined) => void;
}) {
  // Parse GraphQLParams
  let document;
  try {
    document = enveloped.parse(params.query!);
  } catch (err) {
    log.debug({ err }, 'Parsing failed');
    throw err;
  }

  // Get the actual operation
  const operation = getOperationAST(document, params.operationName);
  onOperationType?.(operation?.operation);
  log.debug({ operationType: operation?.operation }, 'Parsed GraphQL document');

  // Validate parsed Document Node
  const errors = enveloped.validate(enveloped.schema, document);

  if (errors.length > 0) {
    log.debug({ errors }, 'Validation failed');
    return { errors };
  }

  const onError = resolveOnError(params.onError);

  // Build the context for the execution
  return handleMaybePromise(
    () => enveloped.contextFactory(),
    contextValue => {
      const executionArgs: ExecutionArgs = {
        schema: enveloped.schema,
        document,
        contextValue,
        variableValues: params.variables,
        operationName: params.operationName,
      };

      if (request) {
        const incrementalSpec = getIncrementalSpecForRequest(request);
        if (incrementalSpec) {
          executionArgs.incrementalSpec = incrementalSpec;
        }
      }

      // Pre-execution, so a deferred mutation has no side effects behind the refusal.
      // Not keyed on negotiation: the executor runs @defer/@stream incrementally
      // regardless of whether the client asked for the multipart wire format.
      assertHaltAllowedForDocument(onError, document);

      // Choose the right executor
      const executeFn =
        operation?.operation === 'subscription' ? enveloped.subscribe : enveloped.execute;

      // `useHaltOnError`'s `onExecutionResult` hook applies `onError` to this result.
      return executeFn(executionArgs);
    },
  );
}
