import type { Metadata } from 'next';

import { AUTHOR, CONTACT_LINKS, ROUTES } from '@/shared/config';
import { Container, CopyButton, PageHeader } from '@/shared/ui';

import styles from './page.module.scss';

const TITLE = 'Контакты';
const DESCRIPTION = 'Есть проект, ищете фронтендера или просто хотите поболтать? Пишите!';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTES.contacts },
};

export default function ContactsPage() {
  return (
    <>
      <PageHeader title={TITLE} lead={DESCRIPTION} />
      <Container className={styles.content}>
        <dl>
          <div className={styles.row}>
            <dt>Почта</dt>
            <dd className={styles.email}>
              <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>
              <CopyButton value={AUTHOR.email} label="Скопировать адрес" />
            </dd>
          </div>
          {CONTACT_LINKS.map(({ label, handle, href }) => (
            <div key={href} className={styles.row}>
              <dt>{label}</dt>
              <dd>
                <a href={href} target="_blank" rel="noreferrer">
                  {handle}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </>
  );
}
