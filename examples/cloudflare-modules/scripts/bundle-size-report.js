import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const SOURCE_MAP_SUFFIX = '.map';

export function gzipSize(buffer) {
  return gzipSync(buffer, { level: 6 }).length;
}

export function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

export function packageVersion(rootDir, name) {
  const manifestPath = resolve(rootDir, 'node_modules', name, 'package.json');
  return JSON.parse(readFileSync(manifestPath, 'utf8')).version;
}

export function runtimeOutputPaths(metafile) {
  return Object.keys(metafile.outputs)
    .filter(output => !output.endsWith(SOURCE_MAP_SUFFIX))
    .sort();
}

export function summarizeRuntimeFiles({ rootDir, metafile }) {
  const runtimeFiles = runtimeOutputPaths(metafile).map(output => {
    const absolute = resolve(rootDir, output);
    const buffer = readFileSync(absolute);
    const listed = metafile.outputs[output].bytes;
    if (listed !== undefined && listed !== buffer.length) {
      throw new Error(`metafile bytes (${listed}) differ from ${output} (${buffer.length})`);
    }
    return {
      path: relative(rootDir, absolute).split(sep).join('/'),
      rawBytes: buffer.length,
      gzipBytes: gzipSize(buffer),
      sha256: sha256(buffer),
    };
  });
  return {
    runtimeFiles,
    totals: {
      files: runtimeFiles.length,
      rawBytes: runtimeFiles.reduce((total, file) => total + file.rawBytes, 0),
      gzipBytes: runtimeFiles.reduce((total, file) => total + file.gzipBytes, 0),
    },
  };
}

export function compareRuntimeFiles(first, second) {
  const remaining = new Map(first.map(file => [file.path, file]));
  const differences = [];
  for (const file of second) {
    const other = remaining.get(file.path);
    if (!other) {
      differences.push({ path: file.path, reason: 'only in second clean build' });
      continue;
    }
    remaining.delete(file.path);
    for (const key of ['rawBytes', 'gzipBytes', 'sha256']) {
      if (other[key] !== file[key]) {
        differences.push({ path: file.path, reason: `${key} differs` });
      }
    }
  }
  for (const path of remaining.keys()) {
    differences.push({ path, reason: 'only in first clean build' });
  }
  return { runtimeFilesMatch: differences.length === 0, differences };
}

function isInside(directory, candidate) {
  const path = relative(directory, candidate);
  return path !== '' && !path.startsWith('..') && !isAbsolute(path);
}

function realpathOrResolve(rootDir, path) {
  const absolute = resolve(rootDir, path);
  try {
    return realpathSync(absolute);
  } catch {
    return absolute;
  }
}

export function inspectGraphqlBundle({ rootDir, metafile }) {
  const packageDir = realpathSync(resolve(rootDir, 'node_modules/graphql'));
  let metafileInputs = 0;
  let bytesInOutput = 0;
  for (const output of runtimeOutputPaths(metafile)) {
    const inputs = metafile.outputs[output].inputs ?? {};
    for (const [input, details] of Object.entries(inputs)) {
      if (isInside(packageDir, realpathOrResolve(rootDir, input))) {
        metafileInputs += 1;
        bytesInOutput += details.bytesInOutput ?? 0;
      }
    }
  }

  const externalImports = new Set();
  const collectExternal = imports => {
    for (const entry of imports ?? []) {
      if (entry.external && (entry.path === 'graphql' || entry.path.startsWith('graphql/'))) {
        externalImports.add(entry.path);
      }
    }
  };
  for (const input of Object.values(metafile.inputs ?? {})) {
    collectExternal(input.imports);
  }
  for (const output of Object.values(metafile.outputs ?? {})) {
    collectExternal(output.imports);
  }

  return {
    version: packageVersion(rootDir, 'graphql'),
    bundled: metafileInputs > 0 && externalImports.size === 0,
    metafileInputs,
    bytesInOutput,
    externalImports: [...externalImports].sort(),
  };
}
