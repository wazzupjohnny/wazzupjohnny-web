import type { Metadata } from 'next';

import { ROUTES } from '@/shared/config';
import { ButtonLink, PageHeader } from '@/shared/ui';

import styles from './not-found.module.scss';

export const metadata: Metadata = { title: 'Страница не найдена' };

export default function NotFoundPage() {
  return (
    <PageHeader
      title="Страница не найдена"
      lead="Астра искала под диваном и на шкафу. Возможно, в адресе опечатка."
    >
      <div className={styles.action}>
        <ButtonLink href={ROUTES.home}>На главную</ButtonLink>
      </div>
    </PageHeader>
  );
}
