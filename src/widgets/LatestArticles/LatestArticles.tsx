import Link from 'next/link';

import { ArticleList, type ArticlePreview } from '@/entities/article';
import { ROUTES } from '@/shared/config';
import { Section } from '@/shared/ui';

import styles from './LatestArticles.module.scss';

const VISIBLE_COUNT = 4;

interface LatestArticlesProps {
  articles: readonly ArticlePreview[];
}

export function LatestArticles({ articles }: LatestArticlesProps) {
  return (
    <Section
      title="Свежие статьи"
      lead="Пишу то, чего самому не хватало, когда разбирался"
      action={
        <Link className={styles.all} href={ROUTES.articles}>
          {'Все статьи'}
        </Link>
      }
    >
      <ArticleList articles={articles.slice(0, VISIBLE_COUNT)} headingLevel="h3" />
    </Section>
  );
}
