import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      glyph: z.enum(['!!', '!', '!?']).optional(),
      years: z.string(),
      summary: z.string(),
      annotation: z.string(),
      stack: z.array(z.string()),
      status: z.string(),
      sealed: z.boolean().default(false),
      links: z.array(z.object({ label: z.string(), href: z.url() })),
      stats: z.array(z.string()),
      still: image().optional(),
      stillAlt: z.string().optional(),
      slateNote: z.string().optional(),
    }),
});

export const collections = { projects };
