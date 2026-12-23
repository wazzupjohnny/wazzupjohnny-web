import type { Project } from '../model/schema';

export interface ProjectFilter {
  query: string;
  technologies: readonly string[];
}

/** Оставляет проекты, где есть все выбранные технологии и совпадает текст запроса. */
export function filterProjects(
  projects: readonly Project[],
  { query, technologies }: ProjectFilter,
): Project[] {
  const normalizedQuery = query.trim().toLocaleLowerCase('ru');

  return projects.filter((project) => {
    const searchableText = [project.title, project.description, ...project.technologies]
      .join(' ')
      .toLocaleLowerCase('ru');

    return (
      technologies.every((technology) => project.technologies.includes(technology)) &&
      searchableText.includes(normalizedQuery)
    );
  });
}
