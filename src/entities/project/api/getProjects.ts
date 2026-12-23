import { ENDPOINTS, fetchStatic } from '@/shared/api';

import { projectListSchema, type Project } from '../model/schema';

export function getProjects(): Promise<Project[]> {
  return fetchStatic(ENDPOINTS.projects, projectListSchema);
}
