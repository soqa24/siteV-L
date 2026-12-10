import js from '@eslint/js';
import globals from 'globals';
import configPrettier from 'eslint-config-prettier';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: ['prettier'],
    extends: [
      js.configs.recommended,
      configPrettier,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
]);
