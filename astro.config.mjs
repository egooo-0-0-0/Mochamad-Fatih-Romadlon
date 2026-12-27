import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Used for canonical URLs, the sitemap and share previews. Netlify sets URL to the site's main address.
// Set SITE_URL to override it on another host.
export default defineConfig({
  site: process.env.SITE_URL ?? process.env.URL ?? 'http://localhost:4321',
  integrations: [sitemap()],
});
