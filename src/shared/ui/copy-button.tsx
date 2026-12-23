'use client';

import { useCopyToClipboard } from 'react-stateful-hooks';

import styles from './copy-button.module.css';

const COPIED_LABEL = 'Скопировано';

interface CopyButtonProps {
  value: string;
  label: string;
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const [copy, { copied }] = useCopyToClipboard();

  return (
    <button
      type="button"
      className={styles.button}
      data-copied={copied}
      onClick={() => void copy(value)}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden>
        <g className={styles.sheets}>
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5 15a2 2 0 0 1-1-1.7V6.5A2.5 2.5 0 0 1 6.5 4h6.8A2 2 0 0 1 15 5" />
        </g>
        <path className={styles.check} d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} />
      </svg>
      {/* Обе подписи лежат в одной ячейке: ширину задаёт длинная, и кнопка не прыгает. */}
      <span className={styles.labels} aria-live="polite">
        <span className={styles.idle}>{label}</span>
        <span className={styles.done}>{COPIED_LABEL}</span>
      </span>
    </button>
  );
}
