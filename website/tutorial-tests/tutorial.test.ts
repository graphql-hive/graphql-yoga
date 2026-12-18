/**
 * Follows the GraphQL Yoga tutorial (website/content/tutorial) from an empty directory to the last
 * chapter: it runs the commands of the tutorial, writes the code of the tutorial to disk, starts the
 * server and sends the GraphQL operations of the tutorial, comparing the responses with the samples
 * in the tutorial. See README.md in this directory.
 */
import { deepStrictEqual, equal, match, ok, throws } from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import {
  assertResponse,
  graphql,
  normalize as normalizeResult,
  runOperation,
  shape,
  subscribe,
} from './lib/graphql.ts';
import { Chapter, TUTORIAL_DIR } from './lib/mdx.ts';
import { GRAPHQL_URL, Project, withPort, type Server } from './lib/project.ts';

const keep = !!process.env['TUTORIAL_TEST_DIR'];
const root = process.env['TUTORIAL_TEST_DIR'] ?? mkdtempSync(join(tmpdir(), 'yoga-tutorial-'));
const project = new Project(join(root, 'hackernews-node-ts'));
// eslint-disable-next-line no-console -- tells where to find the project when a step fails
console.log(`tutorial project directory: ${project.dir}`);

after(() => {
  if (!keep) rmSync(root, { recursive: true, force: true });
});

let failed: string | null = null;
let server: Server | null = null;

/** Each chapter builds on the previous ones, so the first failure skips the rest. */
function chapter(name: string, fn: (ch: Chapter) => Promise<void> | void) {
  test(name, async t => {
    if (failed) {
      t.skip(`${failed} failed`);
      return;
    }
    const ch = new Chapter(name);
    try {
      await fn(ch);
      ch.assertAllBlocksHandled();
      // "Make sure to run that after each step": the code of the tutorial is formatted already
      (name.startsWith('advanced/') ? advanced : project).run('npx prettier . --check');
    } catch (e) {
      failed = name;
      throw e;
    } finally {
      await server?.stop();
      server = null;
    }
  });
}

async function startServer(script: 'start' | 'dev', p = project) {
  await server?.stop();
  server = await p.startServer(script);
}

chapter('basic/01-project-setup', ch => {
  rmSync(project.dir, { recursive: true, force: true });
  project.runBlock(ch, ch.find({ includes: 'mkdir hackernews-node-ts' }), { cwd: root });
  project.runBlock(ch, ch.find({ includes: 'npm i -D --save-exact typescript' }));
  project.runBlock(ch, ch.find({ includes: 'npx tsc --init' }));
  project.writeBlock(ch, ch.find({ title: 'tsconfig.json' }));

  // "replace the `scripts` section in your `package.json` file with the following"
  const sample = JSON.parse(ch.get({ title: 'package.json' }).code);
  const pkg = JSON.parse(project.read('package.json'));
  pkg.scripts = sample.scripts;
  project.write('package.json', JSON.stringify(pkg, null, 2) + '\n');
  // the versions shown in the sample have to be the ones the install command above pins
  deepStrictEqual(pkg.devDependencies, sample.devDependencies);

  project.writeBlock(ch, ch.find({ title: 'src/main.ts' }));
  ch.skip({ includes: 'npm run dev' }, 'watch mode never exits, `npm run start` is run instead');
  const { stdout } = project.run('npm run --silent start');
  equal(stdout.trim(), ch.get({ lang: 'text', includes: 'Hello World!' }).code.trim());

  project.runBlock(ch, ch.find({ includes: 'npm i -D --save-exact prettier' }));
  project.writeBlock(ch, ch.find({ title: '.prettierrc.json' }));
  project.runBlock(ch, ch.find({ includes: 'npx prettier . --write' }));
});

