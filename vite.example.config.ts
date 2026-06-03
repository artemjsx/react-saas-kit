import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const exampleDir = path.resolve(rootDir, 'example');

export default defineConfig({
  root: exampleDir,
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^react-saas-kit\/styles.css$/,
        replacement: path.resolve(rootDir, 'src/styles/index.css'),
      },
      {
        find: /^react-saas-kit$/,
        replacement: path.resolve(rootDir, 'src/index.ts'),
      },
      {
        find: '@',
        replacement: path.resolve(rootDir, 'src'),
      },
    ],
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: path.resolve(rootDir, 'build/example'),
    emptyOutDir: true,
  },
});
