import eslint from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import importX from 'eslint-plugin-import-x';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';

/**
 * @param {{ tsconfigRootDir: string; next?: boolean }} options
 */
export function createSnackEslintConfig(options) {
  const { tsconfigRootDir, next = false } = options;

  const sharedTs = {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir,
      },
    },
    settings: {
      'import-x/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: `${tsconfigRootDir}/tsconfig.json`,
        },
        node: true,
      },
    },
  };

  const nextConfigs = next
    ? [
        {
          plugins: {
            '@next/next': nextPlugin,
          },
          rules: {
            ...nextPlugin.configs.recommended.rules,
            ...nextPlugin.configs['core-web-vitals'].rules,
          },
        },
      ]
    : [];

  return tseslint.config(
    {
      ignores: [
        '**/node_modules/**',
        '**/dist/**',
        '**/.next/**',
        '**/coverage/**',
        '**/eslint.config.js',
        '**/eslint.config.mjs',
        '**/prettier.config.mjs',
        '**/next.config.ts',
        '**/prisma.config.ts',
      ],
    },
    eslint.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    sharedTs,
    importX.flatConfigs.recommended,
    importX.flatConfigs.typescript,
    unicorn.configs.recommended,
    react.configs.flat.recommended,
    react.configs.flat['jsx-runtime'],
    {
      plugins: {
        'react-hooks': reactHooks,
      },
      rules: {
        ...reactHooks.configs.recommended.rules,
      },
      settings: {
        react: {
          version: 'detect',
        },
      },
    },
    ...nextConfigs,
    {
      rules: {
        'unicorn/filename-case': 'off',
        'unicorn/prevent-abbreviations': 'off',
        'unicorn/no-null': 'off',
        'import-x/no-named-as-default': 'off',
      },
    },
    {
      files: ['**/*.module.ts'],
      rules: {
        '@typescript-eslint/no-extraneous-class': 'off',
      },
    },
    {
      files: ['**/main.ts'],
      rules: {
        'unicorn/prefer-top-level-await': 'off',
      },
    },
    {
      files: ['**/*.css.ts'],
      rules: {
        '@typescript-eslint/no-unsafe-assignment': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        'import-x/no-unresolved': 'off',
      },
    },
    eslintConfigPrettier,
  );
}
