import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare does not tell the build the site's address, so it is written here. Change it when the address changes.
const cloudflare = process.env.WORKERS_CI ? 'https://mochamad-fatih-romadlon.romadhonfatih8989.workers.dev' : undefined;

// Used for canonical URLs, the sitemap and share previews. Netlify sets URL to the site's main address.
// Set SITE_URL to override it.
export default defineConfig({
  site: process.env.SITE_URL ?? cloudflare ?? process.env.URL ?? 'http://localhost:4321',
  integrations: [sitemap()],
});
