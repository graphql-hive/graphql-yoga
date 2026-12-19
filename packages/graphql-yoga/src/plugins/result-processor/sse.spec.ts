import type { ExecutionResult } from 'graphql';
import type { FetchAPI } from '../../types.js';
import type { ResultProcessorInput } from '../types.js';
import { getSSEProcessor } from './sse.js';

describe('getSSEProcessor', () => {
  it('does not throw when cancel is invoked before the iterator has been assigned', () => {
    let capturedCancel: ((reason?: unknown) => unknown) | undefined;

    class FakeReadableStream {
      constructor(source: UnderlyingSource) {
        capturedCancel = source.cancel?.bind(source);
        // Deliberately never call `start`, simulating the stream being torn
        // down (e.g. the underlying connection destroyed) before it had a
        // chance to initialize, so `iterator` is still unassigned.
      }
    }

    const fetchAPI = {
      TextEncoder: globalThis.TextEncoder,
      Response: globalThis.Response,
      ReadableStream: FakeReadableStream,
    } as unknown as FetchAPI;

    const result: ResultProcessorInput = { data: { foo: 'bar' } };

    getSSEProcessor()(result, fetchAPI, 'text/event-stream');

    expect(capturedCancel).toBeDefined();
    expect(() => capturedCancel!(new Error('aborted'))).not.toThrow();
  });

  it('closes the source when cancel is invoked before the stream has started', async () => {
    let capturedCancel: ((reason?: unknown) => unknown) | undefined;

    class FakeReadableStream {
      constructor(source: UnderlyingSource) {
        capturedCancel = source.cancel?.bind(source);
        // never calls `start`, like the ponyfill does until the first read
      }
    }

    const fetchAPI = {
      TextEncoder: globalThis.TextEncoder,
      Response: globalThis.Response,
      ReadableStream: FakeReadableStream,
    } as unknown as FetchAPI;

    const returnFn = jest.fn(() => Promise.resolve({ done: true as const, value: undefined }));
    const source: AsyncIterableIterator<ExecutionResult> = {
      [Symbol.asyncIterator]: () => source,
      next: () => new Promise(() => {}),
      return: returnFn,
    };

    getSSEProcessor()(source, fetchAPI, 'text/event-stream');

    await capturedCancel!(new Error('aborted'));

    expect(returnFn).toHaveBeenCalledTimes(1);
  });
});
