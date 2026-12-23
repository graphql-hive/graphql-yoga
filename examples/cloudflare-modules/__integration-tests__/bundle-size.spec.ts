import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import {
  compareRuntimeFiles,
  inspectGraphqlBundle,
  summarizeRuntimeFiles,
} from '../scripts/bundle-size-report.js';

const exampleDir = resolve(__dirname, '..');
const tempDirs: string[] = [];

function tempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'yoga-bundle-size-'));
  tempDirs.push(dir);
  return dir;
}

describe('bundle size report helpers', () => {
  test('accounts for runtime files and excludes source maps', () => {
    const rootDir = tempDir();
    mkdirSync(join(rootDir, 'dist'));
    const index = Buffer.from('export default { fetch() {} };\n');
    const chunk = Buffer.from('export const chunk = 1;\n');
    const map = Buffer.from('{"version":3}');
    writeFileSync(join(rootDir, 'dist/index.js'), index);
    writeFileSync(join(rootDir, 'dist/chunk.js'), chunk);
    writeFileSync(join(rootDir, 'dist/index.js.map'), map);

    const summary = summarizeRuntimeFiles({
      rootDir,
      metafile: {
        inputs: {},
        outputs: {
          'dist/index.js': { bytes: index.length, entryPoint: 'src/index.ts', inputs: {} },
          'dist/chunk.js': { bytes: chunk.length, inputs: {} },
          'dist/index.js.map': { bytes: map.length, inputs: {} },
        },
      },
    });

    expect(summary.runtimeFiles.map(file => file.path)).toEqual(['dist/chunk.js', 'dist/index.js']);
    expect(summary.runtimeFiles[0]).toEqual({
      path: 'dist/chunk.js',
      rawBytes: chunk.length,
      gzipBytes: gzipSync(chunk, { level: 6 }).length,
      sha256: createHash('sha256').update(chunk).digest('hex'),
    });
    expect(summary.runtimeFiles[1]).toEqual({
      path: 'dist/index.js',
      rawBytes: index.length,
      gzipBytes: gzipSync(index, { level: 6 }).length,
      sha256: createHash('sha256').update(index).digest('hex'),
    });
    expect(summary.totals).toEqual({
      files: 2,
      rawBytes: index.length + chunk.length,
      gzipBytes: gzipSync(chunk, { level: 6 }).length + gzipSync(index, { level: 6 }).length,
    });
  });

  test('rejects metafile byte counts that differ from emitted files', () => {
    const rootDir = tempDir();
    mkdirSync(join(rootDir, 'dist'));
    writeFileSync(join(rootDir, 'dist/index.js'), 'abc');
    expect(() =>
      summarizeRuntimeFiles({
        rootDir,
        metafile: { inputs: {}, outputs: { 'dist/index.js': { bytes: 99, inputs: {} } } },
      }),
    ).toThrow(/metafile bytes/);
  });

  test('detects graphql bundled in metadata and rejects external graphql imports', () => {
    const rootDir = tempDir();
    mkdirSync(join(rootDir, 'node_modules/graphql'), { recursive: true });
    writeFileSync(join(rootDir, 'node_modules/graphql/package.json'), '{"version":"1.2.3"}');
    const metafile = {
      inputs: {
        'node_modules/graphql/index.mjs': { bytes: 40, imports: [] },
        'src/index.ts': { bytes: 20, imports: [{ path: 'graphql', kind: 'import-statement' }] },
      },
      outputs: {
        'dist/index.js': {
          bytes: 30,
          entryPoint: 'src/index.ts',
          imports: [],
          inputs: {
            'node_modules/graphql/index.mjs': { bytesInOutput: 25 },
            'src/index.ts': { bytesInOutput: 5 },
          },
        },
      },
    };

    expect(inspectGraphqlBundle({ rootDir, metafile })).toEqual({
      version: '1.2.3',
      bundled: true,
      metafileInputs: 1,
      bytesInOutput: 25,
      externalImports: [],
    });

    const external = {
      ...metafile,
      inputs: {
        ...metafile.inputs,
        'src/index.ts': {
          bytes: 20,
          imports: [{ path: 'graphql', kind: 'import-statement', external: true }],
        },
      },
    };
    expect(inspectGraphqlBundle({ rootDir, metafile: external })).toMatchObject({
      bundled: false,
      externalImports: ['graphql'],
    });
  });

  test('detects differing clean builds', () => {
    const first = [{ path: 'dist/index.js', rawBytes: 10, gzipBytes: 8, sha256: 'a' }];
    expect(compareRuntimeFiles(first, first)).toEqual({ runtimeFilesMatch: true, differences: [] });
    const changed = [{ path: 'dist/index.js', rawBytes: 11, gzipBytes: 8, sha256: 'b' }];
    expect(compareRuntimeFiles(first, changed).runtimeFilesMatch).toBe(false);
    expect(compareRuntimeFiles(first, []).differences).toEqual([
      { path: 'dist/index.js', reason: 'only in first clean build' },
    ]);
  });
});

