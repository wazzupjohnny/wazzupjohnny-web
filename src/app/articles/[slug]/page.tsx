import type { Metadata } from 'next';
import Link from 'next/link';

import { ArticleList, getArticle, getArticles } from '@/entities/article';
import { AUTHOR, ROUTES, SITE } from '@/shared/config';
import { formatDate } from '@/shared/lib';
import { Container, JsonLd, Section } from '@/shared/ui';
import { Markdown } from '@/shared/ui/Markdown';

import styles from './page.module.scss';

const MORE_ARTICLES_COUNT = 3;

export const dynamicParams = false;

type ArticlePageProps = PageProps<'/articles/[slug]'>;

export async function generateStaticParams() {
  const articles = await getArticles();

  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { title, description, publishedOn } = await getArticle(slug);

  return {
    title,
    description,
    alternates: { canonical: ROUTES.article(slug) },
    openGraph: { type: 'article', title, description, publishedTime: publishedOn },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [article, articles] = await Promise.all([getArticle(slug), getArticles()]);
  const { title, description, publishedOn, readingMinutes, body, sources } = article;
  const moreArticles = articles
    .filter((candidate) => candidate.slug !== slug)
    .slice(0, MORE_ARTICLES_COUNT);

  return (
    <>
      <div className={styles.progress} aria-hidden />
      <JsonLd
        data={{
          '@type': 'BlogPosting',
          headline: title,
          description,
          datePublished: publishedOn,
          url: new URL(ROUTES.article(slug), SITE.url).href,
          author: { '@type': 'Person', name: AUTHOR.name, url: SITE.url },
        }}
      />
      <article className={styles.article}>
        <header className={styles.header}>
          <Container className={styles.headerInner}>
            <Link className={styles.back} href={ROUTES.articles}>
              Все статьи
            </Link>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.meta}>
              <time dateTime={publishedOn}>{formatDate(publishedOn)}</time>
              <span>{readingMinutes} мин чтения</span>
            </p>
          </Container>
        </header>
        <Container className={styles.body}>
          <Markdown>{body}</Markdown>
          {sources.length > 0 && (
            <aside className={styles.sources}>
              <h2>Источники</h2>
              <ul>
                {sources.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </article>
      <Section title="Читать дальше">
        <ArticleList articles={moreArticles} headingLevel="h3" />
      </Section>
    </>
  );
}
