import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aidailystack.com',
  integrations: [sitemap()],
  output: 'static',
});
