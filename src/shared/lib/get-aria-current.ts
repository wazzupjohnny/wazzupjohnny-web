/** page для самой страницы, true для вложенных */
export function getAriaCurrent(
  pathname: string,
  href: string,
): 'page' | 'true' | undefined {
  if (pathname === href) return 'page';

  const isSection = href !== '/' && pathname.startsWith(href);
  return isSection ? 'true' : undefined;
}
