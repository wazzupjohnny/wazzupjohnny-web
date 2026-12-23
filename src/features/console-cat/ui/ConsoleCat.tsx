'use client';

import { useEffect } from 'react';

import { type Astra, createAstra, GREETING } from '../model/astra';

declare global {
  interface Window {
    astra?: Astra;
  }
}

function print(text: string) {
  console.log(`%c${text}`, 'font-family: monospace; font-size: 14px');
}

/** Пасхалка для тех, кто открыл консоль */
export function ConsoleCat() {
  useEffect(() => {
    // В dev эффект срабатывает дважды
    if (window.astra) return;

    window.astra = createAstra({ print, openLink: (url) => window.location.assign(url) });
    print(GREETING);
  }, []);

  return null;
}
