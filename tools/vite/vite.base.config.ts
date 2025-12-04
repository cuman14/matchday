/// <reference types='vitest' />
import angular from '@analogjs/vite-plugin-angular';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export interface BaseConfigOptions {
  root?: string;
  cacheDir?: string;
  mode?: string;
}

export const createBaseConfig = (options: BaseConfigOptions) =>
  defineConfig({
    root: options.root,
    cacheDir: options.cacheDir,
    plugins: [angular(), tailwindcss(), nxViteTsPaths()],
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['src/test-setup.ts'],
      include: ['**/*.spec.ts'],
      reporters: ['default'],
    },
    define: {
      'import.meta.vitest': options.mode !== 'production',
    },
  });
