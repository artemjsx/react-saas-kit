import * as sortImportsPluginModule from '@trivago/prettier-plugin-sort-imports';

const sortImportsPlugin = sortImportsPluginModule.default ?? sortImportsPluginModule;

export const defaultImportOrder = [
  '^react$',
  '^react/(.*)$',
  '^react-dom$',
  '^react-dom/(.*)$',
  '^react-saas-kit$',
  '<THIRD_PARTY_MODULES>',
  '^@/ui(/.*)?$',
  '^@/modules(/.*)?$',
  '^@/lib(/.*)?$',
  '^@/hooks(/.*)?$',
  '^@/storybook-helper(/.*)?$',
  '^@/test-helper(/.*)?$',
  '^@/styles(/.*)?$',
  '^@/(.*)$',
  '^[./](?!.*\\.css$).*$',
  '^react-saas-kit/styles\\.css$',
  '^[./].*\\.css$',
];

const baseConfig = {
  semi: true,
  printWidth: 120,
  singleQuote: true,
  trailingComma: 'all',
  arrowParens: 'always',
  jsxSingleQuote: true,
  bracketSpacing: true,
  endOfLine: 'auto',
  tabWidth: 2,
  singleAttributePerLine: true,
  plugins: [sortImportsPlugin],
  importOrder: defaultImportOrder,
  importOrderSeparation: true,
  importOrderCaseInsensitive: true,
};

export const createPrettierConfig = (overrides = {}) => {
  const { importOrder = defaultImportOrder, plugins = [], ...restOverrides } = overrides;

  return {
    ...baseConfig,
    ...restOverrides,
    plugins: [...baseConfig.plugins, ...plugins],
    importOrder,
  };
};

export default createPrettierConfig();
