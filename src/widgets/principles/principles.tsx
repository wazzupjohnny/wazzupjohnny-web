import clsx from 'clsx';
import Link from 'next/link';

import type { Principle } from '@/entities/principle';
import { Section } from '@/shared/ui';

import styles from './Principles.module.scss';

interface PrinciplesProps {
  principles: readonly Principle[];
}

export function Principles({ principles }: PrinciplesProps) {
  return (
    <Section title="Как я пишу код" tone="blue">
      <ul>
        {principles.map(({ title, text, link }) => (
          <li key={title} className={clsx(styles.item, 'reveal')}>
            <h3 className={styles.title}>{title}</h3>

            <div>
              <p className={styles.text}>{text}</p>
              {link && (
                <Link className={styles.link} href={link.href}>
                  {link.label}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
