import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { findSnippetMismatch, type Block, type Chapter } from './mdx.ts';

export const SOLUTIONS_DIR = join(import.meta.dirname, '..', 'solutions');

/**
 * The port of the GraphQL server. The tutorial uses 4000; when that port is taken on your machine,
 * set `TUTORIAL_TEST_PORT` to run the test on another one.
 */
export const PORT = Number(process.env['TUTORIAL_TEST_PORT'] || 4000);
export const GRAPHQL_URL = `http://localhost:${PORT}/graphql`;

/** Moves the code and commands of the tutorial from port 4000 to `PORT`. */
export function withPort(text: string) {
  return PORT === 4000
    ? text
    : text
        .replaceAll('localhost:4000', `localhost:${PORT}`)
        .replaceAll('listen(4000,', `listen(${PORT},`);
}

const env: NodeJS.ProcessEnv = {
  ...process.env,
  // keep the output of the tools free of noise and the runs reproducible
  npm_config_audit: 'false',
  npm_config_fund: 'false',
  npm_config_update_notifier: 'false',
  npm_config_loglevel: 'error',
  CHECKPOINT_DISABLE: '1',
  PRISMA_HIDE_UPDATE_MESSAGE: '1',
  // Prisma Studio and others must not try to open a browser
  BROWSER: 'none',
  CI: 'true',
  FORCE_COLOR: '0',
  NO_COLOR: '1',
};
// `npm run dev` sets it itself, `npm run start` must run without it
delete env['NODE_ENV'];
// the project must run the way it runs in the reader's terminal
delete env['NODE_OPTIONS'];

export interface RunResult {
  stdout: string;
  stderr: string;
}

/** The project a reader builds while following the tutorial. */
export class Project {
  readonly dir: string;

  constructor(dir: string) {
    this.dir = dir;
  }

  path(file: string) {
    return join(this.dir, file);
  }

  read(file: string) {
    return readFileSync(this.path(file), 'utf8');
  }

  exists(file: string) {
    return existsSync(this.path(file));
  }

  write(file: string, content: string) {
    mkdirSync(dirname(this.path(file)), { recursive: true });
    writeFileSync(this.path(file), withPort(content));
  }

  /** Runs a shell script and fails with its output when it exits with an error. */
  run(script: string, opts: { cwd?: string; timeoutMs?: number } = {}): RunResult {
    const res = spawnSync('sh', ['-e', '-c', withPort(script)], {
      cwd: opts.cwd ?? this.dir,
      env,
      encoding: 'utf8',
      timeout: opts.timeoutMs ?? 10 * 60_000,
      maxBuffer: 64 * 1024 * 1024,
    });
    if (res.status !== 0) {
      throw new Error(
        `command failed (${res.error?.message ?? `exit code ${res.status}`}):\n$ ${script}\n` +
          `--- stdout ---\n${res.stdout}\n--- stderr ---\n${res.stderr}`,
      );
    }
    return { stdout: res.stdout, stderr: res.stderr };
  }

