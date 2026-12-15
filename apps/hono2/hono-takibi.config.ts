import { defineConfig } from 'hono-takibi'

export default defineConfig({
  input: 'main.tsp',
  output: 'src/routes/index.ts',
  readonly: true,
  format: {
    printWidth: 100,
    singleQuote: true,
    semi: false,
    sortImports: {},
  },
  template: {
    routeHandler: true,
  },
  exportSchemas: true,
  // The typed client is written to apps/client and exported as `@repo/client/hono2`; it imports
  // only the type of this app. The React app, which calls this API cross-origin
  // (localhost:5173 -> localhost:3002), gets the hooks.
  client: {
    output: '../client/src/hono2/index.ts',
    import: '@repo/hono2',
    package: '@repo/client/hono2',
    baseUrl: { env: 'VITE_HONO2_URL' },
  },
  'tanstack-query': {
    output: '../react/src/hooks/hono2.ts',
  },
})
