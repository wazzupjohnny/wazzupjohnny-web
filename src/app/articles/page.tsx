import type { Metadata } from 'next';

import { ArticleList, getArticles } from '@/entities/article';
import { ROUTES } from '@/shared/config';
import { Container, PageHeader } from '@/shared/ui';

import styles from './page.module.scss';

const TITLE = 'Статьи';
const DESCRIPTION =
  'Пишу о React, Redux и TypeScript: разбираю приёмы, которыми пользуюсь в работе.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTES.articles },
};

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <>
      <PageHeader title={TITLE} lead={DESCRIPTION} />
      <Container className={styles.content}>
        <ArticleList articles={articles} />
      </Container>
    </>
  );
}
