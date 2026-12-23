import { z } from 'zod';

/** API отдаёт пустую строку, когда ссылки нет. */
const optionalUrl = z.union([z.url(), z.literal('').transform(() => null)]);

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  year: z.number().int(),
  liveUrl: optionalUrl,
  sourceUrl: optionalUrl,
  coverUrl: z.url().nullable(),
  isFeatured: z.boolean(),
  technologies: z.array(z.string()),
});

export const projectListSchema = z.array(projectSchema);

export type Project = z.infer<typeof projectSchema>;
