import clsx from 'clsx';
import { useId, type ReactNode } from 'react';

import { Container } from '../Container';
import styles from './Section.module.scss';

interface SectionProps {
  title: string;
  children: ReactNode;
  lead?: string;
  action?: ReactNode;
  tone?: 'paper' | 'yellow' | 'blue' | 'ink';
}

export function Section({ title, children, lead, action, tone = 'paper' }: SectionProps) {
  const titleId = useId();

  return (
    <section className={clsx(styles.section, styles[tone])} aria-labelledby={titleId}>
      <Container>
        <header className={clsx(styles.header, 'reveal')}>
          <div>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {lead && <p className={styles.lead}>{lead}</p>}
          </div>
          {action}
        </header>
        {children}
      </Container>
    </section>
  );
}
