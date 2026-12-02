# 2026-12-02: MamaWiki setup

**Branch:** `docs/mamawiki-setup`, one PR.

## Done
- Set MamaWiki as the chosen tool in `.claude/CLAUDE.md`: funnel, activation ("Hai risolto?"), home-only scope,
  content rules, skill and subagent routing table, one PR per session, canvas-design mockup before any UI.
- `.claude/DESIGN.md`: MamaWiki addendum (logo lockup rule, wikiHow structure without its look, step
  illustrations allowed, guide page order).
- `.claude/ARCHITECTURE.md`: proposed stack (Astro, PostHog, free hosting on own domain) and funnel events.
- `.claude/MEMORY.md`, `.claude/TODOS.md`: decision logged, backlog rewritten (platform, video, marketing, risks).
- Logo lockup in `assets/mamawiki/` (subagent, canvas-design). Mama logo is pixel-identical to the source, only
  resized. "Wiki" is in DM Sans Bold, since Neulis isn't installed.
- `docs/mamawiki/sitemap.md` (seo-specialist subagent): page tree, 20 launch guides tied to D2/D1, guide anatomy,
  robots/llms.txt/JSON-LD spec, funnel events. Spot-checked D2 averages (muffa 22,091, autolettura gas 50,077,
  trasloco 27,306, rc capofamiglia 8,002/mo): match.

## Not done / skipped
- `/qa`: there's no tool yet.
- graphify `--update` for the new docs: the post-commit hook ran the AST rebuild only.

## Self-rating
7/10. The setup is complete and consistent. Three gaps are still open: the freemium line, MamaWiki isn't in the
scoring table yet, and the insurance bridges need checking against mamainsurance.it.
