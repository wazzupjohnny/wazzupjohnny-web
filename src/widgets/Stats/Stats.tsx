import clsx from 'clsx';

import { Container } from '@/shared/ui';

import styles from './Stats.module.scss';

interface Stat {
  value: string;
  label: string;
}

interface StatsProps {
  stats: readonly Stat[];
}

export function Stats({ stats }: StatsProps) {
  return (
    <div className={styles.stats}>
      <Container>
        <dl className={styles.list}>
          {stats.map(({ value, label }) => (
            <div key={label} className={clsx(styles.item, 'reveal')}>
              <dt>{label}</dt>
              <dd className={styles.value}>{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
