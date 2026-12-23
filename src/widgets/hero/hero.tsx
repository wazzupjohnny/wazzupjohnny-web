import Image from 'next/image';

import portrait from '@/shared/assets/portrait.webp';
import { AUTHOR, ROUTES, SOCIAL_LINKS } from '@/shared/config';
import { ButtonLink, Container, Marquee } from '@/shared/ui';

import styles from './Hero.module.scss';

const TICKER_ITEMS = ['React', 'TypeScript', 'Next.js', 'Redux', 'RxJS'];

export function Hero() {
  return (
    <section className={styles.hero}>
      <Marquee className={styles.ticker} items={TICKER_ITEMS} />

      <Image className={styles.portrait} src={portrait} alt={AUTHOR.name} preload />

      <Container className={styles.content}>
        <h1 className={styles.title}>
          {AUTHOR.name.split(' ').map((word) => (
            <span key={word}>{word} </span>
          ))}
        </h1>

        <p className={styles.lead}>
          {
            'Фронтенд-разработчик. Собираю быстрые интерфейсы, которыми приятно пользоваться, и пишу код, который не стыдно открыть через год'
          }
        </p>

        <div className={styles.actions}>
          <ButtonLink href={ROUTES.projects}>{'Смотреть проекты'}</ButtonLink>

          <ButtonLink href={SOCIAL_LINKS.telegram} variant="outline">
            {'Написать в Telegram'}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
