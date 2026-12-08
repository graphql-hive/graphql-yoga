import type { Express, Request as ExpressRequest, Response as ExpressResponse } from 'express';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { GraphQLSchema, printSchema } from 'graphql';
import {
  createYoga,
  filter,
  Logger as HiveLogger,
  pipe,
  YogaSchemaDefinition,
  YogaServerInstance,
  YogaServerOptions,
  type LogLevel,
} from 'graphql-yoga';
import { mergeSchemas } from '@graphql-tools/schema';
import { Injectable, Logger as NestLogger } from '@nestjs/common';
import { AbstractGraphQLDriver, GqlModuleOptions, GqlSubscriptionService } from '@nestjs/graphql';
import type { NodeRequest, NodeResponse, NodeRouter } from '@nestjs/platform-node';

/**
 * Creates a logger writing through Nest's own {@link NestLogger}, so that Yoga's logs are
 * formatted and transported like the rest of the application's.
 */
function createNestHiveLogger(context = 'YogaDriver'): HiveLogger {
  const nestLog = new NestLogger(context);
  return new HiveLogger({
    writers: [
      {
        write(level, attrs, msg) {
          switch (level) {
            case 'trace':
              nestLog.verbose(msg, attrs);
              break;
            case 'info':
              nestLog.log(msg, attrs);
              break;
            default:
              nestLog[level](msg, attrs);
          }
        },
      },
    ],
  });
}

export type YogaDriverPlatform = 'express' | 'fastify' | 'node';

export type YogaDriverServerContext<Platform extends YogaDriverPlatform> =
  Platform extends 'fastify'
    ? {
        req: FastifyRequest;
        reply: FastifyReply;
      }
    : Platform extends 'node'
      ? {
          req: NodeRequest;
          res: NodeResponse;
        }
      : {
          req: ExpressRequest;
          res: ExpressResponse;
        };

export type YogaDriverServerOptions<Platform extends YogaDriverPlatform> = Omit<
  YogaServerOptions<YogaDriverServerContext<Platform>, never>,
  'context' | 'schema' | 'graphqlEndpoint' | 'logging'
> & {
  conditionalSchema?: YogaSchemaDefinition<YogaDriverServerContext<Platform>, never> | undefined;
  /**
   * Enable, disable or implement a custom logger for logging.
   *
   * When omitted, Yoga logs through Nest's own `Logger`.
   *
   * @default Nest's `Logger`
   */
  logging?: boolean | HiveLogger | LogLevel | undefined;
};

export type YogaDriverServerInstance<Platform extends YogaDriverPlatform> = YogaServerInstance<
  YogaDriverServerContext<Platform>,
  never
>;

export type YogaDriverConfig<Platform extends YogaDriverPlatform = 'express'> = GqlModuleOptions &
  YogaDriverServerOptions<Platform> &
  (
    | {
        /**
         * Subscriptions configuration. Passing `true` will install only `graphql-ws`.
         */
        conditionalSchema?: never;
      }
    | {
        /**
         * TODO: Support conditional schema with subscriptions
         */
        subscriptions?: never;
        conditionalSchema?:
          | YogaSchemaDefinition<YogaDriverServerContext<Platform>, never>
          | undefined;
      }
  );

export abstract class AbstractYogaDriver<
  Platform extends YogaDriverPlatform,
