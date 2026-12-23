import { TagList } from '@/shared/ui';

import type { Project } from '../../model/schema';
import { ProjectCover } from '../ProjectCover';
import { ProjectLinks } from '../ProjectLinks';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, year, coverUrl, technologies, liveUrl, sourceUrl } =
    project;

  return (
    <article className={styles.card}>
      {coverUrl && (
        <div className={styles.frame}>
          <ProjectCover className={styles.cover} url={coverUrl} />
        </div>
      )}
      <div className={styles.heading}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.year}>{year}</span>
      </div>
      <p className={styles.description}>{description}</p>
      <TagList tags={technologies} label="Технологии" />
      <ProjectLinks title={title} liveUrl={liveUrl} sourceUrl={sourceUrl} />
    </article>
  );
}