describe('cloudflare-modules bundle size report', () => {
  const outdirRelative = `dist/bundle-size-test-${process.pid}-${Date.now()}`;
  const outdirAbs = join(exampleDir, outdirRelative);
  let buildResult: ReturnType<typeof spawnSync>;
  let report: any;

  beforeAll(() => {
    buildResult = spawnSync(
      process.execPath,
      ['scripts/bundle-size.js', '--outdir', outdirRelative],
      {
        cwd: exampleDir,
        encoding: 'utf8',
        env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
      },
    );
    if (buildResult.status !== 0) {
      throw new Error(
        `bundle-size script failed (${buildResult.status}): ${buildResult.stderr || buildResult.stdout}`,
      );
    }
    report = JSON.parse(readFileSync(join(outdirAbs, 'bundle-size-report.json'), 'utf8'));
  }, 120_000);

  afterAll(() => {
    rmSync(outdirAbs, { recursive: true, force: true });
    for (const dir of tempDirs) {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test('labels one Cloudflare profile and records the fixture, build options and versions', () => {
    const rootManifest = JSON.parse(readFileSync(join(exampleDir, '../../package.json'), 'utf8'));
    const wranglerVersion = JSON.parse(
      readFileSync(join(exampleDir, 'node_modules/wrangler/package.json'), 'utf8'),
    ).version;
    const graphqlVersion = JSON.parse(
      readFileSync(join(exampleDir, 'node_modules/graphql/package.json'), 'utf8'),
    ).version;
    const yogaVersion = JSON.parse(
      readFileSync(join(exampleDir, 'node_modules/graphql-yoga/package.json'), 'utf8'),
    ).version;

    expect(report.schemaVersion).toBe(1);
    expect(report.profile).toBe('examples/cloudflare-modules');
    expect(report.scope).toMatch(/one Cloudflare Workers deployment profile/i);
    expect(report.scope).toMatch(/not the bundle size of every GraphQL Yoga application/i);
    expect(report.scope).toMatch(/not a cold-start benchmark/i);
    expect(report.build).toEqual({
      config: 'wrangler.toml',
      command: [
        'wrangler',
        'deploy',
        '--dry-run',
        `--outdir=${outdirRelative}`,
        `--metafile=${outdirRelative}/bundle-meta.json`,
      ],
      dryRun: true,
      entryPoint: 'src/index.ts',
      outdir: outdirRelative,
      metafile: `${outdirRelative}/bundle-meta.json`,
    });
    expect(report.versions).toEqual({
      node: process.version,
      pnpm: rootManifest.packageManager.replace(/^pnpm@/, ''),
      wrangler: wranglerVersion,
      graphql: graphqlVersion,
      graphqlYoga: yogaVersion,
    });
  });

  test('reports raw and gzip bytes for emitted runtime files excluding source maps', () => {
    const emittedDir = join(exampleDir, outdirRelative);
    const runtimePath = `${outdirRelative}/index.js`;
    expect(existsSync(join(emittedDir, 'index.js.map'))).toBe(true);
    expect(report.measurement).toEqual({
      runtimeFiles: 'esbuild metafile outputs, excluding source maps (.map)',
      gzip: 'zlib.gzipSync level 6 per runtime file',
    });
    expect(report.runtimeFiles.map((file: any) => file.path)).toEqual([runtimePath]);

    const buffer = readFileSync(join(emittedDir, 'index.js'));
    expect(report.runtimeFiles[0]).toEqual({
      path: runtimePath,
      rawBytes: buffer.length,
      gzipBytes: gzipSync(buffer, { level: 6 }).length,
      sha256: createHash('sha256').update(buffer).digest('hex'),
    });
    expect(report.totals).toEqual({
      files: 1,
      rawBytes: buffer.length,
      gzipBytes: gzipSync(buffer, { level: 6 }).length,
    });
  });

  test('inspects bundler metadata to confirm the graphql peer is bundled', () => {
    const metafile = JSON.parse(readFileSync(join(outdirAbs, 'bundle-meta.json'), 'utf8'));
    const output = metafile.outputs[`${outdirRelative}/index.js`];
    const graphqlInputs = Object.keys(output.inputs).filter(input =>
      /\/node_modules\/graphql\//.test(input),
    );

    expect(report.graphql).toEqual({
      version: report.versions.graphql,
      bundled: true,
      metafileInputs: graphqlInputs.length,
      bytesInOutput: graphqlInputs.reduce(
        (total, input) => total + output.inputs[input].bytesInOutput,
        0,
      ),
      externalImports: [],
    });
    expect(report.graphql.metafileInputs).toBeGreaterThan(0);
    expect(report.graphql.bytesInOutput).toBeGreaterThan(0);
  });

  test('repeats a clean build and reports matching runtime files', () => {
    expect(report.reproducibility).toEqual({
      cleanBuilds: 2,
      runtimeFilesMatch: true,
      differences: [],
    });
  });

  test('executes a { greetings } request against the emitted handler', () => {
    const emittedHandler = join(outdirAbs, 'index.js');
    const resultFile = join(outdirAbs, 'handler-result.json');
    expect(existsSync(emittedHandler)).toBe(true);
    const script = `
      import { writeFileSync } from 'node:fs';
      import { pathToFileURL } from 'node:url';
      const worker = (await import(pathToFileURL(process.env.EMITTED_HANDLER).href)).default;
      const response = await worker.fetch(new Request('http://localhost/graphql', {
        method: 'POST',
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: JSON.stringify({ query: '{ greetings }' }),
      }), {});
      writeFileSync(process.env.RESULT_FILE, JSON.stringify({
        status: response.status,
        contentType: response.headers.get('content-type'),
        body: await response.json(),
      }));
    `;

    const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
      cwd: exampleDir,
      encoding: 'utf8',
      env: {
        ...process.env,
        EMITTED_HANDLER: emittedHandler,
        RESULT_FILE: resultFile,
        NODE_NO_WARNINGS: 'true',
      },
    });

    if (result.status !== 0) {
      throw new Error(`emitted handler request failed (${result.status}): ${result.stderr}`);
    }
    const response = JSON.parse(readFileSync(resultFile, 'utf8'));
    expect(response.status).toBe(200);
    expect(response.contentType).toContain('application/json');
    expect(response.body).toEqual({
      data: { greetings: 'This is the `greetings` field of the root `Query` type' },
    });
  });
});
