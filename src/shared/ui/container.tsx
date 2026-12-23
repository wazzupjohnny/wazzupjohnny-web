import clsx from 'clsx';
import type { ReactNode } from 'react';

import styles from './container.module.css';

interface ContainerProps {
  children: ReactNode;
  className?: string | undefined;
}

export function Container({ children, className }: ContainerProps) {
  return <div className={clsx(styles.container, className)}>{children}</div>;
}
