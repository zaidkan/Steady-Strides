import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { sitemapFilter } from './src/config/routes';
import featureRoutes from './src/integrations/feature-routes';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://steady-strides.netlify.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    build: {
      // Keep small page scripts compatible with the same-origin CSP.
      assetsInlineLimit: (filePath) =>
        filePath.endsWith('.js') ? false : undefined,
    },
  },
  integrations: [featureRoutes(), sitemap({ filter: sitemapFilter })],
});
