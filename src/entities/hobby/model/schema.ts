import { z } from 'zod';

/** Если ссылки нет, приходят пустые строки */
const hobbySchema = z
  .object({
    title: z.string(),
    text: z.string(),
    imageUrl: z.url(),
    imageAlt: z.string(),
    linkLabel: z.string(),
    linkUrl: z.union([z.url(), z.literal('')]),
  })
  .transform(({ linkLabel, linkUrl, ...hobby }) => ({
    ...hobby,
    link: linkUrl ? { label: linkLabel, href: linkUrl } : null,
  }));

export const hobbyListSchema = z.array(hobbySchema);

export type Hobby = z.infer<typeof hobbySchema>;
