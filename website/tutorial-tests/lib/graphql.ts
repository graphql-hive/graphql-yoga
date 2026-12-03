import { deepStrictEqual } from 'node:assert/strict';
import type { Block, Chapter } from './mdx.ts';
import { GRAPHQL_URL } from './project.ts';

export interface ExecutionResult {
  data?: unknown;
  errors?: Array<{
    message: string;
    extensions?: { originalError?: { message: string; stack?: string } };
  }>;
}

export async function graphql(
  query: string,
  opts: { token?: string; variables?: Record<string, unknown> } = {},
): Promise<ExecutionResult> {
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(opts.token ? { authorization: `Bearer ${opts.token}` } : {}),
    },
    body: JSON.stringify({ query, variables: opts.variables }),
  });
  return (await res.json()) as ExecutionResult;
}

export interface CompareOptions {
  /**
   * Arrays in the expected response only have to be a prefix of the actual ones. Used where the
   * reader's database holds more rows than the sample response shows.
   */
  prefixArrays?: boolean;
}

/**
 * Normalizes values that differ between runs: timestamps and JWTs. `originalError` holds a stack
 * trace with paths of the reader's machine, so only the last line of its message (the actual
 * Prisma error) is kept.
 */
export function normalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === 'originalError' && v && typeof v === 'object' && 'message' in v) {
        out[k] = { message: lastLine(String(v.message)) };
      } else {
        out[k] = normalize(v);
      }
    }
    return out;
  }
  if (typeof value === 'string') {
    if (/^\d{13}$/.test(value)) return '<timestamp>';
    if (/^ey[\w-]+\.[\w-]+\.[\w-]+$/.test(value)) return '<jwt>';
  }
  return value;
}

function lastLine(s: string) {
  const lines = s
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  return lines[lines.length - 1] ?? '';
}

function prefix(expected: unknown, actual: unknown): unknown {
  if (Array.isArray(expected) && Array.isArray(actual)) {
    return actual.slice(0, expected.length).map((a, i) => prefix(expected[i], a));
  }
  if (expected && actual && typeof expected === 'object' && typeof actual === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(actual)) {
      out[k] = prefix((expected as Record<string, unknown>)[k], v);
    }
    return out;
  }
  return actual;
}

/** Parses a JSON response sample from the tutorial. */
export function parseResponseBlock(chapter: Chapter, block: Block) {
  chapter.use(block, 'compared with a response');
  try {
    return JSON.parse(block.code) as unknown;
  } catch (e) {
    throw new Error(`${chapter.name}:${block.line}: invalid JSON in response sample: ${e}`);
  }
}

export function assertResponse(
  chapter: Chapter,
  block: Block,
  actual: unknown,
  opts: CompareOptions = {},
) {
  const expected = normalize(parseResponseBlock(chapter, block));
  let got = normalize(JSON.parse(JSON.stringify(actual)));
  if (opts.prefixArrays) got = prefix(expected, got);
  try {
    deepStrictEqual(got, expected);
  } catch (e) {
    throw new Error(
      `${chapter.name}:${block.line}: the server response does not match the sample in the tutorial.\n` +
        (e as Error).message,
    );
  }
}

/**
 * Runs a GraphQL operation from the tutorial against the running server and, when given, compares
 * the result with the response sample that follows it in the tutorial.
 */
export async function runOperation(
  chapter: Chapter,
  operation: Block,
  response?: Block,
  opts: CompareOptions & { token?: string } = {},
) {
  chapter.use(operation, 'executed');
  const result = await graphql(operation.code, { token: opts.token });
  if (response) {
    assertResponse(chapter, response, result, opts);
  } else if (result.errors?.length) {
    throw new Error(
      `${chapter.name}:${operation.line}: operation failed: ${JSON.stringify(result.errors, null, 2)}`,
    );
  }
  return result;
}

/**
 * Opens a GraphQL subscription over Server-Sent Events, the way `curl -N -H "accept:text/event-stream"`
 * does in the tutorial, and returns its events one by one.
 */
export async function subscribe(url: string, opts: { token?: string } = {}) {
  const controller = new AbortController();
  const res = await fetch(url, {
    headers: {
      accept: 'text/event-stream',
      ...(opts.token ? { authorization: `Bearer ${opts.token}` } : {}),
    },
    signal: controller.signal,
  });
  if (!res.ok || !res.body) throw new Error(`subscription failed with status ${res.status}`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  return {
    async next(timeoutMs = 10_000): Promise<ExecutionResult> {
      const deadline = Date.now() + timeoutMs;
      for (;;) {
        const end = buffer.indexOf('\n\n');
        if (end !== -1) {
          const event = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          const data = event
            .split('\n')
            .filter(l => l.startsWith('data:'))
            .map(l => l.slice(5).trim())
            .join('\n');
          if (data) return JSON.parse(data) as ExecutionResult;
          continue; // keep-alive
        }
        const chunk = await Promise.race([
          reader.read(),
          new Promise<never>((_, reject) =>
            setTimeout(
              () => reject(new Error('no subscription event received')),
              Math.max(0, deadline - Date.now()),
            ).unref(),
          ),
        ]);
        if (chunk.done) throw new Error('the subscription ended');
        buffer += chunk.value;
      }
    },
    close() {
      controller.abort();
    },
  };
}

/** Replaces the values in a GraphQL result with their types, to compare the shape of results. */
export function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return value === null ? null : typeof value;
}
