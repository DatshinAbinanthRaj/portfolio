import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` if the domain changes. Used for canonical URLs, OG tags and the sitemap.
export default defineConfig({
  site: 'https://datshinabinanth.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
});
