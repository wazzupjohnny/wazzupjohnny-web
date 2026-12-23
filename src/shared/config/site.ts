export const SITE = {
  url: 'https://wazzupjohnny.ru',
  title: 'Евгений Покалюк — фронтенд-разработчик',
  description:
    'Портфолио фронтенд-разработчика Евгения Покалюка: проекты на React, TypeScript и Next.js, статьи и контакты.',
  locale: 'ru_RU',
  sourceUrl: 'https://github.com/wazzupjohnny/wazzupjohnny-web',
} as const;

export const AUTHOR = {
  name: 'Евгений Покалюк',
  jobTitle: 'Фронтенд-разработчик',
  email: 'eugene.pokalyuk@gmail.com',
} as const;

export const SOCIAL_LINKS = {
  telegram: 'https://t.me/wazzupjohnny',
  github: 'https://github.com/eugenepokalyuk',
  npm: 'https://www.npmjs.com/~wazzupjohnny',
  telegramChannel: 'https://t.me/wazzupjohnny_channel',
} as const;

/** Общий список для подвала и страницы контактов. */
export const CONTACT_LINKS = [
  { label: 'Telegram', handle: '@wazzupjohnny', href: SOCIAL_LINKS.telegram },
  { label: 'GitHub', handle: 'eugenepokalyuk', href: SOCIAL_LINKS.github },
  { label: 'npm', handle: '~wazzupjohnny', href: SOCIAL_LINKS.npm },
  {
    label: 'Канал в Telegram',
    handle: '@wazzupjohnny_channel',
    href: SOCIAL_LINKS.telegramChannel,
  },
] as const;
