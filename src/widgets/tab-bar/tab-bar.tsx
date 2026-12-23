'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ROUTES } from '@/shared/config';
import { getAriaCurrent } from '@/shared/lib';

import { TabBarIcon, type TabBarIconName } from './tab-bar-icon';
import styles from './tab-bar.module.css';

interface Tab {
  label: string;
  href: string;
  icon: TabBarIconName;
}

/** Каждый массив это отдельный блок кнопок */
const ISLANDS: readonly (readonly Tab[])[] = [
  [{ label: 'Проекты', href: ROUTES.projects, icon: 'projects' }],
  [
    { label: 'Главная', href: ROUTES.home, icon: 'home' },
    { label: 'Статьи', href: ROUTES.articles, icon: 'articles' },
  ],
  [{ label: 'Контакты', href: ROUTES.contacts, icon: 'contacts' }],
];

/** Меню для телефонов */
export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Основная навигация">
      {ISLANDS.map((tabs) => (
        <ul key={tabs[0]?.href} className={styles.island}>
          {tabs.map(({ label, href, icon }) => {
            const ariaCurrent = getAriaCurrent(pathname, href);

            return (
              <li key={href}>
                <Link
                  className={styles.tab}
                  href={href}
                  aria-label={label}
                  aria-current={ariaCurrent}
                  onClick={() => {
                    // Нажали на открытую вкладку, скроллим наверх
                    if (ariaCurrent === 'page') window.scrollTo({ top: 0 });
                  }}
                >
                  <TabBarIcon name={icon} />
                </Link>
              </li>
            );
          })}
        </ul>
      ))}
    </nav>
  );
}
