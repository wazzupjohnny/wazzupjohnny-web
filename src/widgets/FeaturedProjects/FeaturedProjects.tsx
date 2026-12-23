import Link from 'next/link';
import type { CSSProperties } from 'react';

import { ProjectCover, ProjectLinks, type Project } from '@/entities/project';
import { ROUTES } from '@/shared/config';
import { Section, TagList } from '@/shared/ui';

import styles from './FeaturedProjects.module.scss';

interface FeaturedProjectsProps {
  projects: readonly Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <Section
      title="Избранные работы"
      action={
        <Link className={styles.all} href={ROUTES.projects}>
          {'Все проекты'}
        </Link>
      }
    >
      <ul className={styles.stack}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={styles.card}
            style={{ '--index': index } as CSSProperties}
          >
            <div className={styles.text}>
              <h3 className={styles.title}>{project.title}</h3>

              <p className={styles.description}>{project.description}</p>

              <TagList tags={project.technologies} label="Технологии" />

              <ProjectLinks {...project} />
            </div>

            {project.coverUrl && (
              <ProjectCover className={styles.cover} url={project.coverUrl} />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
