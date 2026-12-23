'use client';

import type { CSSProperties } from 'react';

import type { TechnologyUsage } from '@/entities/project';

import { usePillWorld } from '../model/use-pill-world';
import styles from './tech-playground.module.css';

const PILL_SIZE_REM = { min: 0.9375, max: 2.5 } as const;

/** Корень сглаживает разрыв между React в десятках проектов и редкими технологиями. */
const getPillSize = (projectCount: number, maxCount: number) => {
  const { min, max } = PILL_SIZE_REM;
  return min + (max - min) * Math.sqrt(projectCount / maxCount);
};

interface TechPlaygroundProps {
  technologies: readonly TechnologyUsage[];
}

export function TechPlayground({ technologies }: TechPlaygroundProps) {
  const { containerRef, isActive, shuffle, reset } = usePillWorld();
  const maxCount = Math.max(...technologies.map(({ projectCount }) => projectCount));

  return (
    <>
      <ul ref={containerRef} className={styles.pit}>
        {technologies.map(({ name, projectCount }) => (
          <li
            key={name}
            className={styles.pill}
            style={
              { '--size': `${getPillSize(projectCount, maxCount)}rem` } as CSSProperties
            }
          >
            {name}
          </li>
        ))}
      </ul>
      {isActive && (
        <div className={styles.controls}>
          <button type="button" className={styles.control} onClick={shuffle}>
            Подбросить
          </button>
          <button type="button" className={styles.control} onClick={reset}>
            Вернуть как было
          </button>
        </div>
      )}
    </>
  );
}
