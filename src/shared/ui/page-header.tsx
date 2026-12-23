import Image from 'next/image';
import type { ReactNode } from 'react';

import pixelCat from '@/shared/assets/pixel-cat.webp';

import { Container } from './container';
import styles from './page-header.module.css';

interface PageHeaderProps {
  title: string;
  lead: string;
  children?: ReactNode;
}

export function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        {children}
        <Image className={styles.cat} src={pixelCat} alt="" />
      </Container>
    </header>
  );
}
