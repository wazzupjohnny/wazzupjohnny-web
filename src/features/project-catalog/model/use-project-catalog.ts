import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useDebouncedValue } from 'react-stateful-hooks';

import { filterProjects, useGetProjectsQuery, type Project } from '@/entities/project';

import { selectProjectFilter } from './project-filter-slice';

const SEARCH_DEBOUNCE_MS = 200;

/**
 * Страница открывается с проектами, собранными в HTML, а RTK Query подменяет их
 * свежими. Если API недоступен, каталог продолжает работать на исходных данных.
 */
export function useProjectCatalog(initialProjects: readonly Project[]) {
  const { data: projects = initialProjects } = useGetProjectsQuery();
  const { query, technologies } = useSelector(selectProjectFilter);
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);

  const visibleProjects = useMemo(
    () => filterProjects(projects, { query: debouncedQuery, technologies }),
    [projects, debouncedQuery, technologies],
  );

  return { projects, visibleProjects, query, technologies };
}
