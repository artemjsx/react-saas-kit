import autoprefixer from 'autoprefixer';
import path from 'node:path';
import postcssCalc from 'postcss-calc';
import postcssImport from 'postcss-import';
import postcssMixins from 'postcss-mixins';
import postcssNested from 'postcss-nested';

export const createDefaultMixinsFiles = (cwd = process.cwd()) => {
  return [path.resolve(cwd, 'src/styles/mixins.css')];
};

export const createPostcssPlugins = (options = {}) => {
  const {
    cwd = process.cwd(),
    mixinsFiles = createDefaultMixinsFiles(cwd),
    importOptions = {},
    mixinsOptions = {},
    nestedOptions = {},
    calcOptions = {},
    autoprefixerOptions = {},
    plugins = [],
  } = options;

  return [
    postcssImport(importOptions),
    postcssMixins({
      mixinsFiles,
      ...mixinsOptions,
    }),
    postcssNested(nestedOptions),
    postcssCalc(calcOptions),
    autoprefixer(autoprefixerOptions),
    ...plugins,
  ];
};

export const createPostcssConfig = (options = {}) => {
  const { config = {}, ...pluginOptions } = options;

  return {
    ...config,
    plugins: createPostcssPlugins(pluginOptions),
  };
};

export default createPostcssConfig();