> extends AbstractGraphQLDriver<YogaDriverConfig<Platform>> {
  protected yoga!: YogaDriverServerInstance<Platform>;

  public async start(options: YogaDriverConfig<Platform>) {
    const platformName = this.httpAdapterHost.httpAdapter.getType() as Platform;
    options = {
      ...options,
      // preserve graphql-yoga's own safe default (masking enabled) unless the developer opts out
      maskedErrors: options.maskedErrors,
      // disable graphiql in production
      graphiql:
        options.graphiql == null ? process.env['NODE_ENV'] !== 'production' : options.graphiql,
    };
    if (platformName === 'express') {
      return this.registerExpress(options as YogaDriverConfig<'express'>);
    }
    if (platformName === 'fastify') {
      return this.registerFastify(options as YogaDriverConfig<'fastify'>);
    }
    if (platformName === 'node') {
      return this.registerNode(options as YogaDriverConfig<'node'>);
    }
    throw new Error(`Provided HttpAdapter "${platformName}" not supported`);
  }

  public async stop() {
    // noop
  }

  protected registerExpress(
    { conditionalSchema, ...options }: YogaDriverConfig<'express'>,
    { preStartHook }: { preStartHook?: (app: Express) => void } = {},
  ) {
    const app: Express = this.httpAdapterHost.httpAdapter.getInstance();

    preStartHook?.(app);

    const yoga = this.createYogaServer<'express'>(conditionalSchema, options);

    app.use(yoga.graphqlEndpoint, (req, res) => yoga(req, res, { req, res }));
  }

  protected registerFastify(
    { conditionalSchema, ...options }: YogaDriverConfig<'fastify'>,
    { preStartHook }: { preStartHook?: (app: FastifyInstance) => void } = {},
  ) {
    const app: FastifyInstance = this.httpAdapterHost.httpAdapter.getInstance();

    preStartHook?.(app);

    const yoga = this.createYogaServer<'fastify'>(conditionalSchema, options);

    app.all(yoga.graphqlEndpoint, async (req, reply) => {
      const response = await yoga.handleNodeRequestAndResponse(req, reply, {
        req,
        reply,
      });
      for (const [key, value] of response.headers.entries()) reply.header(key, value);
      reply.status(response.status);
      reply.send(response.body);
      return reply;
    });
  }

  /**
   * Registers Yoga on `@nestjs/platform-node`, whose requests and responses are
   * `IncomingMessage`/`ServerResponse` subclasses that Yoga can handle directly.
   */
  protected registerNode(
    { conditionalSchema, ...options }: YogaDriverConfig<'node'>,
    { preStartHook }: { preStartHook?: (app: NodeRouter) => void } = {},
  ) {
    const app: NodeRouter = this.httpAdapterHost.httpAdapter.getInstance();

    preStartHook?.(app);

    const yoga = this.createYogaServer<'node'>(conditionalSchema, options);

    app.use(yoga.graphqlEndpoint, (req: NodeRequest, res: NodeResponse) =>
      yoga(req, res, { req, res }),
    );
  }

  /**
   * Creates the Yoga server shared by every platform and stores it on the driver.
   */
  protected createYogaServer<Platform extends YogaDriverPlatform>(
    conditionalSchema: YogaSchemaDefinition<YogaDriverServerContext<Platform>, never> | undefined,
    options: Omit<YogaDriverConfig<Platform>, 'conditionalSchema'>,
  ) {
    const schema = this.mergeConditionalSchema<Platform>(conditionalSchema, options.schema);

    const yoga = createYoga<YogaDriverServerContext<Platform>>({
      ...options,
      schema,
      graphqlEndpoint: options.path,
      // log through nest by default
      logging: options.logging ?? createNestHiveLogger(),
    });

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore - TODO: fix types
    this.yoga = yoga;

    return yoga;
  }

  private mergeConditionalSchema<T extends YogaDriverPlatform>(
    conditionalSchema: YogaSchemaDefinition<YogaDriverServerContext<T>, never> | undefined,
    schema?: GraphQLSchema,
  ) {
    let mergedSchema: YogaSchemaDefinition<YogaDriverServerContext<T>, never> | undefined = schema;

    if (conditionalSchema) {
      mergedSchema = async request => {
        const schemas: GraphQLSchema[] = [];

        if (schema) {
          schemas.push(schema);
        }

        const conditionalSchemaResult =
          typeof conditionalSchema === 'function'
            ? await conditionalSchema(request)
            : await conditionalSchema;

        if (conditionalSchemaResult) {
          schemas.push(conditionalSchemaResult);
        }

        return mergeSchemas({
          schemas,
        });
      };
    }

    return mergedSchema;
  }

  public override subscriptionWithFilter<TPayload, TVariables, TContext>(
    instanceRef: unknown,
    filterFn: (
      payload: TPayload,
      variables: TVariables,
      context: TContext,
    ) => boolean | Promise<boolean>,
    // disable next error, the original function in @nestjs/graphql is also untyped
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    createSubscribeContext: Function,
  ) {
    return async (...args: [TPayload, TVariables, TContext]) => {
      return pipe(
        await createSubscribeContext()(...args),
        filter((payload: TPayload) =>
          // typecast the spread sliced args to avoid error TS 2556, see https://github.com/microsoft/TypeScript/issues/49802
          filterFn.call(instanceRef, payload, ...(args.slice(1) as [TVariables, TContext])),
        ),
      );
    };
  }
}

@Injectable()
export class YogaDriver<
  Platform extends YogaDriverPlatform = 'express',
> extends AbstractYogaDriver<Platform> {
  private subscriptionService?: GqlSubscriptionService;

  public override async start(options: YogaDriverConfig<Platform>) {
    if (options.definitions?.path) {
      if (!options.schema) {
        throw new Error('Schema is required when generating definitions');
      }
      await this.graphQlFactory.generateDefinitions(printSchema(options.schema), options);
    }

    await super.start(options);
  }

  public override async stop() {
    await this.subscriptionService?.stop();
  }
}
