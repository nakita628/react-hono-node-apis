import type { RouteHandler } from '@hono/zod-openapi'

import type { getHono2Route } from '../routes'

/** `GET /hono2`: returns a greeting message. */
export const getHono2RouteHandler: RouteHandler<typeof getHono2Route> = (c) => {
  return c.json({ message: 'Hono2🔥' }, 200)
}
