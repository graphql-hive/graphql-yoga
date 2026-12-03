import type { QueryResolvers } from './../../../types.generated'

export const info: NonNullable<QueryResolvers['info']> = () => {
  return `This is the API of a Hackernews Clone`
}
