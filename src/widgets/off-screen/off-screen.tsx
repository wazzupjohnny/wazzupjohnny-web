import Image from 'next/image';

import { Section } from '@/shared/ui';

import { SNAPSHOTS } from './off-screen.data';
import styles from './off-screen.module.css';

export function OffScreen() {
  return (
    <Section title="Когда закрываю ноутбук" tone="ink">
      <ul className={styles.board}>
        {SNAPSHOTS.map(({ title, text, image, alt, link }) => (
          <li key={title} className={styles.snapshot}>
            <Image className={styles.photo} src={image} alt={alt} />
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
