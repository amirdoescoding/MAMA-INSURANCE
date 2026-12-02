import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, type CategoryKey } from './i18n/ui';

const categoryKeys = categories.map((c) => c.key) as [CategoryKey, ...CategoryKey[]];

// One file per guide per language: src/content/guides/<lang>/<slug>.md. Frontmatter only; the page renders it.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: ({ image }) => z.object({
    lang: z.enum(['it', 'en']),
    slug: z.string(),
    translationOf: z.string(), // shared key that links the IT and EN versions
    category: z.enum(categoryKeys),
    titleA: z.string(),
    titleB: z.string(),
    summary: z.string(), // answer first, 2 lines
    keywords: z.array(z.string()), // feeds the search box
    difficulty: z.enum(['easy', 'medium', 'hard']),
    time: z.string(),
    cost: z.string(), // always state VAT
    heroPhoto: image().optional(), // hand-picked stock photo, relative path; credit it in heroCredit
    heroCredit: z.string().optional(),
    tools: z.array(z.string()),
    steps: z.array(z.object({ title: z.string(), text: z.string(), image: z.string(), loop: z.string().optional() })).min(1),
    tip: z.string().optional(),
    warning: z.string().optional(),
    proBox: z.string().optional(), // required for electricity, gas, structure, heights
    noProBox: z.string(), // shown on the "No" branch
    bridge: z.string().optional(), // insurance line after "Hai risolto?"; omit for nat-cat (no CTA)
    softBridge: z.string().optional(),
    reviewed: z.coerce.date(),
    source: z.string(), // D1 theme or D2 keyword the guide answers
  }),
});

export const collections = { guides };
