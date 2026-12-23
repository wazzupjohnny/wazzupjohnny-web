import type { MetadataRoute } from 'next';

import { getArticles } from '@/entities/article';
import { ROUTES, SITE } from '@/shared/config';

export const dynamic = 'force-static';

const toAbsoluteUrl = (path: string) => new URL(path, SITE.url).href;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();

  return [
    ...[ROUTES.home, ROUTES.projects, ROUTES.articles, ROUTES.contacts].map((path) => ({
      url: toAbsoluteUrl(path),
    })),
    ...articles.map(({ slug, publishedOn }) => ({
      url: toAbsoluteUrl(ROUTES.article(slug)),
      lastModified: publishedOn,
    })),
  ];
}
