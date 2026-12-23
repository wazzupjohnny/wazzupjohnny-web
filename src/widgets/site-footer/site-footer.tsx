'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import pixelCat from '@/shared/assets/pixel-cat.webp';
import { AUTHOR, CONTACT_LINKS, ROUTES, SITE } from '@/shared/config';
import { Container, CopyButton, Marquee } from '@/shared/ui';

import styles from './site-footer.module.css';

const MARQUEE_ITEMS = [
  'Есть проект?',
  'Ищете фронтендера?',
  'Просто поболтать?',
  'Пишите!',
];

export function SiteFooter() {
  // На странице контактов те же данные уже в основном блоке.
  const hasContacts = usePathname() !== ROUTES.contacts;

  return (
    <footer className={styles.footer}>
      <Marquee className={styles.marquee} items={MARQUEE_ITEMS} />
      <Container className={clsx(styles.inner, !hasContacts && styles.compact)}>
        {hasContacts && (
          <>
            <h2 className={styles.title}>Напишите мне</h2>
            <div className={styles.email}>
              <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>
              <CopyButton value={AUTHOR.email} label="Скопировать адрес" />
            </div>
            <ul className={styles.links}>
              {CONTACT_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className={styles.source}>
          Исходный код сайта открыт <a href={SITE.sourceUrl}>на GitHub</a>
        </p>
        {hasContacts && <Image className={styles.cat} src={pixelCat} alt="" />}
      </Container>
    </footer>
  );
}
