import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const TUTORIAL_DIR = join(import.meta.dirname, '..', '..', 'content', 'tutorial');

export interface Block {
  /** `basic/06-adding-a-database` */
  chapter: string;
  /** 1-based line of the opening fence, for error messages */
  line: number;
  lang: string;
  /** value of `title="..."` in the fence meta, if any */
  title?: string;
  meta: string;
  code: string;
}

export interface BlockQuery {
  lang?: string | string[];
  title?: string | RegExp;
  /** the fence meta must be exactly this */
  meta?: string;
  /** the block's code must include this string */
  includes?: string;
  /** when several blocks match, pick the n-th one (0-based) */
  nth?: number;
}

function describeQuery(q: BlockQuery) {
  return JSON.stringify(q, (_k, v) => (v instanceof RegExp ? String(v) : v));
}

/**
 * The code blocks of one tutorial chapter, in document order.
 *
 * Every block has to be used by the test (written to disk, executed, compared against, or covered
 * by a solution file) or skipped with a reason. `assertAllBlocksHandled` fails the chapter when a
 * block was neither, so that a new or changed snippet in the docs can't go untested silently.
 */
export class Chapter {
  readonly blocks: Block[];
  private readonly handled = new Map<Block, string>();

  readonly name: string;

  constructor(name: string) {
    this.name = name;
    const source = readFileSync(join(TUTORIAL_DIR, `${name}.mdx`), 'utf8');
    this.blocks = parseBlocks(name, source);
  }

  find(query: BlockQuery): Block {
    const langs =
      query.lang === undefined ? undefined : Array.isArray(query.lang) ? query.lang : [query.lang];
    const matches = this.blocks.filter(
      b =>
        (langs === undefined || langs.includes(b.lang)) &&
        (query.title === undefined ||
          (query.title instanceof RegExp
            ? b.title !== undefined && query.title.test(b.title)
            : b.title === query.title)) &&
        (query.meta === undefined || b.meta === query.meta) &&
        (query.includes === undefined || b.code.includes(query.includes)),
    );
    if (query.nth !== undefined) {
      const match = matches[query.nth];
      if (!match) {
        throw new Error(
          `${this.name}: expected at least ${query.nth + 1} code blocks matching ${describeQuery(query)}, found ${matches.length}`,
        );
      }
      return match;
    }
    if (matches.length !== 1) {
      throw new Error(
        `${this.name}: expected exactly one code block matching ${describeQuery(query)}, found ${matches.length}` +
          matches.map(m => `\n  - line ${m.line}`).join(''),
      );
    }
    return matches[0]!;
  }

  /** Marks a block as used by the test. */
  use(block: Block, how = 'used') {
    if (block.chapter !== this.name) {
      throw new Error(`block from ${block.chapter} used through chapter ${this.name}`);
    }
    this.handled.set(block, how);
    return block;
  }

  get(query: BlockQuery) {
    return this.use(this.find(query));
  }

  /** Marks blocks the test deliberately does not run, with the reason why. */
  skip(query: BlockQuery, reason: string) {
    if (!reason) throw new Error('a reason is required to skip a block');
    this.use(this.find(query), `skipped: ${reason}`);
  }

  assertAllBlocksHandled() {
    const missing = this.blocks.filter(b => !this.handled.has(b));
    if (missing.length) {
      throw new Error(
        `${this.name}: ${missing.length} code block(s) are not covered by the tutorial test. ` +
          `Run, write, compare or skip (with a reason) each of them in website/tutorial-tests:\n` +
          missing
            .map(
              b => `  - line ${b.line} (${b.lang}${b.title ? ` ${b.title}` : ''}): ${firstLine(b)}`,
            )
            .join('\n'),
      );
    }
  }
}

function firstLine(b: Block) {
  return b.code.split('\n').find(l => l.trim()) ?? '';
}

export function parseBlocks(chapter: string, source: string): Block[] {
  const lines = source.split('\n');
  const blocks: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const open = /^(\s*)```(\S*)(.*)$/.exec(lines[i]!);
    if (!open) continue;
    const indent = open[1]!.length;
    const lang = open[2]!;
    const meta = open[3]!.trim();
    const body: string[] = [];
    let j = i + 1;
    for (; j < lines.length; j++) {
      if (/^\s*```\s*$/.test(lines[j]!)) break;
      body.push(lines[j]!.slice(Math.min(indent, lines[j]!.search(/\S|$/))));
    }
    if (j === lines.length) {
      throw new Error(`${chapter}: unterminated code block at line ${i + 1}`);
    }
    const title = /title="([^"]+)"/.exec(meta)?.[1];
    blocks.push({ chapter, line: i + 1, lang, title, meta, code: body.join('\n') + '\n' });
    i = j;
  }
  return blocks;
}

/**
 * The lines of a snippet that a full file must contain, in order. Elisions such as
 * `// ... other imports ...` and `...`, comment-only lines and blank lines are dropped.
 */
export function significantLines(code: string) {
  return code
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('//') && !l.startsWith('#') && l !== '...');
}

/**
 * Checks that the lines of a (possibly partial) snippet appear in `file` in the same order. Returns
 * a description of the first line that could not be found, or `null` when the snippet matches.
 */
export function findSnippetMismatch(snippet: string, file: string): string | null {
  const wanted = significantLines(snippet);
  const have = file.split('\n').map(l => l.trim());
  let pos = 0;
  for (const line of wanted) {
    const next = have.indexOf(line, pos);
    if (next === -1) {
      const anywhere = have.indexOf(line);
      return anywhere === -1
        ? `line not found: ${line}`
        : `line found, but not in the order of the snippet: ${line}`;
    }
    pos = next + 1;
  }
  return null;
}
