import type { Metadata } from 'next';

import { getProjects } from '@/entities/project';
import { ProjectCatalog } from '@/features/project-catalog';
import { ROUTES } from '@/shared/config';
import { Container, PageHeader } from '@/shared/ui';

import styles from './page.module.scss';

const TITLE = 'Проекты';
const DESCRIPTION =
  'Рабочие продукты, лендинги и открытый код. Выберите технологию или найдите проект по названию.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTES.projects },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader title={TITLE} lead={DESCRIPTION} />
      <Container className={styles.content}>
        <ProjectCatalog initialProjects={projects} />
      </Container>
    </>
  );
}
