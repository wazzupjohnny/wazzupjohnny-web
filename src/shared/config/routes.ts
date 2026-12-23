/** Публичные адреса сайта. Они проиндексированы, поэтому менять их нельзя. */
export const ROUTES = {
  home: '/',
  projects: '/projects/',
  articles: '/articles/',
  contacts: '/contacts/',
  article: (slug: string) => `/articles/${slug}/`,
} as const;
