export const ENDPOINTS = {
  projects: '/api/v1/projects/',
  articles: '/api/v1/articles/',
  principles: '/api/v1/principles/',
  hobbies: '/api/v1/hobbies/',
  resume: '/api/v1/resume/',
  article: (slug: string) => `/api/v1/articles/${slug}/`,
} as const;
