import { Section } from '@/shared/ui';

import { SCHOOLS, STACK_GROUPS } from './Background.data';
import styles from './Background.module.scss';

export function Background() {
  return (
    <Section title="Чем пользуюсь и где учился">
      <div className={styles.columns}>
        <div className="reveal">
          <h3 className={styles.heading}>{'Стек'}</h3>

          <dl>
            {STACK_GROUPS.map(({ title, items }) => (
              <div key={title} className={styles.group}>
                <dt>{title}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal">
          <h3 className={styles.heading}>{'Обучение'}</h3>

          <dl>
            {SCHOOLS.map(({ name, courses }) => (
              <div key={name} className={styles.group}>
                <dt>{name}</dt>

                <dd>
                  <ul>
                    {courses.map(({ title, url }) => (
                      <li key={title}>
                        {url ? (
                          <a href={url} target="_blank" rel="noreferrer">
                            {title}
                          </a>
                        ) : (
                          title
                        )}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