chapter('basic/02-getting-started', ch => {
  project.runBlock(ch, ch.find({ includes: 'graphql@' }));
  // the schema is built up in three steps, each one a complete file
  for (const nth of [0, 1, 2]) {
    project.writeBlock(ch, ch.find({ title: 'src/schema.ts', nth }));
    project.typecheck();
  }
  project.writeBlock(ch, ch.find({ title: 'src/main.ts' }));
  project.typecheck();
  const { stdout } = project.run('npm run --silent start');
  equal(stdout.trim(), ch.get({ lang: 'text', includes: 'null prototype' }).code.trim());

  ch.skip(
    { lang: 'graphql', includes: 'query {\n  hello' },
    'the same query is run by src/main.ts',
  );
  ch.skip({ lang: 'json', includes: '"kind": "Document"' }, 'illustrates the AST of the query');
  for (const nth of [0, 1]) {
    ch.skip(
      { lang: 'graphql', includes: 'type Query', nth },
      'schema examples not used by the project',
    );
  }
  ch.skip(
    { lang: 'graphql', includes: 'Query for all users' },
    'example operations of the schema examples',
  );
});

chapter('basic/03-graphql-server', async ch => {
  project.writeBlock(ch, ch.find({ title: 'src/main.ts' }));
  project.typecheck();
  ch.skip({ includes: 'npm run dev' }, 'the test starts the server itself');

  await startServer('dev');
  const [first, second] = [ch.find({ lang: 'json', nth: 0 }), ch.find({ lang: 'json', nth: 1 })];
  await runOperation(ch, ch.find({ lang: 'graphql', includes: 'hello' }), first);
  const curl = project.runBlock(ch, ch.find({ includes: 'curl -X POST' }));
  assertResponse(ch, second!, JSON.parse(curl.stdout));
});

chapter('basic/04-a-simple-query', async ch => {
  project.writeSolution(ch, 'src/schema.ts', 'basic/04/schema.ts', [
    ch.find({ title: 'src/schema.ts', nth: 0 }),
    ch.find({ title: 'src/schema.ts', nth: 1 }),
  ]);
  project.typecheck();

  await startServer('dev');
  await runOperation(
    ch,
    ch.find({ lang: 'graphql', nth: 0 }),
    ch.find({ lang: 'json', includes: 'link-0' }),
  );
  ch.skip({ lang: 'graphql', nth: 1 }, 'the same operation as above, used to explain resolvers');
  ch.skip({ lang: 'js' }, 'an excerpt of the resolvers above');
});

chapter('basic/05-a-simple-mutation', async ch => {
  project.writeSolution(ch, 'src/schema.ts', 'basic/05/schema.ts', [
    ch.find({ title: 'src/schema.ts', nth: 0 }),
    ch.find({ title: 'src/schema.ts', nth: 1 }),
  ]);
  project.typecheck();

  await startServer('dev');
  await runOperation(ch, ch.find({ lang: 'graphql' }), ch.find({ lang: 'json' }));
  // "the following IDs for created links will be `link-2`, `link-3`, and so forth"
  const next = await graphql('mutation { postLink(url: "a", description: "b") { id } }');
  deepStrictEqual(next, { data: { postLink: { id: 'link-2' } } });
  const feed = await graphql('{ feed { id } }');
  deepStrictEqual(feed, {
    data: { feed: [{ id: 'link-0' }, { id: 'link-1' }, { id: 'link-2' }] },
  });

  // "once you kill and restart the server, you'll notice that the previously added links are now gone"
  await startServer('dev');
  deepStrictEqual(await graphql('{ feed { id } }'), { data: { feed: [{ id: 'link-0' }] } });
});

chapter('basic/06-adding-a-database', ch => {
  project.runBlock(ch, ch.find({ includes: 'npm i -D --save-exact prisma@' }));
  project.runBlock(ch, ch.find({ includes: 'npx prisma init' }));
  // the tutorial names the files `prisma init` creates, and then replaces the config
  for (const file of ['prisma/schema.prisma', '.env', '.gitignore']) {
    ok(project.exists(file), `prisma init did not create ${file}`);
  }
  const config = ch.find({ lang: 'ts', title: /config\.ts$/ });
  ok(project.exists(config.title!), `prisma init did not create ${config.title}`);
  project.writeBlock(ch, config);
  project.runBlock(ch, ch.find({ lang: 'sh', includes: 'rm .env' }));
  project.writeBlock(ch, ch.find({ title: 'prisma/schema.prisma' }));

  // "You will get a prompt asking you to provide a name for the migration. Let's name it init"
  project.runBlock(ch, ch.find({ lang: 'sh', includes: 'npx prisma migrate dev' }), {
    amend: { 'npx prisma migrate dev': 'npx prisma migrate dev --name init' },
  });
  ok(project.exists('dev.db'), 'the database was not created in the project root');
  match(
    project.read(
      `prisma/migrations/${project.run('ls prisma/migrations').stdout.split('\n')[0]}/migration.sql`,
    ),
    /CREATE TABLE "Link"/,
  );
  project.runBlock(ch, ch.find({ lang: 'sh', includes: 'npx prisma generate' }));

  // "which is why `prisma init` added the `src/generated/prisma` directory to your `.gitignore`"
  match(project.read('.gitignore'), /^\/src\/generated\/prisma$/m);

  project.writeBlock(ch, ch.find({ title: 'src/script.ts' }));
  const run = ch.find({ includes: 'npx tsx src/script.ts' });
  // "we got an empty array back since the database is empty"
  equal(project.runBlock(ch, run).stdout.trim(), '[]');
  project.writeSolution(ch, 'src/script.ts', 'basic/06/script.ts', [
    ch.find({ lang: 'ts', includes: 'prisma.link.create' }),
  ]);
  const { stdout } = project.run(run.code);
  match(stdout, /description: 'Fullstack tutorial for GraphQL'/);
  match(stdout, /id: 1,/);
  project.typecheck();
});

