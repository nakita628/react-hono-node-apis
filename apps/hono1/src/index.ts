import { serve } from '@hono/node-server'
import { OpenAPIHono } from '@hono/zod-openapi'
import { cors } from 'hono/cors'

import { getHono1RouteHandler } from './handlers'
import { getHono1Route } from './routes'

// Set in .env (see .env.example); the defaults match apps/react's dev server.
const port = Number(process.env.PORT ?? 3001)
const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:5173'

const app = new OpenAPIHono()

// The React app (apps/react) calls this API from another origin.
app.use('*', cors({ origin: corsOrigin }))

export const api = app.openapi(getHono1Route, getHono1RouteHandler)

serve({ fetch: app.fetch, port }, (info) => {
  // oxlint-disable-next-line no-console
  console.log(`Listening on http://localhost:${info.port}`)
})
