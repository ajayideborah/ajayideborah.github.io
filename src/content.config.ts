import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(), // anonymised description, never the real company name
    role: z.string(),
    period: z.string(),
    summary: z.string(),
    order: z.number(),
    stack: z.array(z.string()),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })),
    repo: z.url().optional(),
  }),
});

export const collections = { work };