chapter('basic/07-connecting-server-and-database', async ch => {
  project.writeBlock(ch, ch.find({ title: 'src/context.ts', nth: 0 }));
  project.writeBlock(ch, ch.find({ title: 'src/main.ts' }));
  project.typecheck();
  project.writeBlock(ch, ch.find({ title: 'src/context.ts', nth: 1 }));
  project.writeSolution(ch, 'src/schema.ts', 'basic/07/schema.ts', [
    ch.find({ title: 'src/schema.ts', nth: 0 }),
    ch.find({ title: 'src/schema.ts', nth: 1 }),
    ch.find({ title: 'src/schema.ts', nth: 2 }),
  ]);
  ch.skip({ lang: 'ts', includes: 'const links: Link[]' }, 'shows the code to remove');
  project.typecheck();

  await startServer('dev');
  const feed = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'feed' }));
  deepStrictEqual(feed.data, {
    feed: [{ id: '1', url: 'www.howtographql.com', description: 'Fullstack tutorial for GraphQL' }],
  });
  const post = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'postLink' }));
  deepStrictEqual(post.data, { postLink: { id: '2' } });
  // "if you restart the server, the `feed` query will keep returning the same links"
  await startServer('dev');
  deepStrictEqual(await graphql('{ feed { id } }'), { data: { feed: [{ id: '1' }, { id: '2' }] } });
  await server?.stop();

  const studio = ch.get({ lang: 'sh', includes: 'npx prisma studio' });
  const url = /running on\s+`(http:\/\/localhost:\d+)`/.exec(
    readFileSync(join(TUTORIAL_DIR, `${ch.name}.mdx`), 'utf8'),
  )?.[1];
  ok(url, 'the URL Prisma Studio runs on is not mentioned in the tutorial anymore');
  const studioServer = await project.startBackground(`${studio.code.trim()} --browser none`, url);
  try {
    const res = await fetch(url);
    equal(res.status, 200);
  } finally {
    await studioServer.stop();
  }
});

