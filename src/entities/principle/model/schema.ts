import { z } from 'zod';

import { ROUTES } from '@/shared/config';

/** Ссылка ведёт на статью или внешний пример. Если статья скрыта, ссылки нет. */
const principleSchema = z
  .object({
    title: z.string(),
    text: z.string(),
    linkLabel: z.string(),
    articleSlug: z.string().nullable(),
    externalUrl: z.union([z.url(), z.literal('')]),
  })
  .transform(({ title, text, linkLabel, articleSlug, externalUrl }) => {
    const href = articleSlug ? ROUTES.article(articleSlug) : externalUrl;

    return { title, text, link: href ? { label: linkLabel, href } : null };
  });

export const principleListSchema = z.array(principleSchema);

export type Principle = z.infer<typeof principleSchema>;
