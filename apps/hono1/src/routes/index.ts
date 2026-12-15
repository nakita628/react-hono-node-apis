import { createRoute, z } from '@hono/zod-openapi'

export const MessageSchema = z
  .object({ message: z.string().openapi({ description: 'The message text' }) })
  .readonly()
  .openapi({
    required: ['message'],
    description: 'A greeting message.',
    example: { message: 'Hono1🔥' },
  })
  .openapi('Message')

export const getHono1Route = createRoute({
  method: 'get',
  path: '/hono1',
  tags: ['hono1'],
  description: 'Returns a greeting message.',
  operationId: 'readHono1',
  responses: {
    200: {
      description: 'The request has succeeded.',
      content: { 'application/json': { schema: MessageSchema } },
    },
  },
} as const)
