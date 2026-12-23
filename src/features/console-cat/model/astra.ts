import { AUTHOR } from '@/shared/config';

const PETS_LIMIT = 5;
const LETTER_SUBJECT = 'Нашёл вас через консоль';

export const GREETING = String.raw`
 /\_/\
( o.o )   Мяу. Я Астра, слежу тут за порядком
 > ^ <    Раз ты полез в консоль, мы сработаемся

Попробуй: astra.help()
`;

const HELP = `
astra.help()   этот список
astra.pet()    погладить
astra.bugs()   поискать баги
astra.speed()  узнать скорость
astra.hire()   позвать Женю на работу
`;

interface AstraOptions {
  print: (text: string) => void;
  openLink: (url: string) => void;
}

/** Команды всегда что-то возвращают, иначе консоль допишет undefined */
export function createAstra({ print, openLink }: AstraOptions) {
  let pets = 0;

  return {
    help: () => {
      // Возвращать список нельзя, консоль покажет \n вместо переносов
      print(HELP);
      return 'Мяу';
    },
    pet: () => {
      pets += 1;
      return pets % PETS_LIMIT === 0 ? 'Хватит, иди работай' : 'Мррр';
    },
    bugs: () => 'Багов нет. Есть кошка, которая прошлась по клавиатуре',
    speed: () => '50,8 км/ч на сноуборде. Сайт грузится быстрее',
    hire: () => {
      openLink(`mailto:${AUTHOR.email}?subject=${encodeURIComponent(LETTER_SUBJECT)}`);
      return `Отличный выбор! Астра одобряет. Если письмо не открылось: ${AUTHOR.email}`;
    },
    // В help её нет, пусть сами найдут
    sudo: () => 'Недостаточно прав. Права тут только у кошки',
  };
}

export type Astra = ReturnType<typeof createAstra>;
