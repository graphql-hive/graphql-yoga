import type { ExecutionResult } from 'graphql';
import { isAsyncIterable } from '@envelop/core';
import { DEFAULT_MULTIPART_CONTENT_TYPE } from '@graphql-tools/utils';
import { handleMaybePromise } from '@whatwg-node/promise-helpers';
import { fakePromise } from '@whatwg-node/server';
import { getResponseInitByRespectingErrors } from '../../error.js';
import type { FetchAPI, MaybeArray } from '../../types.js';
import type { ResultProcessorInput } from '../types.js';
import { jsonStringifyResultWithoutInternals } from './stringify.js';

export function processMultipartResult(
  result: ResultProcessorInput,
  fetchAPI: FetchAPI,
  acceptedMediaType = DEFAULT_MULTIPART_CONTENT_TYPE,
): Response {
  const headersInit = {
    Connection: 'keep-alive',
    'Content-Type': acceptedMediaType,
    'Transfer-Encoding': 'chunked',
  };

  const responseInit = getResponseInitByRespectingErrors(result, headersInit);

  // Acquired up front, not in `start`: a stream can be cancelled before `start` ever runs (the
  // ponyfill starts lazily, on the first read), and `cancel` must still be able to release the
  // source.
  let iterator: AsyncIterator<MaybeArray<ExecutionResult>>;
  if (isAsyncIterable(result)) {
    iterator = result[Symbol.asyncIterator]();
  } else {
    let finished = false;
    iterator = {
      next: () => {
        if (finished) {
          return fakePromise({ done: true, value: null });
        }
        finished = true;
        return fakePromise({ done: false, value: result });
      },
    };
  }

  const textEncoder = new fetchAPI.TextEncoder();

  const readableStream = new fetchAPI.ReadableStream({
    start(controller) {
      controller.enqueue(textEncoder.encode('\r\n'));
      controller.enqueue(textEncoder.encode(`---`));
    },
    pull(controller) {
      return handleMaybePromise(
        () => iterator.next(),
        ({ done, value }) => {
          if (value != null) {
            controller.enqueue(textEncoder.encode('\r\n'));

            controller.enqueue(textEncoder.encode('Content-Type: application/json; charset=utf-8'));
            controller.enqueue(textEncoder.encode('\r\n'));

            const chunk = jsonStringifyResultWithoutInternals(value, fetchAPI);
            const encodedChunk = typeof chunk === 'string' ? textEncoder.encode(chunk) : chunk;

            controller.enqueue(textEncoder.encode('Content-Length: ' + encodedChunk.byteLength));
            controller.enqueue(textEncoder.encode('\r\n'));

            controller.enqueue(textEncoder.encode('\r\n'));
            controller.enqueue(encodedChunk);
            controller.enqueue(textEncoder.encode('\r\n'));

            controller.enqueue(textEncoder.encode('---'));
          }

          if (done) {
            controller.enqueue(textEncoder.encode('--\r\n'));
            controller.close();
          }
        },
        err => {
          controller.error(err);
        },
      );
    },
    cancel(e) {
      if (iterator.return) {
        return handleMaybePromise(
          () => iterator.return?.(e),
          () => {},
        );
      }
    },
  });

  return new fetchAPI.Response(readableStream, responseInit);
}
