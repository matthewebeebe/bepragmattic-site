import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every case study is one .mdx file in src/content/case-studies.
// The fields below go at the top of that file, between the --- lines.
const caseStudies = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    order: z.number(), // position on the homepage and in next/previous links
    year: z.string(),
    role: z.string(),
    engagement: z.enum(['Full-time', 'In-house', 'Contract', 'Self-initiated']),
    team: z.string().optional(),
    scope: z.string().optional(),
    outcome: z.string().optional(),
    summary: z.string(), // the short description on the homepage card
    // What sits at the top: give ONE of demo (live demo URL), page (a self-running demo in public/), video (looping video URL) or image
    hero: z.object({
      demo: z.string().optional(),
      page: z.string().optional(),
      video: z.string().optional(),
      image: z.string().optional(),
      alt: z.string().optional(),
      poster: z.string().optional(),
      layout: z.enum(['side', 'stacked']).default('stacked'),
      ratio: z.string().default('16 / 10'), // width / height of the frame
      maxWidth: z.string().default('830px'),
    }),
    // The homepage card's media (same options; leave out to reuse the hero)
    teaser: z.object({
      demo: z.string().optional(),
      video: z.string().optional(),
      image: z.string().optional(),
      alt: z.string().optional(),
      poster: z.string().optional(),
      ratio: z.string().default('4 / 3'),
    }).optional(),
    cardSummary: z.string().optional(), // the short paragraph shown when the project is one of the two large homepage cards (about 35 words)
    cardTagline: z.string().optional(), // a different tagline for the homepage card
    draft: z.boolean().default(false),
  }),
});

export const collections = { 'case-studies': caseStudies };
