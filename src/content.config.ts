import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projekte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projekte' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kurz: z.string(),
      reihenfolge: z.number(),
      status: z.enum(['abgeschlossen', 'laufend']),
      technologien: z.array(z.string()),
      repo: z.url().optional(),
      bild: image().optional(),
      bildText: z.string().optional(),
    }),
});

export const collections = { projekte };
