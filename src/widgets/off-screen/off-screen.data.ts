import type { StaticImageData } from 'next/image';

import astra from '@/shared/assets/astra.webp';
import boardGames from '@/shared/assets/board-games.webp';
import phone from '@/shared/assets/phone.webp';
import snowboard from '@/shared/assets/snowboard.webp';

interface Snapshot {
  title: string;
  text: string;
  image: StaticImageData;
  alt: string;
  link?: { label: string; href: string };
}

export const SNAPSHOTS: readonly Snapshot[] = [
  {
    title: 'Астра',
    text: 'Абиссинская кошка и лицо этого сайта. У неё даже есть свой канал.',
    image: astra,
    alt: 'Рыжая абиссинская кошка Астра на вытянутой татуированной руке',
    link: { label: 'Канал Астры', href: 'https://t.me/astralovers' },
  },
  {
    title: '50,8 км/ч',
    text: 'Мой рекорд на сноуборде, поставил 30 ноября 2026 года. Ещё катаюсь на скейте.',
    image: snowboard,
    alt: 'Сноубордист на склоне, внизу заснеженная долина',
  },
  {
    title: 'Настолки',
    text: 'Люблю игры, где надо думать наперёд. Астра следит за правилами.',
    image: boardGames,
    alt: 'Кошка выглядывает из-за стола с настольной игрой',
  },
  {
    title: 'И ещё',
    text: 'Кофе через воронку V60, китайский чай, тяжёлая музыка и скетчбук на столе.',
    image: phone,
    alt: 'Евгений с телефонной трубкой в розовой будке',
  },
];
