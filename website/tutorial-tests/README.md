# Tutorial tests

`tutorial.test.ts` follows the [GraphQL Yoga tutorial](../content/tutorial) the way a reader does,
from an empty directory to the last advanced chapter, and fails when a step of the tutorial does not
work anymore:

- the `sh` code blocks are run as they are written: `npm i` with the versions the tutorial pins,
  `prisma init`, `prisma migrate dev`, `graphql-codegen` and so on
- code blocks that show a complete file are written to disk as they are
- code blocks that show part of a file are checked against a complete version of that file in
  [`solutions`](./solutions): every line of the snippet has to be in the file, in the same order
- snippets that show generated code are compared with the code the tool generated
- after each step the project is type checked with `tsc --noEmit`
- the server is started with `npm run dev` or `npm run start`, as the tutorial says, and the GraphQL
  operations of the tutorial are sent to it. Where the tutorial shows the response, the response has
  to match it (timestamps, tokens and stack traces are ignored)

Every code block of every chapter has to be used by the test or skipped with a reason, so a new or
changed snippet fails the test until the test covers it.

The advanced chapters build on the single `src/schema.ts` of chapter 10, so the test copies the
project after chapter 10 and runs them in that copy.

## Running the tests

Node.js 22.18 or newer, npm and `curl` are required. The test installs the packages of the tutorial
from the npm registry, and needs ports 4000 (GraphQL server) and 51212 (Prisma Studio). When port
4000 is taken, set `TUTORIAL_TEST_PORT` to another port: the test then changes the port in the code
and the commands of the tutorial.

```sh
node --test --test-reporter=spec website/tutorial-tests/tutorial.test.ts
```

A run takes a few minutes. The project is created in a temporary directory that is removed
afterwards. To keep it, for example to look at a failure, set `TUTORIAL_TEST_DIR` to an empty
directory:

```sh
TUTORIAL_TEST_DIR=/tmp/yoga-tutorial node --test website/tutorial-tests/tutorial.test.ts
```

## Changing the tutorial

- When you change a snippet that shows part of a file, update the file in `solutions` the same way.
  The error message names both.
- When you add a code block, use it in `tutorial.test.ts` (`runBlock`, `writeBlock`,
  `writeSolution`, `runOperation`, ...) or skip it with `ch.skip(query, reason)`.
- When you update a dependency, update the version in the install command and anywhere else the
  tutorial shows it, such as the `package.json` sample of chapter 1. The test checks that they
  match.