chapter('basic/08-graph-relations', async ch => {
  project.writeSolution(ch, 'prisma/schema.prisma', 'basic/08/schema.prisma', [
    ch.find({ title: 'prisma/schema.prisma' }),
  ]);
  ch.skip({ lang: 'Prisma' }, 'shows a syntax Prisma does not support');
  project.runBlock(ch, ch.find({ includes: 'npx prisma migrate dev' }));
  project.writeSolution(ch, 'src/schema.ts', 'basic/08/schema.ts', [
    ch.find({ lang: 'graphql', includes: 'postCommentOnLink(linkId: ID!' }),
    ch.find({ lang: 'graphql', includes: 'comments: [Comment!]!' }),
    ch.find({ title: 'src/schema.ts', includes: 'comment.create' }),
    ch.find({ title: 'src/schema.ts', includes: 'comment.findUnique' }),
    ch.find({ title: 'src/schema.ts', includes: 'comment.findMany' }),
  ]);
  ch.skip(
    { lang: 'ts', includes: 'GraphQLContext\n    ) {}' },
    'an empty resolver, filled in below',
  );
  ch.skip(
    { title: 'src/schema.ts', includes: 'GraphQLContext) {}' },
    'an empty resolver, filled in below',
  );
  project.typecheck();

  await startServer('dev');
  const ops = ch.blocks.filter(
    b => b.lang === 'graphql' && /^(query|mutation) /.test(b.code) && !b.code.includes('link {'),
  );
  const responses = ch.blocks.filter(b => b.lang === 'json');
  equal(ops.length, 5);
  equal(responses.length, 5);
  const results = [];
  for (const [i, op] of ops.entries()) {
    results.push(await runOperation(ch, op, responses[i], { prefixArrays: true }));
  }
  // the error the tutorial analyzes is the one Prisma returns
  const text = ch.get({ lang: 'text', includes: 'Invalid' });
  const originalError = results[1]!.errors![0]!.extensions!.originalError!.message;
  for (const line of text.code.split('\n').filter(Boolean)) {
    ok(
      originalError.includes(line.trim()),
      `"${line}" is not part of the error:\n${originalError}`,
    );
  }

  // the optional exercise and its solution; chapter 9 continues without it
  await server?.stop();
  project.writeSolution(ch, 'src/schema.ts', 'basic/08/schema-exercise.ts', [
    ch.find({ lang: 'graphql', includes: 'type Query {\n  link(id: ID!): Link' }),
    ch.find({ lang: 'graphql', includes: 'comment(id: ID!): Comment\n  link(id: ID!): Link' }),
    ch.find({ title: 'src/schema.ts', includes: 'findUniqueOrThrow' }),
  ]);
  project.typecheck();
  await startServer('dev');
  const exercise = await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'link {\n      url' }),
  );
  deepStrictEqual(exercise.data, {
    comment: {
      body: 'This is my first comment!',
      link: { url: 'www.howtographql.com', comments: [{ body: 'This is my first comment!' }] },
    },
  });
  deepStrictEqual(await graphql('{ link(id: "2") { id } missing: link(id: "999") { id } }'), {
    data: { link: { id: '2' }, missing: null },
  });
});

chapter('basic/09-error-handling', async ch => {
  const ops = ch.blocks.filter(b => b.lang === 'graphql');
  const responses = ch.blocks.filter(b => b.lang === 'json');
  equal(ops.length, 6);
  equal(responses.length, 6);
  const step = (i: number) => runOperation(ch, ops[i]!, responses[i]);

  // the resolver from the previous chapter, in development mode
  project.writeSolution(ch, 'src/schema.ts', 'basic/08/schema.ts', [
    ch.find({ title: 'src/schema.ts', nth: 0 }),
  ]);
  await startServer('dev');
  await step(0);

  // "Start the GraphQL server using the `npm run start` script"
  ch.use(ch.find({ lang: 'sh', includes: 'npm run start' }));
  await startServer('start');
  await step(1);

  project.writeSolution(ch, 'src/schema.ts', 'basic/09/schema-catch.ts', [
    ch.find({ title: 'src/schema.ts', includes: 'PrismaClientKnownRequestError && err.code' }),
  ]);
  project.typecheck();
  // "Restart the server using `npm run dev`"
  await startServer('dev');
  await step(2);
  await step(3);
  const nan = await step(4);
  // "Let's analyze the error message", an excerpt of the error above
  const excerpt = ch.get({ lang: '', includes: 'Invalid `.create()` invocation' });
  const message = nan.errors![0]!.extensions!.originalError!.message;
  for (const line of excerpt.code.split('\n').slice(1).filter(Boolean)) {
    ok(message.includes(line.trim()), `"${line}" is not part of the error:\n${message}`);
  }

  project.writeSolution(ch, 'src/schema.ts', 'basic/09/schema.ts', [
    ch.find({ title: 'src/schema.ts', includes: 'parseIntSafe' }),
  ]);
  project.typecheck();
  await startServer('dev');
  await step(5);
});

