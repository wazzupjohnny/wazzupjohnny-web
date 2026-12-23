'use client';

import { useDispatch } from 'react-redux';

import {
  getPopularTechnologies,
  ProjectCard,
  ProjectRow,
  type Project,
} from '@/entities/project';
import { pluralize } from '@/shared/lib';

import {
  filterReset,
  queryChanged,
  technologyToggled,
} from '../model/project-filter-slice';
import { useProjectCatalog } from '../model/use-project-catalog';
import styles from './project-catalog.module.css';

/** Технологии из одного-двух проектов только засоряли бы фильтр. */
const MIN_TECHNOLOGY_USAGE = 3;
const PROJECT_FORMS = { one: 'проект', few: 'проекта', many: 'проектов' };

interface ProjectCatalogProps {
  initialProjects: readonly Project[];
}

export function ProjectCatalog({ initialProjects }: ProjectCatalogProps) {
  const dispatch = useDispatch();
  const { projects, visibleProjects, query, technologies } =
    useProjectCatalog(initialProjects);
  const isFiltered = query !== '' || technologies.length > 0;

  return (
    <>
      <search className={styles.controls}>
        <label className={styles.search}>
          Поиск
          <input
            type="search"
            value={query}
            placeholder="Название, описание или технология"
            onChange={(event) => dispatch(queryChanged(event.target.value))}
          />
        </label>

        <fieldset className={styles.technologies}>
          <legend>Технологии</legend>
          {getPopularTechnologies(projects, MIN_TECHNOLOGY_USAGE).map(({ name }) => (
            <button
              key={name}
              type="button"
              className={styles.technology}
              aria-pressed={technologies.includes(name)}
              onClick={() => dispatch(technologyToggled(name))}
            >
              {name}
            </button>
          ))}
        </fieldset>
      </search>

      <div className={styles.status}>
        <p role="status">
          {visibleProjects.length > 0
            ? pluralize(visibleProjects.length, PROJECT_FORMS)
            : 'Ничего не нашлось'}
        </p>
        {isFiltered && (
          <button
            type="button"
            className={styles.reset}
            onClick={() => dispatch(filterReset())}
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      <ul className={styles.grid}>
        {visibleProjects
          .filter(({ coverUrl }) => coverUrl)
          .map((project) => (
            <li key={project.slug} className="reveal">
              <ProjectCard project={project} />
            </li>
          ))}
      </ul>
      <ul>
        {visibleProjects
          .filter(({ coverUrl }) => !coverUrl)
          .map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
      </ul>
    </>
  );
}
