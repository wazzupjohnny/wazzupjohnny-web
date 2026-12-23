import clsx from 'clsx';
import Link from 'next/link';
import type { ReactNode } from 'react';

import styles from './ButtonLink.module.scss';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline';
}

export function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link href={href} className={clsx(styles.button, styles[variant])}>
      {children}
    </Link>
  );
}