chapter('basic/10-filtering-and-pagination', async ch => {
  project.writeSolution(ch, 'src/schema.ts', 'basic/10/schema-filter.ts', [
    ch.find({ lang: 'graphql', title: 'src/schema.ts' }),
    ch.find({ title: 'src/schema.ts', includes: 'args: { filterNeedle?: string }' }),
  ]);
  project.typecheck();
  await startServer('dev');
  const filtered = await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'filterNeedle: "QL"' }),
  );
  // only the link of chapter 6 has "QL" in its url or description
  deepStrictEqual(
    (filtered.data as { feed: { id: string }[] }).feed.map(l => l.id),
    ['1'],
  );

  project.writeSolution(ch, 'src/schema.ts', 'basic/10/schema-pagination.ts', [
    ch.find({ lang: 'graphql', title: undefined, includes: 'skip: Int, take: Int' }),
    ch.find({ title: 'src/schema.ts', includes: 'take: args.take' }),
  ]);
  project.typecheck();
  await startServer('dev');
  // "returns the second `Link` from the list"
  const page = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'take: 1, skip: 1' }));
  deepStrictEqual(
    (page.data as { feed: { id: string }[] }).feed.map(l => l.id),
    ['2'],
  );

  project.writeSolution(ch, 'src/schema.ts', 'basic/10/schema.ts', [
    ch.find({ title: 'src/schema.ts', includes: 'applyTakeConstraints' }),
  ]);
  project.typecheck();
  await startServer('dev');
  await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'take: -1' }),
    ch.find({ lang: 'json' }),
  );
});

/** The advanced chapters build on the single `src/schema.ts` of chapter 10, not on chapter 11. */
const advanced = new Project(join(root, 'hackernews-node-ts-advanced'));

