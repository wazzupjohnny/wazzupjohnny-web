import clsx from 'clsx';

import styles from './Marquee.module.scss';

/** Две одинаковые дорожки, чтобы не было видно стыка */
const TRACKS = ['first', 'second'] as const;

interface MarqueeProps {
  items: readonly string[];
  className?: string | undefined;
}

/** Бегущая строка, скрыта от скринридеров */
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
