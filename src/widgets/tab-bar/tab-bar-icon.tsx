import styles from './tab-bar-icon.module.css';

/** shape закрашивается у активной вкладки */
const ICONS = {
  home: {
    shape: 'M5.5 9.7 12 4l6.5 5.7v8.8A1.5 1.5 0 0 1 17 20H7a1.5 1.5 0 0 1-1.5-1.5Z',
    detail: 'M9.75 19.5v-4.25a2.25 2.25 0 0 1 4.5 0v4.25',
    outline: 'M2.75 12.1 12 4l9.25 8.1',
  },
  projects: {
    shape:
      'M5.5 7.5h13A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5V10a2.5 2.5 0 0 1 2.5-2.5Z',
    detail: 'M3.5 13h17',
    outline: 'M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5',
  },
  articles: {
    shape:
      'M7.5 3.5h9A2.5 2.5 0 0 1 19 6v12a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18V6a2.5 2.5 0 0 1 2.5-2.5Z',
    detail: 'M9 8.5h6M9 12h6M9 15.5h3',
  },
  contacts: {
    shape:
      'M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5Z',
    detail: 'm4 7.5 8 6 8-6',
  },
} as const satisfies Record<string, { shape: string; detail: string; outline?: string }>;

export type TabBarIconName = keyof typeof ICONS;

interface TabBarIconProps {
  name: TabBarIconName;
}

export function TabBarIcon({ name }: TabBarIconProps) {
  const icon = ICONS[name];

  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden>
      {'outline' in icon && <path d={icon.outline} />}
      <path className={styles.shape} d={icon.shape} />
      <path className={styles.detail} d={icon.detail} />
    </svg>
  );
}
