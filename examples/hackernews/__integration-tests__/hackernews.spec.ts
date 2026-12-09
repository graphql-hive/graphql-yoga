import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import path from 'node:path';
import { createYoga, YogaServerInstance } from 'graphql-yoga';
import type { GraphQLContext } from '../src/context';
import { schema } from '../src/schema';

const exampleDir = path.resolve(__dirname, '..');

function dropDatabase() {
  for (const suffix of ['', '-journal', '-wal', '-shm']) {
    rmSync(path.join(exampleDir, `dev.db${suffix}`), { force: true });
  }
}

describe('hackernews example integration', () => {
  const originalCwd = process.cwd();
  let yoga: YogaServerInstance<GraphQLContext, GraphQLContext>;
  let disconnect: () => Promise<void>;
  beforeAll(async () => {
    // the database URL `file:./dev.db` is relative to the working directory, both for the Prisma
    // CLI (see `prisma.config.ts`) and for the driver adapter in `src/context.ts`
    process.chdir(exampleDir);

    // migrate a fresh database through the Prisma CLI
    dropDatabase();
    execFileSync(
      process.execPath,
      [require.resolve('prisma/build/index.js'), 'migrate', 'deploy'],
      {
        cwd: exampleDir,
        stdio: 'pipe',
      },
    );

    const { createContext } = await import('../src/context');
    yoga = createYoga({ schema, context: createContext });

    // seed
    const { prisma } = await createContext();
    disconnect = () => prisma.$disconnect();
    await prisma.link.create({
      data: {
        url: 'https://www.prisma.io',
        description: 'Prisma replaces traditional ORMs',
      },
    });
  });

  afterAll(async () => {
    await disconnect?.();
    dropDatabase();
    process.chdir(originalCwd);
  });

  it('should get posts from feed', async () => {
    const response = await yoga.fetch('http://yoga/graphql?query={feed{url,description}}');

    const body = await response.json();
    expect(body).toMatchInlineSnapshot(`
      {
        "data": {
          "feed": [
            {
              "description": "Prisma replaces traditional ORMs",
              "url": "https://www.prisma.io",
            },
          ],
        },
      }
    `);
  });

  it('should create a new post', async () => {
    const response = await yoga.fetch('http://yoga/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        query: /* GraphQL */ `
          mutation createPost {
            postLink(
              url: "https://www.the-guild.dev/graphql/yoga-server"
              description: "Time to Relax with GraphQL Yoga"
            ) {
              url
              description
            }
          }
        `,
      }),
    });

    const body = await response.json();
    expect(body).toMatchInlineSnapshot(`
      {
        "data": {
          "postLink": {
            "description": "Time to Relax with GraphQL Yoga",
            "url": "https://www.the-guild.dev/graphql/yoga-server",
          },
        },
      }
    `);
  });

  it('should create a new comment on post', async () => {
    const response = await yoga.fetch('http://yoga/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        query: /* GraphQL */ `
          mutation CreateComment {
            postCommentOnLink(body: "Comment on post", linkId: "1") {
              body
              link {
                description
                id
                url
              }
            }
          }
        `,
      }),
    });

    const body = await response.json();
    expect(body).toMatchInlineSnapshot(`
      {
        "data": {
          "postCommentOnLink": {
            "body": "Comment on post",
            "link": {
              "description": "Prisma replaces traditional ORMs",
              "id": "1",
              "url": "https://www.prisma.io",
            },
          },
        },
      }
    `);
  });
});
