import { createRoute, z } from '@hono/zod-openapi'

export const MessageSchema = z
  .object({ message: z.string().openapi({ description: 'The message text' }) })
  .readonly()
  .openapi({
    required: ['message'],
    description: 'A greeting message.',
    example: { message: 'Hono2🔥' },
  })
  .openapi('Message')

export const getHono2Route = createRoute({
  method: 'get',
  path: '/hono2',
  tags: ['hono2'],
  description: 'Returns a greeting message.',
  operationId: 'readHono2',
  responses: {
    200: {
      description: 'The request has succeeded.',
      content: { 'application/json': { schema: MessageSchema } },
    },
  },
} as const)
