import type { Metadata } from 'next';

import { getArticles } from '@/entities/article';
import { getHobbies } from '@/entities/hobby';
import { getPrinciples } from '@/entities/principle';
import { getPopularTechnologies, getProjects } from '@/entities/project';
import { TechPlayground } from '@/features/tech-playground';
import { AUTHOR, ROUTES, SITE, SOCIAL_LINKS } from '@/shared/config';
import { JsonLd, Section } from '@/shared/ui';
import { Background } from '@/widgets/background';
import { FeaturedProjects } from '@/widgets/featured-projects';
import { Hero } from '@/widgets/hero';
import { LatestArticles } from '@/widgets/latest-articles';
import { OffScreen } from '@/widgets/off-screen';
import { Principles } from '@/widgets/principles';
import { Stats } from '@/widgets/stats';

/** Сколько раз технология должна встретиться, чтобы попасть в песочницу */
const MIN_TECHNOLOGY_USAGE = 2;

export const metadata: Metadata = { alternates: { canonical: ROUTES.home } };

export default async function HomePage() {
  const [projects, articles, principles, hobbies] = await Promise.all([
    getProjects(),
    getArticles(),
    getPrinciples(),
    getHobbies(),
  ]);

  const stats = [
    { value: String(projects.length), label: 'Проекты в портфолио' },
    { value: '4+', label: 'Годы во фронтенде' },
    { value: String(articles.length), label: 'Статьи о фронтенде' },
    { value: '10', label: 'Хуки в моей npm-библиотеке' },
  ];

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Person',
          name: AUTHOR.name,
          jobTitle: AUTHOR.jobTitle,
          url: SITE.url,
          sameAs: Object.values(SOCIAL_LINKS),
        }}
      />
      <Hero />
      <Stats stats={stats} />
      <FeaturedProjects projects={projects.filter(({ isFeatured }) => isFeatured)} />
      <Section
        title="Мой стек можно потрогать"
        lead="Чем чаще технология встречается в моих проектах, тем крупнее плашка. Хватайте и кидайте"
        tone="yellow"
      >
        <TechPlayground
          technologies={getPopularTechnologies(projects, MIN_TECHNOLOGY_USAGE)}
        />
      </Section>
      <LatestArticles articles={articles} />
      {principles.length > 0 && <Principles principles={principles} />}
      <Background />
      {hobbies.length > 0 && <OffScreen hobbies={hobbies} />}
    </>
  );
}
