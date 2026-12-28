import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages gives the address of one deployment (https://<id>.<project>.pages.dev). Keep only the main address.
const cloudflare = process.env.CF_PAGES_URL?.replace(/^https?:\/\/(?:[^/]+\.)?([^./]+\.pages\.dev).*$/, 'https://$1');

// Used for canonical URLs, the sitemap and share previews. Netlify sets URL to the site's main address.
// Set SITE_URL to override it, for example with a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? cloudflare ?? process.env.URL ?? 'http://localhost:4321',
  integrations: [sitemap()],
});
