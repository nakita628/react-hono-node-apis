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
  // The typed client is written to apps/client and exported as `@repo/client/hono1`; it imports
  // only the type of this app. The React app, which calls this API cross-origin
  // (localhost:5173 -> localhost:3001), gets the hooks.
  client: {
    output: '../client/src/hono1/index.ts',
    import: '@repo/hono1',
    package: '@repo/client/hono1',
    baseUrl: { env: 'VITE_HONO1_URL' },
  },
  'tanstack-query': {
    output: '../react/src/hooks/hono1.ts',
  },
})
