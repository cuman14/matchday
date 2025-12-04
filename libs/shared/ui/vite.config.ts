/// <reference types="vitest" />
import { defineConfig } from 'vite';
import { createBaseConfig } from '../../../tools/vite/vite.base.config';

export default defineConfig(({ mode }) => ({
  ...createBaseConfig({
    root: __dirname,
    cacheDir: '../../../node_modules/.vite/libs/shared/ui',
    mode,
  }),
}));
