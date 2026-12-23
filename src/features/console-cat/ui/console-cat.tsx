'use client';

import { useEffect } from 'react';

import { type Astra, createAstra, GREETING } from '../model/astra';

declare global {
  interface Window {
    astra?: Astra;
  }
}

/** Пасхалка для тех, кто открыл консоль */
export function ConsoleCat() {
  useEffect(() => {
    // В dev эффект срабатывает дважды
    if (window.astra) return;

    window.astra = createAstra((url) => window.location.assign(url));
    console.log(`%c${GREETING}`, 'font-family: monospace; font-size: 14px');
  }, []);

  return null;
}
