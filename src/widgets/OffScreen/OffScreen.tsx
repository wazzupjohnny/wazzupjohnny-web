import Image from 'next/image';

import type { Hobby } from '@/entities/hobby';
import { Section } from '@/shared/ui';

import styles from './OffScreen.module.scss';

const PHOTO_SIZE = { width: 800, height: 1000 } as const;

interface OffScreenProps {
  hobbies: readonly Hobby[];
}

export function OffScreen({ hobbies }: OffScreenProps) {
  return (
    <Section title="Когда закрываю ноутбук" tone="ink">
      <ul className={styles.board}>
        {hobbies.map(({ title, text, imageUrl, imageAlt, link }) => (
          <li key={imageUrl} className={styles.snapshot}>
            <Image
              className={styles.photo}
              src={imageUrl}
              alt={imageAlt}
              {...PHOTO_SIZE}
            />
            <h3 className={styles.title}>{title}</h3>

            <p>{text}</p>

            {link && (
              <a
                className={styles.link}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
