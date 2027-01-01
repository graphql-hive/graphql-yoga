import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  compareRuntimeFiles,
  inspectGraphqlBundle,
  packageVersion,
  summarizeRuntimeFiles,
} from './bundle-size-report.js';

const exampleDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scope =
  'One Cloudflare Workers deployment profile (examples/cloudflare-modules). Not the bundle size of every GraphQL Yoga application and not a cold-start benchmark.';

function toPosix(path) {
  return path.split(sep).join('/');
}

function parseOptions(argv) {
  const options = { outdir: 'dist' };
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--outdir' && index + 1 < argv.length) {
      options.outdir = argv[index + 1];
      index += 1;
    } else {
      throw new Error(`Unknown argument: ${argv[index]}`);
    }
  }
  return options;
}

function wranglerEntry() {
  const manifestPath = resolve(exampleDir, 'node_modules/wrangler/package.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const bin = typeof manifest.bin === 'string' ? manifest.bin : manifest.bin?.wrangler;
  if (!bin) {
    throw new Error('wrangler package has no bin entry');
  }
  return { version: manifest.version, path: resolve(dirname(manifestPath), bin) };
}

function packageManagerVersion() {
  const manifest = JSON.parse(readFileSync(resolve(exampleDir, '../../package.json'), 'utf8'));
  return manifest.packageManager?.startsWith('pnpm@')
    ? manifest.packageManager.slice('pnpm@'.length)
    : null;
}

function entryPointOf(metafile) {
  return Object.values(metafile.outputs).find(output => output.entryPoint)?.entryPoint ?? null;
}

const options = parseOptions(process.argv.slice(2));
const outdirAbs = resolve(exampleDir, options.outdir);
const outdirRelative = toPosix(relative(exampleDir, outdirAbs)) || '.';
const metafileAbs = resolve(outdirAbs, 'bundle-meta.json');
const metafileRelative = toPosix(relative(exampleDir, metafileAbs));
const wrangler = wranglerEntry();
const buildArgs = [
  'deploy',
  '--dry-run',
  `--outdir=${outdirRelative}`,
  `--metafile=${metafileRelative}`,
];
const reportPath = resolve(outdirAbs, 'bundle-size-report.json');

function cleanBuild() {
  rmSync(outdirAbs, { recursive: true, force: true });
  const result = spawnSync(process.execPath, [wrangler.path, ...buildArgs], {
    cwd: exampleDir,
    encoding: 'utf8',
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
  });
  if (result.status !== 0) {
    const output = `${result.stderr ?? ''}${result.stdout ?? ''}`.trim();
    throw new Error(
      `wrangler deploy --dry-run failed with exit ${result.status}${output ? `:\n${output}` : ''}`,
    );
  }
  const metafile = JSON.parse(readFileSync(metafileAbs, 'utf8'));
  return { metafile, ...summarizeRuntimeFiles({ rootDir: exampleDir, metafile }) };
}

const first = cleanBuild();
const second = cleanBuild();
const reproducibility = {
  cleanBuilds: 2,
  ...compareRuntimeFiles(first.runtimeFiles, second.runtimeFiles),
};
const report = {
  schemaVersion: 1,
  profile: 'examples/cloudflare-modules',
  scope,
  build: {
    config: 'wrangler.toml',
    command: ['wrangler', ...buildArgs],
    dryRun: true,
    entryPoint: entryPointOf(second.metafile),
    outdir: outdirRelative,
    metafile: metafileRelative,
  },
  versions: {
    node: process.version,
    pnpm: packageManagerVersion(),
    wrangler: wrangler.version,
    graphql: packageVersion(exampleDir, 'graphql'),
    graphqlYoga: packageVersion(exampleDir, 'graphql-yoga'),
  },
  measurement: {
    runtimeFiles: 'esbuild metafile outputs, excluding source maps (.map)',
    gzip: 'zlib.gzipSync level 6 per runtime file',
  },
  runtimeFiles: second.runtimeFiles,
  totals: second.totals,
  graphql: inspectGraphqlBundle({ rootDir: exampleDir, metafile: second.metafile }),
  reproducibility,
};

mkdirSync(dirname(reportPath), { recursive: true });
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

console.info(`Bundle size report: ${report.profile}`);
for (const file of report.runtimeFiles) {
  console.info(`- ${file.path}: ${file.rawBytes} raw bytes, ${file.gzipBytes} gzip bytes`);
}
console.info(`- total: ${report.totals.rawBytes} raw bytes, ${report.totals.gzipBytes} gzip bytes`);
console.info(
  `- graphql@${report.graphql.version}: bundled=${report.graphql.bundled}, ${report.graphql.metafileInputs} metafile inputs, ${report.graphql.bytesInOutput} bytes in output`,
);
console.info(
  `- clean build reproducibility: ${report.reproducibility.runtimeFilesMatch ? 'matched' : 'differs'}`,
);
console.info(`- JSON report: ${toPosix(relative(process.cwd(), reportPath))}`);

const problems = [];
if (report.runtimeFiles.length === 0) {
  problems.push('no runtime files were emitted');
}
if (!report.graphql.bundled) {
  const external = report.graphql.externalImports.join(', ') || 'no graphql inputs found';
  problems.push(`graphql is not bundled: ${external}`);
}
if (!report.reproducibility.runtimeFilesMatch) {
  problems.push(`clean builds differ: ${JSON.stringify(report.reproducibility.differences)}`);
}
for (const problem of problems) {
  console.error(problem);
}
if (problems.length > 0) {
  process.exitCode = 1;
}
