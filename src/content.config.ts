import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Lessons: one folder per lesson, one file per language.
 *
 *   src/content/lessons/<track>/<stage>/<subject>/<NN-lesson-name>/<lang>.md
 *
 * Example: src/content/lessons/islamic/primary/beliefs/01-who-is-allah/en.md
 *
 * The folder path decides where the lesson appears (track, stage, subject, order),
 * so a lesson is moved or reordered by renaming folders. See README.md.
 */
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lessons' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One plain sentence shown in lists. */
      summary: z.string(),
      /** `planned` lessons are listed as "Coming soon" and have no page. */
      status: z.enum(['published', 'planned']).default('published'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      source: z.object({ author: z.string(), title: z.string(), url: z.url().optional() }).optional(),
    }),
});

export const collections = { lessons };
