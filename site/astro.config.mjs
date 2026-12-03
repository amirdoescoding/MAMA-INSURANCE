// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Playpen is only for short highlights: keep printable ASCII + Italian accents + curly quotes.
const handGlyphs = [String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32)) + 'àèéìíòóùúÀÈÉÌÒÙ’‘“”…'];

// https://astro.build/config
export default defineConfig({
  site: 'https://mamawiki.vercel.app',
  integrations: [sitemap()],
  // Slow 3G: one round trip less before first paint (CSS is a few KB per page).
  build: { inlineStylesheets: 'always' },
  // Self-hosted at build: no render-blocking Google CSS, metric-matched fallbacks.
  fonts: [
    { provider: fontProviders.google(), name: 'DM Sans', cssVariable: '--font-dm-sans', weights: [400, 500, 700], styles: ['normal'], subsets: ['latin'], options: { experimental: { variableAxis: { opsz: [['9', '40']] } } } },
    { provider: fontProviders.google(), name: 'Playpen Sans', cssVariable: '--font-playpen', weights: [800], styles: ['normal'], subsets: ['latin'], options: { experimental: { glyphs: handGlyphs } } }
  ]
});