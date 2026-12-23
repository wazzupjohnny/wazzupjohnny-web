export const ENDPOINTS = {
  projects: '/api/v1/projects/',
  articles: '/api/v1/articles/',
  principles: '/api/v1/principles/',
  hobbies: '/api/v1/hobbies/',
  article: (slug: string) => `/api/v1/articles/${slug}/`,
} as const;
