import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// The public address of the site, used for canonical links, the sitemap and
// the LinkedIn preview image. Set SITE_URL in the hosting dashboard (for
// example https://example.com). Without it, the host's own address is used.
const env = process.env;
const site =
  env.SITE_URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  env.CF_PAGES_URL ||
  'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap()],
});
