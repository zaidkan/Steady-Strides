import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    '.astro/',
    '.dev/',
    '.lighthouseci/',
    '.netlify/',
    'coverage/',
    'dist/',
    'playwright-report/',
    'test-results/',
  ]),
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended],
  },
  ...astro.configs.recommended,
  {
    files: ['**/*.astro'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
]);
