import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { categories, routes, type Lang } from '../i18n/ui';

// Plain-text index for LLM tools (llmstxt.org). A courtesy file: no search engine ranks on it.
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const guides = (await getCollection('guides')).sort((a, b) => a.data.slug.localeCompare(b.data.slug));
  const list = (lang: Lang) => guides.filter((g) => g.data.lang === lang)
    .map((g) => `- [${g.data.titleA}: ${g.data.titleB}](${abs(routes[lang].guide(g.data.slug))}): ${g.data.summary}`).join('\n');

  return new Response(`# MamaWiki

> Guide gratuite in italiano su lavori, problemi e manutenzione della casa, a cura di Mama Insurance.

Ogni guida ha passi numerati, cosa ti serve e quando chiamare un professionista.

## Guide
${list('it')}

## Categorie
${categories.map((c) => `- [${c.it}](${abs(routes.it.category(c.key))})`).join('\n')}

## English
${list('en')}

## Note
MamaWiki è gratuito. Le informazioni non sono consulenza legale, fiscale o tecnica. Vedi ${abs(routes.it.disclaimer)}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
