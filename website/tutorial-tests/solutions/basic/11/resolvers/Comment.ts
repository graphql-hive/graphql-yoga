import type { CommentResolvers } from './../../types.generated'

export const Comment: CommentResolvers = {
  // `createdAt` is a `Date` in Prisma and a `String` in the GraphQL schema, which used to be
  // serialized as the timestamp in milliseconds
  createdAt: parent => String(parent.createdAt.getTime())
}
