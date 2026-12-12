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
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  pack: {
    entry: 'src/index.js',
    format: ['esm', 'cjs', 'umd'],
    globalName: 'urlParser',
    platform: 'neutral',
    outDir: 'dist',
    sourcemap: true,
    target: 'es2015',
    dts: false,
  },
  test: {
    globals: true,
    include: ['tests/**/*.test.js'],
    coverage: {
      include: ['src/**/*.js'],
      reporter: ['text'],
    },
  },
});
