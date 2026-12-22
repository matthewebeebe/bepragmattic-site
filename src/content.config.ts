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
    engagement: z.enum(['Full-time', 'Contract']),
    team: z.string().optional(),
    scope: z.string().optional(),
    outcome: z.string().optional(),
    summary: z.string(), // the short description on the homepage card
    hero: z.object({
      demo: z.string(), // URL of the demo shown at the top
      layout: z.enum(['side', 'stacked']).default('stacked'),
      ratio: z.string().default('16 / 10'), // width / height of the demo frame
      maxWidth: z.string().default('830px'),
    }),
    // The live demo on the homepage card (leave out to use the hero demo)
    teaser: z.object({
      demo: z.string(),
      ratio: z.string().default('4 / 3'),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { 'case-studies': caseStudies };
