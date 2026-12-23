import Link from 'next/link';

import { ROUTES } from '@/shared/config';
import { formatDate } from '@/shared/lib';

import type { ArticlePreview } from '../model/schema';
import styles from './article-list.module.css';

interface ArticleListProps {
  articles: readonly ArticlePreview[];
  /** Уровень заголовков зависит от места: на своей странице это h2, внутри секции h3. */
  headingLevel?: 'h2' | 'h3';
}

export function ArticleList({
  articles,
  headingLevel: Heading = 'h2',
}: ArticleListProps) {
  return (
    <ul>
      {articles.map(({ slug, title, description, publishedOn, readingMinutes }) => (
        <li key={slug} className={styles.item}>
          <div className={styles.meta}>
            <time dateTime={publishedOn}>{formatDate(publishedOn)}</time>
            <span>{readingMinutes} мин чтения</span>
          </div>
          <div>
            <Heading className={styles.title}>
              <Link className={styles.link} href={ROUTES.article(slug)}>
                {title}
              </Link>
            </Heading>
            <p className={styles.description}>{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
