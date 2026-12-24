import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const paths = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/paths' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    read: z.coerce.date(),
    tag: z.string().optional(),
    fit: z.number().min(0).max(100),
    verdict: z.string(),
  }),
});

export const collections = { paths };
