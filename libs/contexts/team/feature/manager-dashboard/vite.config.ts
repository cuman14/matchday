/// <reference types='vitest' />
import { nxCopyAssetsPlugin } from '@nx/vite/plugins/nx-copy-assets.plugin';
import { defineConfig } from 'vite';
import { createBaseConfig } from '../../../../../tools/vite/vite.base.config';

export default defineConfig(({ mode }) => {
  const baseConfig = createBaseConfig({
    root: __dirname,
    cacheDir:
      '../../../../../node_modules/.vite/libs/contexts/team/feature/manager-dashboard',
    mode,
  });

  return {
    ...baseConfig,
    // Override plugins to add nxCopyAssetsPlugin
    plugins: [...(baseConfig.plugins || []), nxCopyAssetsPlugin(['*.md'])],
  };
});
