import { describe, expect, it } from 'vitest';

import type { Project } from '../model/schema';
import { filterProjects } from './filter-projects';
import { getPopularTechnologies } from './get-popular-technologies';

const createProject = (overrides: Partial<Project>): Project => ({
  slug: 'project',
  title: 'Проект',
  description: '',
  year: 2026,
  liveUrl: null,
  sourceUrl: null,
  coverUrl: null,
  isFeatured: false,
  technologies: [],
  ...overrides,
});

const shop = createProject({ title: 'Магазин', technologies: ['React', 'Next.js'] });
const blog = createProject({ title: 'Блог', technologies: ['React', 'Astro'] });
const projects = [shop, blog];

describe('filterProjects', () => {
  it('без условий возвращает всё', () => {
    expect(filterProjects(projects, { query: '', technologies: [] })).toEqual(projects);
  });

  it('требует все выбранные технологии сразу', () => {
    expect(
      filterProjects(projects, { query: '', technologies: ['React', 'Astro'] }),
    ).toEqual([blog]);
  });

  it('ищет без учёта регистра и пробелов по краям', () => {
    expect(filterProjects(projects, { query: '  МАГАЗ ', technologies: [] })).toEqual([
      shop,
    ]);
    expect(filterProjects(projects, { query: 'astro', technologies: [] })).toEqual([
      blog,
    ]);
  });
});

describe('getPopularTechnologies', () => {
  it('сортирует по частоте и отбрасывает редкие', () => {
    expect(getPopularTechnologies(projects, 1)[0]?.name).toBe('React');
    expect(getPopularTechnologies(projects, 2)).toEqual([
      { name: 'React', projectCount: 2 },
    ]);
  });
});
