import type { APIRoute } from 'astro';

// Allows search and AI crawlers. The sitemap URL follows `site` in astro.config.mjs.
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Google-Extended', 'Bingbot'];

export const GET: APIRoute = ({ site }) => new Response(
  `${bots.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap-index.xml', site)}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
