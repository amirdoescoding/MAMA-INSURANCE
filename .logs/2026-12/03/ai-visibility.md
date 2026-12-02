# AI visibility (2026-12-03, branch feat/ai-visibility)

## Done
- `site/src/pages/robots.txt.ts`: allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User,
  PerplexityBot, Google-Extended, Bingbot and `*`. Sitemap URL is built from `site`, so it follows the domain.
- `site/src/pages/llms.txt.ts`: 20 IT guides, 8 categories, 20 EN guides, disclaimer note. Built from the collection.
- `site/src/lib/jsonld.ts` + `Base.astro` `jsonLd` prop: one `@graph` per page. Guide: Article + HowTo (steps, tools,
  totalTime when the time is a plain "N min/h") + BreadcrumbList. Category: BreadcrumbList. Home: Organization + WebSite.
- Canonical + self hreflang on every page. `noindex` kept (user decision, domain not chosen).

## Checks
- astro check 0 errors, lint clean, build 62 pages.
- Node script over `dist/`: every page has one canonical, all 58 JSON-LD blocks parse, 40 guide pages have the 3 types,
  and the HowTo step count matches the rendered steps.
- No UI change, so the 5-width browser protocol was skipped.

## Left
- Validate one guide on validator.schema.org by hand.
- When the domain is set: change `site` in `astro.config.mjs`, drop `noindex`. robots/llms/JSON-LD follow on their own.
- "Assicurazione casa" explainers and chi-siamo don't exist yet, so they have no schema.

## Self-rating
8/10. The scope is small and every output was checked against the build. Minus: totalTime is missing on the 10
guides that have range times, and nothing was validated on schema.org yet.
