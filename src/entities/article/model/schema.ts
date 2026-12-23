import { z } from 'zod';

export const articlePreviewSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  publishedOn: z.iso.date(),
  readingMinutes: z.number().int(),
});

export const articlePreviewListSchema = z.array(articlePreviewSchema);

export const articleSchema = articlePreviewSchema.extend({
  body: z.string(),
  sources: z.array(z.object({ label: z.string(), url: z.url() })),
});

export type ArticlePreview = z.infer<typeof articlePreviewSchema>;
export type Article = z.infer<typeof articleSchema>;
