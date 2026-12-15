import type { RouteHandler } from '@hono/zod-openapi'

import type { getHono1Route } from '../routes'

/** `GET /hono1`: returns a greeting message. */
export const getHono1RouteHandler: RouteHandler<typeof getHono1Route> = (c) => {
  return c.json({ message: 'Hono1🔥' }, 200)
}