chapter('basic/11-setting-up-graphql-code-generator', async ch => {
  rmSync(advanced.dir, { recursive: true, force: true });
  cpSync(project.dir, advanced.dir, { recursive: true, verbatimSymlinks: true });

  project.runBlock(ch, ch.find({ includes: 'npm i -D --save-exact @graphql-codegen/cli' }));
  project.writeBlock(ch, ch.find({ title: 'src/schema/base/schema.graphql' }));
  project.writeBlock(ch, ch.find({ title: 'codegen.ts' }));
  const codegen = ch.find({ lang: 'sh', includes: 'npx graphql-codegen' });
  project.runBlock(ch, codegen);

  // "You will see a new folder `src/schema` created with the following files"
  const mdx = readFileSync(join(TUTORIAL_DIR, `${ch.name}.mdx`), 'utf8');
  const tree = mdx.slice(mdx.indexOf('<FileTree>'), mdx.indexOf('</FileTree>'));
  const folders: string[] = [];
  let files = 0;
  for (const [, tag, name] of tree.matchAll(/<(\/?FileTree\.\w+)(?:[^>]*name="([^"]+)")?/g)) {
    if (tag === 'FileTree.Folder') folders.push(name!);
    else if (tag === '/FileTree.Folder') folders.pop();
    else if (tag === 'FileTree.File') {
      files++;
      const file = [...folders, name].join('/');
      ok(project.exists(file), `codegen did not generate ${file}`);
    }
  }
  equal(files, 10);

  const feed = 'src/schema/base/resolvers/Query/feed.ts';
  project.assertGenerated(ch, ch.find({ title: feed, nth: 0 }), feed);
  project.writeSolution(ch, feed, 'basic/11/resolvers/Query/feed.ts', [
    ch.find({ title: feed, nth: 1 }),
  ]);
  ch.skip({ lang: 'ts', meta: 'twoslash' }, 'illustrates a type error');
  ch.skip({ title: 'src/schema.ts (previously)' }, 'the implementation of the previous chapters');

  const mappers = 'src/schema/base/schema.mappers.ts';
  project.writeBlock(ch, ch.find({ title: mappers, nth: 0 }));
  project.run(codegen.code);
  const link = 'src/schema/base/resolvers/Link.ts';
  project.assertGenerated(ch, ch.find({ title: link, nth: 0 }), link);
  project.writeBlock(ch, ch.find({ title: link, nth: 1 }));

  // "create an empty file `src/schema/base/resolvers/Comment.ts`, then run `npx graphql-codegen`"
  const comment = 'src/schema/base/resolvers/Comment.ts';
  project.write(comment, '');
  project.run(codegen.code);
  project.assertGenerated(ch, ch.find({ title: comment, nth: 0 }), comment);

  // "Migrate the remaining resolvers": until then, the empty generated resolvers fail the type check
  throws(() => project.typecheck(), /resolvers\/Query\/info\.ts/);
  project.writeBlock(ch, ch.find({ title: mappers, nth: 1 }));
  project.run(codegen.code);
  project.assertGenerated(ch, ch.find({ title: comment, nth: 1 }), comment);
  project.writeBlock(ch, ch.find({ title: comment, nth: 2 }));
  for (const file of [
    'Query/info.ts',
    'Query/comment.ts',
    'Mutation/postLink.ts',
    'Mutation/postCommentOnLink.ts',
  ]) {
    project.writeBlock(ch, ch.find({ title: `src/schema/base/resolvers/${file}` }));
  }
  project.run(codegen.code);
  // "`npx tsc` now checks your project without errors"
  project.typecheck();

  project.writeBlock(ch, ch.find({ title: 'src/schema.ts' }));

  // "To ignore these generated files, add them to your tools' ignore file"
  const ignore = ch.get({ lang: 'sh', includes: '.gitignore' });
  for (const [, file, pattern] of ignore.code.matchAll(/^# (\S+)\n(.+)$/gm)) {
    project.write(file!, (project.exists(file!) ? project.read(file!) : '') + `${pattern}\n`);
  }

  project.typecheck();

  // the server behaves as it did before the migration
  await startServer('dev');
  deepStrictEqual(await graphql('{ info feed(take: 2) { id comments { id body } } }'), {
    data: {
      info: 'This is the API of a Hackernews Clone',
      feed: [
        { id: '1', comments: [{ id: '1', body: 'This is my first comment!' }] },
        { id: '2', comments: [] },
      ],
    },
  });
  const posted = await graphql(
    'mutation { postLink(url: "www.the-guild.dev", description: "The Guild") { id } }',
  );
  deepStrictEqual(posted, { data: { postLink: { id: '3' } } });
  const commented = await graphql(
    'mutation { postCommentOnLink(linkId: "3", body: "Codegen!") { id body createdAt } }',
  );
  deepStrictEqual(normalizeResult(commented), {
    data: { postCommentOnLink: { id: '2', body: 'Codegen!', createdAt: '<timestamp>' } },
  });
  deepStrictEqual(
    await graphql('mutation { postCommentOnLink(linkId: "uuuuuu", body: "x") { id } }'),
    {
      errors: [
        {
          message: "Cannot post comment on non-existing link with id 'uuuuuu'.",
          locations: [{ line: 1, column: 12 }],
          path: ['postCommentOnLink'],
        },
      ],
      data: null,
    },
  );
  deepStrictEqual(await graphql('{ feed(take: 100) { id } }'), {
    errors: [
      {
        message: "'take' argument value '100' is outside the valid range of '1' to '50'.",
        locations: [{ line: 1, column: 3 }],
        path: ['feed'],
      },
    ],
    data: null,
  });
});

chapter('advanced/01-authentication', async ch => {
  const p = advanced;
  p.writeSolution(ch, 'prisma/schema.prisma', 'advanced/01/schema.prisma', [
    ch.find({ title: 'prisma/schema.prisma' }),
  ]);
  p.runBlock(ch, ch.find({ includes: 'npx prisma migrate dev' }));
  p.runBlock(ch, ch.find({ includes: 'npm i --save-exact jsonwebtoken' }));
  p.runBlock(ch, ch.find({ includes: 'npm i -D --save-exact @types/jsonwebtoken' }));
  p.writeBlock(ch, ch.find({ title: 'src/auth.ts', nth: 0 }));
  p.writeSolution(ch, 'src/schema.ts', 'advanced/01/schema-signup.ts', [
    ch.find({ lang: 'graphql', includes: 'type AuthPayload' }),
    ch.find({ lang: 'graphql', includes: 'postedBy: User' }),
    ch.find({ title: 'src/schema.ts', includes: 'async signup(' }),
  ]);
  p.typecheck();
  await startServer('dev', p);
  const user = { id: '1', name: 'Dotan Simha', email: 'test@mail.com' };
  const signup = await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'signup(email: "test@mail.com"' }),
  );
  deepStrictEqual(normalizeResult(signup.data), { signup: { token: '<jwt>', user } });

  p.writeSolution(ch, 'src/schema.ts', 'advanced/01/schema.ts', [
    ch.find({ lang: 'ts', includes: 'async login(' }),
    ch.find({ lang: 'graphql', includes: 'me: User!' }),
    ch.find({ lang: 'ts', includes: 'me(parent' }),
    ch.find({ title: 'src/schema.ts', includes: 'postedBy: { connect' }),
    ch.find({ title: 'src/schema.ts', includes: 'postedBy(parent' }),
    ch.find({ title: 'src/schema.ts', includes: '.links()' }),
  ]);
  p.writeBlock(ch, ch.find({ title: 'src/auth.ts', nth: 1 }));
  p.writeBlock(ch, ch.find({ title: 'src/context.ts' }));
  p.typecheck();
  await startServer('dev', p);

  const login = await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'login(email: "test@mail.com"' }),
  );
  deepStrictEqual(normalizeResult(login.data), { login: { token: '<jwt>', user } });
  const token = (login.data as { login: { token: string } }).login.token;

  // "under the `HEADERS` section of GraphiQL, add your authentication token"
  const headers = JSON.parse(ch.get({ lang: 'json', includes: 'Authorization' }).code);
  deepStrictEqual(headers, { Authorization: 'Bearer YOUR_TOKEN_HERE' });
  ch.skip({ lang: 'text', includes: 'Authorization' }, 'the same header as above');
  const me = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'me {' }), undefined, {
    token,
  });
  deepStrictEqual(me.data, { me: { id: '1', name: 'Dotan Simha' } });

  const unauthenticated = await graphql('mutation { postLink(url: "a", description: "b") { id } }');
  equal(unauthenticated.errors?.[0]?.message, 'Unauthenticated!');
  // an invalid token is handled like a missing one
  const invalid = await graphql('{ me { id } }', { token: 'not-a-jwt' });
  equal(invalid.errors?.[0]?.message, 'Unauthenticated!');
  const wrongPassword = await graphql(
    'mutation { login(email: "test@mail.com", password: "wrong") { token } }',
  );
  equal(wrongPassword.errors?.[0]?.message, 'Invalid password');
  const post = await runOperation(
    ch,
    ch.find({ lang: 'graphql', includes: 'postLink(url: "www.graphqlconf.org"' }),
    undefined,
    {
      token,
    },
  );
  deepStrictEqual(post.data, { postLink: { id: '3' } });

  const feed = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'postedBy {' }));
  deepStrictEqual(
    (feed.data as { feed: { id: string; postedBy: unknown }[] }).feed.map(l => [l.id, l.postedBy]),
    [
      ['1', null],
      ['2', null],
      ['3', { id: '1', name: 'Dotan Simha' }],
    ],
  );
  const links = await graphql('{ me { links { id } } }', { token });
  deepStrictEqual(links.data, { me: { links: [{ id: '3' }] } });
});

