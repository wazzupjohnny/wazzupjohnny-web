interface Course {
  title: string;
  url?: string;
}

interface School {
  name: string;
  courses: readonly Course[];
}

interface StackGroup {
  title: string;
  items: readonly string[];
}

const FREE_CODE_CAMP_URL = 'https://www.freecodecamp.org/certification/eugene.pokalyuk';

export const STACK_GROUPS: readonly StackGroup[] = [
  { title: 'Основа', items: ['React', 'Next.js', 'TypeScript', 'JavaScript'] },
  {
    title: 'Состояние и данные',
    items: [
      'Redux Toolkit',
      'RTK Query',
      'RxJS',
      'Redux-Saga',
      'MobX',
      'WebSocket',
      'Zod',
    ],
  },
  {
    title: 'Интерфейс',
    items: [
      'CSS Modules',
      'SCSS',
      'Tailwind CSS',
      'Material UI',
      'Radix UI',
      'Framer Motion',
    ],
  },
  {
    title: 'Сборка и тесты',
    items: ['Vite', 'Webpack', 'ESLint', 'Vitest', 'Jest', 'Cypress'],
  },
  {
    title: 'Инфраструктура',
    items: ['Git', 'GitHub', 'GitLab', 'Jenkins', 'Nginx'],
  },
];

export const SCHOOLS: readonly School[] = [
  {
    name: 'Яндекс Практикум',
    courses: [
      { title: 'React-разработчик', url: 'https://disk.yandex.ru/i/o1DRmeVlnRJDNg' },
    ],
  },
  {
    name: 'freeCodeCamp',
    courses: [
      {
        title: 'Front End Development Libraries',
        url: `${FREE_CODE_CAMP_URL}/front-end-development-libraries`,
      },
      {
        title: 'JavaScript Algorithms and Data Structures',
        url: `${FREE_CODE_CAMP_URL}/javascript-algorithms-and-data-structures`,
      },
      {
        title: 'Responsive Web Design',
        url: `${FREE_CODE_CAMP_URL}/responsive-web-design`,
      },
    ],
  },
  {
    name: 'HTML Academy',
    courses: [
      {
        title: 'React, JavaScript, вёрстка и бэкенд: 7 курсов',
        url: 'https://htmlacademy.ru/profile/eugenepokalyuk',
      },
    ],
  },
  {
    name: 'Skillbox',
    courses: [{ title: 'Веб-вёрстка' }, { title: 'JavaScript' }, { title: 'Node.js' }],
  },
];
