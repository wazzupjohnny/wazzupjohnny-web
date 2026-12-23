import { TagList } from '@/shared/ui';

import type { Project } from '../model/schema';
import { ProjectLinks } from './project-links';
import styles from './project-row.module.css';

interface ProjectRowProps {
  project: Project;
}

export function ProjectRow({ project }: ProjectRowProps) {
  const { title, description, year, technologies, liveUrl, sourceUrl } = project;

  return (
    <article className={styles.row}>
      <span className={styles.year}>{year}</span>
      <div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <TagList tags={technologies} label="Технологии" />
      </div>
      <ProjectLinks title={title} liveUrl={liveUrl} sourceUrl={sourceUrl} />
    </article>
  );
}
