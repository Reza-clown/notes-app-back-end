
import globals from 'globals';
import pluginJs from '@eslint/js';
import daStyle from 'eslint-config-dicodingacademy';
import stylistic from '@stylistic/eslint-plugin';

export default [
  daStyle,
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'module' }
  },
  {
    languageOptions: { globals: globals.node }
  },
  pluginJs.configs.recommended,
  {
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/quotes': ['error', 'single'],
    },
  },
];

