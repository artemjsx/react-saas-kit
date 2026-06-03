import eslintPluginTypeScript from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';
import turboConfig from 'eslint-config-turbo/flat';
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginJsxA11y from 'eslint-plugin-jsx-a11y';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintPluginReact from 'eslint-plugin-react';
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';

export const defaultIgnores = [
  'node_modules/**',
  'coverage/**',
  'dist/**',
  'build/**',
  'out/**',
  'storybook-static/**',
  '*.tsbuildinfo',
];

export const defaultFiles = ['src/**/*.{ts,tsx}', 'example/**/*.{ts,tsx}', '.storybook/**/*.{ts,tsx}'];

export const defaultParserOptions = {
  project: ['./tsconfig.json', './tsconfig.example.json'],
  ecmaFeatures: { jsx: true },
};

export const defaultPlugins = {
  react: eslintPluginReact,
  import: eslintPluginImport,
  prettier: eslintPluginPrettier,
  '@typescript-eslint': eslintPluginTypeScript,
  'react-hooks': eslintPluginReactHooks,
  'jsx-a11y': eslintPluginJsxA11y,
};

export const defaultRules = {
  ...eslintPluginReact.configs.recommended.rules,
  ...eslintPluginJsxA11y.configs.recommended.rules,
  ...eslintPluginImport.configs.recommended.rules,
  ...eslintPluginReactHooks.configs.recommended.rules,
  'prettier/prettier': 'error',
  'react/react-in-jsx-scope': 'off',
  'jsx-a11y/anchor-is-valid': 'off',
  'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
  'react/jsx-filename-extension': [2, { extensions: ['.js', '.jsx', '.ts', '.tsx'] }],
  'react/function-component-definition': [2, { namedComponents: 'arrow-function' }],
  'react/require-default-props': 'off',
  'react/display-name': 'off',
  'react-hooks/refs': 'off',
  'react-hooks/immutability': 'off',
  'react-hooks/use-memo': 'off',
  'react-hooks/incompatible-library': 'off',
  'import/prefer-default-export': 'off',
  'import/extensions': 'off',
  'import/no-unresolved': 'off',
  'import/order': 'off',
  'no-restricted-exports': ['error', { restrictedNamedExports: ['namedFrom'] }],
  'no-restricted-syntax': [
    'error',
    {
      selector: 'SpreadElement > TSAsExpression',
      message: 'Do not use type assertions inside spread expressions. Type or narrow the value before spreading.',
    },
  ],
};

export const defaultSettings = {
  react: { version: 'detect' },
  'import/internal-regex': '^@/',
};

export const createEslintConfig = (options = {}) => {
  const {
    files = defaultFiles,
    ignores = [],
    parserOptions = {},
    plugins = {},
    rules = {},
    settings = {},
    overrides = [],
  } = options;

  return [
    {
      ignores: [...defaultIgnores, ...ignores],
    },
    ...turboConfig,
    {
      files,
      languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        parser: tsParser,
        parserOptions: {
          ...defaultParserOptions,
          ...parserOptions,
        },
      },
      plugins: {
        ...defaultPlugins,
        ...plugins,
      },
      rules: {
        ...defaultRules,
        ...rules,
      },
      settings: {
        ...defaultSettings,
        ...settings,
      },
    },
    prettier,
    ...overrides,
  ];
};

export default createEslintConfig({
  overrides: [
    {
      files: ['src/**/*.stories.tsx'],
      rules: {
        'react-hooks/rules-of-hooks': 'off',
      },
    },
  ],
});
