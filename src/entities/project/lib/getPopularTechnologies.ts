import type { Project } from '../model/schema';

export interface TechnologyUsage {
  name: string;
  projectCount: number;
}

/** Частые технологии идут первыми */
export function getPopularTechnologies(
  projects: readonly Project[],
  minUsage: number,
): TechnologyUsage[] {
  const usage = new Map<string, number>();

  for (const technology of projects.flatMap((project) => project.technologies)) {
    usage.set(technology, (usage.get(technology) ?? 0) + 1);
  }

  return [...usage]
    .map(([name, projectCount]) => ({ name, projectCount }))
    .filter(({ projectCount }) => projectCount >= minUsage)
    .sort((first, second) => second.projectCount - first.projectCount);
}