  /**
   * Runs the commands of a `sh` code block of the tutorial, one at a time, the way a reader would
   * paste them into the terminal.
   */
  runBlock(
    chapter: Chapter,
    block: Block,
    opts: {
      cwd?: string;
      /** extra arguments for commands that would otherwise wait for input */
      amend?: Record<string, string>;
    } = {},
  ): RunResult {
    chapter.use(block, 'executed');
    const commands = block.code
      .split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('#'));
    let stdout = '';
    let stderr = '';
    let cwd = opts.cwd ?? this.dir;
    for (const command of commands) {
      const cd = /^cd (\S+)$/.exec(command);
      if (cd) {
        cwd = join(cwd, cd[1]!);
        continue;
      }
      const res = this.run(opts.amend?.[command] ?? command, { cwd });
      stdout += res.stdout;
      stderr += res.stderr;
    }
    return { stdout, stderr };
  }

  /** Writes a code block from the tutorial to disk, verbatim. */
  writeBlock(chapter: Chapter, block: Block, file = block.title) {
    if (!file) throw new Error(`${chapter.name}:${block.line}: no file name for code block`);
    chapter.use(block, `written to ${file}`);
    this.write(file, block.code);
  }

  /**
   * Writes a complete file kept in `website/tutorial-tests/solutions`, for steps where the tutorial
   * only shows parts of a file. Each of the given tutorial snippets must be contained in it, line by
   * line and in order, so that the docs and the tested code can't drift apart.
   */
  writeSolution(chapter: Chapter, file: string, solution: string, covers: Block[]) {
    const content = readFileSync(join(SOLUTIONS_DIR, solution), 'utf8');
    for (const block of covers) {
      chapter.use(block, `covered by solutions/${solution}`);
      const mismatch = findSnippetMismatch(block.code, content);
      if (mismatch) {
        throw new Error(
          `${chapter.name}:${block.line}: the code block does not match solutions/${solution} ` +
            `(${mismatch}).\nEither the tutorial snippet or the solution file needs to be updated.`,
        );
      }
    }
    this.write(file, content);
  }

  /**
   * Checks a tutorial snippet that shows a generated file against the file the tool generated.
   * Generators format code their own way, so whitespace and semicolons are ignored.
   */
  assertGenerated(chapter: Chapter, block: Block, file: string) {
    chapter.use(block, `compared with generated ${file}`);
    const squash = (code: string) => code.replace(/[\s;]+/g, '');
    if (!squash(this.read(file)).includes(squash(block.code))) {
      throw new Error(
        `${chapter.name}:${block.line}: the code block does not match the generated ${file}:\n` +
          this.read(file),
      );
    }
  }

  typecheck() {
    this.run('npx tsc --noEmit');
  }

  async startServer(script: 'start' | 'dev') {
    const server = new Server(this.dir, ['npm', 'run', script]);
    await server.ready(
      `Server is running on ${GRAPHQL_URL}`,
      `${GRAPHQL_URL}?query=%7B__typename%7D`,
    );
    return server;
  }

  /** Starts a long-running command and waits until `url` responds. */
  async startBackground(command: string, url: string) {
    const server = new Server(this.dir, ['sh', '-c', command]);
    await server.ready(null, url);
    return server;
  }
}

export class Server {
  private readonly child: ChildProcess;
  private output = '';
  private exited: string | null = null;
  private url: string | null = null;

  constructor(cwd: string, [command, ...args]: string[]) {
    this.child = spawn(command!, args, {
      cwd,
      env,
      detached: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    this.child.stdout!.on('data', d => (this.output += d));
    this.child.stderr!.on('data', d => (this.output += d));
    this.child.on('exit', code => (this.exited = `exited with code ${code}`));
  }

  async ready(text: string | null, url: string) {
    this.url = url;
    const deadline = Date.now() + 60_000;
    while (Date.now() < deadline) {
      if (this.exited) throw new Error(`process ${this.exited}:\n${this.output}`);
      if (text === null || this.output.includes(text)) {
        try {
          await fetch(url);
          return;
        } catch {
          // not listening yet
        }
      }
      await sleep(200);
    }
    await this.stop();
    throw new Error(`${url} did not respond within 60s:\n${this.output}`);
  }

  get logs() {
    return this.output;
  }

  async stop() {
    if (this.exited) return;
    const exited = new Promise(resolve => this.child.once('exit', resolve));
    try {
      // the server runs in its own process group, which includes `tsx` started by `npm run`
      process.kill(-this.child.pid!, 'SIGTERM');
    } catch {
      return;
    }
    await Promise.race([exited, sleep(10_000)]);
    if (!this.exited) {
      try {
        process.kill(-this.child.pid!, 'SIGKILL');
      } catch {
        // already gone
      }
    }
    // make sure the port is free for the next server
    for (let i = 0; this.url && i < 50; i++) {
      try {
        await fetch(this.url);
        await sleep(100);
      } catch {
        return;
      }
    }
  }
}
