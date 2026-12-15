import { defineConfig } from 'vite-plus'

// Generated files are neither formatted nor linted.
const ignorePatterns = ['**/node_modules/**', 'src/routes/index.ts']

// The API runs on Node (`tsx src/index.ts`); Vite+ is used only for `vp check`.
export default defineConfig({
  fmt: {
    printWidth: 100,
    singleQuote: true,
    semi: false,
    sortPackageJson: true,
    sortImports: {},
    ignorePatterns,
  },
  lint: {
    ignorePatterns,
    options: { typeAware: true, typeCheck: true },
  },
})
