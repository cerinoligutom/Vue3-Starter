import js from '@eslint/js';
import pluginVitest from '@vitest/eslint-plugin';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import pluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import pluginTailwindcss from 'eslint-plugin-tailwindcss';
import pluginVue from 'eslint-plugin-vue';
import { globalIgnores } from 'eslint/config';

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,js,jsx,cjs,mjs,ts,tsx,cts,mts}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  js.configs.recommended,
  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  pluginTailwindcss.configs.recommended,

  {
    name: 'app/tailwindcss',
    settings: {
      tailwindcss: {
        cssConfigPath: './src/assets/styles/global.css',
      },
    },
    rules: {
      'tailwindcss/no-custom-classname': 'error',
    },
  },

  {
    name: 'app/vue',
    files: ['**/*.vue'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',

      'vue/component-api-style': ['error', ['script-setup', 'composition']],
      'vue/block-lang': [
        'error',
        {
          script: { lang: 'ts' },
          // Tailwind silently skips <style lang="...">, leaving any @apply in it uncompiled.
          style: { allowNoLang: true },
        },
      ],
      'vue/block-order': [
        'error',
        {
          order: ['template', 'script', 'style'],
        },
      ],
    },
  },

  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*'],
  },

  pluginPrettierRecommended,
);
