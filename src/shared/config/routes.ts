/** Адреса не менять, они уже в поиске */
export const ROUTES = {
  home: '/',
  projects: '/projects/',
  articles: '/articles/',
  contacts: '/contacts/',
  article: (slug: string) => `/articles/${slug}/`,
} as const;
