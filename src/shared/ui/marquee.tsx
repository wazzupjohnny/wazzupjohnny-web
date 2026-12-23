import clsx from 'clsx';

import styles from './marquee.module.css';

/** Одинаковые дорожки едут друг за другом, поэтому шов не виден. */
const TRACKS = ['first', 'second'] as const;

interface MarqueeProps {
  items: readonly string[];
  className?: string | undefined;
}

/** Декоративная бегущая строка. Скрыта от скринридеров: смысл всегда есть в тексте рядом. */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div className={clsx(styles.marquee, className)} aria-hidden>
      {TRACKS.map((track) => (
        <div key={track} className={styles.track}>
          {items.map((item) => (
            <span key={item} className={styles.item}>
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
