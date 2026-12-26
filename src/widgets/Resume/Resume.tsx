import { formatFileSize, type Resume as ResumeFile } from '@/entities/resume';
import { formatDate } from '@/shared/lib';
import { ButtonLink, Section } from '@/shared/ui';

import styles from './Resume.module.scss';

interface ResumeProps {
  resume: ResumeFile;
}

export function Resume({ resume: { downloadUrl, sizeBytes, updatedOn } }: ResumeProps) {
  return (
    <Section
      title="Резюме"
      lead="Опыт, стек и образование в одном файле. Удобно сохранить или переслать коллегам"
      tone="yellow"
    >
      <div className={styles.download}>
        <ButtonLink href={downloadUrl}>{'Скачать резюме'}</ButtonLink>

        <p>
          {`PDF, ${formatFileSize(sizeBytes)}. Обновлено `}
          <time dateTime={updatedOn}>{formatDate(updatedOn)}</time>
        </p>
      </div>
    </Section>
  );
}
