import { baseApi, ENDPOINTS } from '@/shared/api';

import { projectListSchema, type Project } from '../model/schema';

const projectApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProjects: build.query<Project[], void>({
      query: () => ENDPOINTS.projects,
      transformResponse: (response: unknown) => projectListSchema.parse(response),
    }),
  }),
});

export const { useGetProjectsQuery } = projectApi;
