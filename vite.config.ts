import { defineConfig } from 'vite-plus';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    arrowParens: 'avoid',
    ignorePatterns: ['package.json', 'README.md', 'bower.json', 'dist/**', 'coverage/**'],
    printWidth: 120,
    semi: true,
    singleQuote: true,
    tabWidth: 2,
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
    },
    options: { typeAware: true, typeCheck: true },
  },
  pack: {
    entry: ['src/index.ts', 'src/core.ts', 'src/provider/*.ts'],
    format: ['esm', 'cjs'],
    platform: 'neutral',
    outDir: 'dist',
    sourcemap: true,
    target: 'es2015',
    dts: true,
  },
  test: {
    include: ['tests/**/*.test.ts'],
    coverage: {
      include: ['src/**/*.ts'],
      reporter: ['text'],
    },
  },
});
