'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { AUTHOR, ROUTES } from '@/shared/config';
import { getAriaCurrent } from '@/shared/lib';
import { Container } from '@/shared/ui';

import styles from './SiteHeader.module.scss';

const NAVIGATION = [
  { label: 'Проекты', href: ROUTES.projects },
  { label: 'Статьи', href: ROUTES.articles },
  { label: 'Контакты', href: ROUTES.contacts },
] as const;

const LOGO_SIZE = 40;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href={ROUTES.home}>
          <Image
            className={styles.logo}
            src="/icons/android-chrome-192x192.png"
            alt=""
            width={LOGO_SIZE}
            height={LOGO_SIZE}
          />
          <span className={styles.name}>{AUTHOR.name}</span>
        </Link>

        <nav aria-label="Основная навигация">
          <ul className={styles.links}>
            {NAVIGATION.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} aria-current={getAriaCurrent(pathname, href)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
