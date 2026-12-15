// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

/**
 * Fonts of sacredwits.com, downloaded at build time and served from this site.
 * Each page loads the Latin fonts plus the font for its own script (BaseLayout.astro).
 * Script fonts have no fallbacks of their own: global.css falls back to Crimson Pro,
 * so Latin words inside Urdu, Hindi, etc. match the rest of the site.
 */
const google = fontProviders.google();

// GitHub Pages: https://sacredwits.github.io/ (repo SacredWits/sacredwits.github.io).
// When the site moves to its own domain, change `site` (and see README.md).
export default defineConfig({
  site: 'https://sacredwits.github.io',
  trailingSlash: 'always',
  fonts: [
    { provider: google, name: 'Crimson Pro', cssVariable: '--font-crimson', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin', 'latin-ext'], fallbacks: ['Georgia', 'serif'] },
    { provider: google, name: 'Cormorant Garamond', cssVariable: '--font-cormorant', weights: [500, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['Georgia', 'serif'] },
    { provider: google, name: 'Amiri', cssVariable: '--font-amiri', weights: [400, 700], styles: ['normal'], subsets: ['arabic'], fallbacks: [] },
    { provider: google, name: 'Noto Nastaliq Urdu', cssVariable: '--font-nastaliq', weights: ['400 700'], styles: ['normal'], subsets: ['arabic'], fallbacks: [] },
    { provider: google, name: 'Noto Serif Devanagari', cssVariable: '--font-devanagari', weights: ['400 700'], styles: ['normal'], subsets: ['devanagari'], fallbacks: [] },
    { provider: google, name: 'Noto Serif Bengali', cssVariable: '--font-bengali', weights: ['400 700'], styles: ['normal'], subsets: ['bengali'], fallbacks: [] },
  ],
});
