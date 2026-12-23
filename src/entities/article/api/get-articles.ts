import { ENDPOINTS, fetchStatic } from '@/shared/api';

import {
  articlePreviewListSchema,
  articleSchema,
  type Article,
  type ArticlePreview,
} from '../model/schema';

export function getArticles(): Promise<ArticlePreview[]> {
  return fetchStatic(ENDPOINTS.articles, articlePreviewListSchema);
}

export function getArticle(slug: string): Promise<Article> {
  return fetchStatic(ENDPOINTS.article(slug), articleSchema);
}
