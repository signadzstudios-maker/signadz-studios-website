import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://signadzstudios.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/thank-you') && !page.includes('/404') })],
});
