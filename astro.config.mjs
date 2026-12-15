// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://sacredwits.github.io/ (repo SacredWits/sacredwits.github.io).
// When the site moves to its own domain, change `site` (and see README.md).
export default defineConfig({
  site: 'https://sacredwits.github.io',
  trailingSlash: 'always',
});
