import babel from '@rollup/plugin-babel';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    arrowParens: 'avoid',
    ignorePatterns: ['.babelrc', '.eslintrc.js', 'package.json', 'README.md', 'bower.json', 'dist/**', 'lib/**'],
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
  pack: [
    {
      entry: 'lib/index.js',
      format: 'umd',
      globalName: 'urlParser',
      platform: 'browser',
      outDir: 'dist',
      clean: false,
      outputOptions: { entryFileNames: 'jsVideoUrlParser.js' },
      plugins: [
        babel({
          babelHelpers: 'bundled',
          babelrc: false,
          configFile: false,
          presets: [['@babel/env', { modules: false }]],
        }),
      ],
    },
    {
      entry: 'lib/index.js',
      format: 'umd',
      globalName: 'urlParser',
      platform: 'browser',
      outDir: 'dist',
      clean: false,
      minify: true,
      outputOptions: { entryFileNames: 'jsVideoUrlParser.min.js' },
      plugins: [
        babel({
          babelHelpers: 'bundled',
          babelrc: false,
          configFile: false,
          presets: [['@babel/env', { modules: false }]],
        }),
      ],
    },
  ],
  test: {
    globals: true,
    coverage: {
      exclude: ['lib/**/*.test.js'],
      reporter: ['text'],
    },
  },
});
