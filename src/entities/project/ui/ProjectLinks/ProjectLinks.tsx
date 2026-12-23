import type { Project } from '../../model/schema';
import styles from './ProjectLinks.module.scss';

type ProjectLinksProps = Pick<Project, 'title' | 'liveUrl' | 'sourceUrl'>;

export function ProjectLinks({ title, liveUrl, sourceUrl }: ProjectLinksProps) {
  const links = [
    { label: 'Открыть', url: liveUrl },
    { label: 'Код', url: sourceUrl },
  ];

  return (
    <div className={styles.links}>
      {links.map(
        ({ label, url }) =>
          url && (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              {label}
              <span className="visually-hidden">: {title}, в новой вкладке</span>
            </a>
          ),
      )}
    </div>
  );
}
