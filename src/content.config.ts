import { defineCollection, reference } from 'astro:content';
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

const topics = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    read: z.coerce.date(),
    youWill: z.array(z.string()),
    knowFirst: z.string(),
    paths: z.array(reference('paths')),
    minutes: z.number(),
  }),
});

// A lesson's id is "topic/lesson", taken from its folder and file name.
const lessons = defineCollection({
  loader: glob({ pattern: '*/*.mdx', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    minutes: z.number(),
    after: z.string(),
    objective: z.string(),
    concepts: z.array(z.string()),
  }),
});

export const collections = { paths, topics, lessons };
