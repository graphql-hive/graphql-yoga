import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import { createRequire } from 'node:module';
import * as path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import monacoEditorPlugin from 'vite-plugin-monaco-editor-esm';

const pnpmStoreDir = execSync('pnpm store path').toString('utf-8').trim();

// monaco-editor's package.json "exports" map only publishes deep paths under esm/vs/
// (e.g. "./*.js" -> "./esm/vs/*.js"), but @graphiql/react imports several monaco-editor
// internals without that prefix and/or without a ".js" extension (e.g.
// "monaco-editor/base/common/uri.js", "monaco-editor/languages/features/json/register").
// Node's own resolver re-applies the exports map correctly, but Vite/Rollup's resolver
// doesn't for these shapes, and fails outright. Resolve the real file on disk ourselves.
//
// monaco-editor and monaco-graphql are only transitive dependencies (of @graphiql/react),
// so resolve them from @graphiql/react's own scope rather than this config file's.
// (Using __filename rather than import.meta.url, and avoiding a local `require` binding,
// so this file still type-checks under the repo's CommonJS tsgo pass.)
const requireFromConfig = createRequire(__filename);
const requireFromGraphiqlReact = createRequire(
  requireFromConfig.resolve('@graphiql/react/package.json'),
);
// "monaco-editor"/"monaco-graphql" themselves resolve through the exports map fine; walk
// up from their real entry files to get the package roots without touching the exports
// map for arbitrary deep subpaths.
const monacoEditorRoot = path.resolve(
  path.dirname(requireFromGraphiqlReact.resolve('monaco-editor')),
  '..',
  '..',
);
const monacoGraphqlRoot = path.resolve(
  path.dirname(requireFromGraphiqlReact.resolve('monaco-graphql')),
  '..',
);

function fixMonacoEditorDeepImports(): Plugin {
  return {
    name: 'fix-monaco-editor-deep-imports',
    resolveId(source) {
      const match = /^monaco-editor\/(?!esm\/vs\/|min\/vs\/)(.+)$/.exec(source);
      const subpath = match?.[1];
      if (!subpath) return null;

      const candidates = [subpath, `${subpath}.js`];
      for (const candidate of candidates) {
        const resolved = path.join(monacoEditorRoot, 'esm', 'vs', candidate);
        if (fs.existsSync(resolved)) return resolved;
      }
      return null;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  cacheDir: path.join(pnpmStoreDir, '.vite'),
  plugins: [
    fixMonacoEditorDeepImports(),
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore - no types
    import('@vitejs/plugin-react').then(m =>
      (m.default || m)({
        // fastRefresh: false,
      }),
    ),
    monacoEditorPlugin({
      // Passed as absolute paths via customWorkers (instead of languageWorkers' bare
      // specifiers) so the plugin's own broken bare-specifier resolution never runs -
      // see fixMonacoEditorDeepImports above for why that resolution fails.
      languageWorkers: [],
      customWorkers: [
        {
          // No ".js" suffix here: the plugin derives the output filename by stripping a
          // trailing "js" from the entry's basename, so an entry already ending in
          // ".worker.js" produces "editor.worker..bundle.js" (double dot) instead of
          // the "editor.worker.bundle.js" that packages/render-graphiql expects.
          label: 'editorWorkerService',
          entry: path.join(monacoEditorRoot, 'esm', 'vs', 'editor', 'editor.worker'),
        },
        {
          label: 'json',
          entry: path.join(monacoEditorRoot, 'esm', 'vs', 'language', 'json', 'json.worker'),
        },
        {
          // Keep the ".js" suffix here: render-graphiql already expects the resulting
          // double-dot "graphql.worker..bundle.js" filename.
          label: 'graphql',
          entry: path.join(monacoGraphqlRoot, 'esm', 'graphql.worker.js'),
        },
      ],
    }),
  ],
  server: {
    port: 4001,
    proxy: {
      '/graphql': 'http://localhost:4000/graphql',
    },
  },
  define:
    // Having this environment variable set in development will break the dev server
    process.env['BUILD'] === 'true'
      ? {
          'process.env.NODE_ENV': '"production"',
        }
      : undefined,
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src', 'bundle.tsx'),
      name: 'YogaGraphiQL',
      fileName: format => `yoga-graphiql.${format}.js`,
    },
    rollupOptions: {
      output: {
        /** prevent code-splitting */
        inlineDynamicImports: false,
        manualChunks: () => '_.js',
      },
    },
  },
});
