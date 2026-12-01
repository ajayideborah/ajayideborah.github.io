import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// User site on GitHub Pages → served from the domain root, so no `base`.
// When a custom domain is added, change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://ajayideborah.github.io',
  integrations: [mdx(), sitemap()],
  trailingSlash: 'ignore',
});