chapter('advanced/02-subscriptions', async ch => {
  const p = advanced;
  p.writeBlock(ch, ch.find({ title: 'src/pubsub.ts', nth: 0 }));
  p.writeBlock(ch, ch.find({ title: 'src/context.ts' }));
  p.writeBlock(ch, ch.find({ title: 'src/pubsub.ts', nth: 1 }));
  p.writeSolution(ch, 'src/schema.ts', 'advanced/02/schema-newlink.ts', [
    ch.find({ lang: 'graphql', includes: 'type Subscription {\n  newLink: Link!\n}' }),
    ch.find({ title: 'src/schema.ts', includes: "subscribe('newLink')" }),
    ch.find({ title: 'src/schema.ts', includes: "publish('newLink'" }),
  ]);
  p.typecheck();
  await startServer('dev', p);
  const { data } = await graphql(
    'mutation { login(email: "test@mail.com", password: "123456") { token } }',
  );
  const token = (data as { login: { token: string } }).login.token;

  // the subscription of the tutorial, sent like the `curl` command of the tutorial does
  const operation = ch.get({ lang: 'graphql', includes: 'newLink {' });
  const curl = ch.get({ lang: 'sh', includes: 'curl -N', nth: 0 });
  const url = /(http:\/\/localhost:4000\/graphql\?query=\S+)/.exec(curl.code)![1]!;
  equal(decodeURIComponent(new URL(url).searchParams.get('query')!).trim(), operation.code.trim());
  const sub = await subscribe(withPort(url));
  try {
    const post = await runOperation(
      ch,
      ch.find({ lang: 'graphql', includes: 'postLink(url: "www.graphqlweekly.com"' }),
      undefined,
      { token },
    );
    const event = await sub.next();
    deepStrictEqual(event, {
      data: {
        newLink: {
          id: (post.data as { postLink: { id: string } }).postLink.id,
          url: 'www.graphqlweekly.com',
          description: 'Just testing this new real-time thing',
          postedBy: { id: '1', name: 'Dotan Simha', email: 'test@mail.com' },
        },
      },
    });
    // the output of `curl` in the tutorial has the same shape
    const output = ch.get({ lang: 'sh', includes: '$ curl' });
    const sample = JSON.parse(/^data: (.+)$/m.exec(output.code)![1]!);
    deepStrictEqual(shape(event), shape(sample));
  } finally {
    sub.close();
  }

  p.writeSolution(ch, 'prisma/schema.prisma', 'advanced/02/schema.prisma', [
    ch.find({ title: 'prisma/schema.prisma' }),
  ]);
  p.runBlock(ch, ch.find({ includes: 'npx prisma migrate dev' }));
  p.writeSolution(ch, 'src/schema.ts', 'advanced/02/schema.ts', [
    ch.find({ lang: 'graphql', includes: 'vote(linkId: ID!): Vote' }),
    ch.find({ lang: 'graphql', includes: 'type Vote {' }),
    ch.find({ lang: 'graphql', includes: 'votes: [Vote!]!' }),
    ch.find({ title: 'src/schema.ts', includes: 'async vote(' }),
    ch.find({ title: 'src/schema.ts', includes: '.votes()' }),
    ch.find({ title: 'src/schema.ts', includes: 'link: (parent: Vote' }),
    ch.find({ lang: 'graphql', includes: 'newVote: Vote!' }),
    ch.find({ title: 'src/schema.ts', includes: "subscribe('newVote')" }),
  ]);
  p.writeBlock(ch, ch.find({ title: 'src/pubsub.ts', nth: 2 }));
  p.typecheck();
  await startServer('dev', p);

  const voteSub = await subscribe(
    `${GRAPHQL_URL}?query=${encodeURIComponent(ch.get({ lang: 'graphql', includes: 'newVote {' }).code)}`,
  );
  try {
    // "replace the `__LINK_ID__` placeholder with the `id` of an actual `Link`"
    const voteOp = ch.use(ch.find({ lang: 'graphql', includes: '__LINK_ID__' }));
    const vote = await graphql(voteOp.code.replace('__LINK_ID__', '1'), { token });
    const voted = {
      link: { url: 'www.howtographql.com', description: 'Fullstack tutorial for GraphQL' },
      user: { name: 'Dotan Simha', email: 'test@mail.com' },
    };
    deepStrictEqual(vote, { data: { vote: voted } });
    deepStrictEqual(await voteSub.next(), { data: { newVote: { id: '1', ...voted } } });
  } finally {
    voteSub.close();
  }
  const again = await graphql('mutation { vote(linkId: "1") { id } }', { token });
  equal(again.errors?.[0]?.message, 'Already voted for link: 1');
  deepStrictEqual(await graphql('{ feed(take: 1) { votes { user { name } } } }'), {
    data: { feed: [{ votes: [{ user: { name: 'Dotan Simha' } }] }] },
  });
});

chapter('advanced/03-advanced-sorting', async ch => {
  const p = advanced;
  p.writeSolution(ch, 'src/schema.ts', 'advanced/03/schema.ts', [
    ch.find({ lang: 'graphql', includes: 'input LinkOrderByInput' }),
    ch.find({ lang: 'graphql', includes: 'orderBy: LinkOrderByInput' }),
    ch.find({ lang: 'ts', includes: 'orderBy: args.orderBy' }),
  ]);
  p.typecheck();
  await startServer('dev', p);
  const asc = await runOperation(ch, ch.find({ lang: 'graphql', includes: 'createdAt: asc' }));
  const ids = (asc.data as { feed: { id: string }[] }).feed.map(l => l.id);
  deepStrictEqual(ids, ['1', '2', '3', '4']);
  const desc = await graphql('{ feed(orderBy: { createdAt: desc }) { id } }');
  deepStrictEqual(
    (desc.data as { feed: { id: string }[] }).feed.map(l => l.id),
    [...ids].reverse(),
  );
});
