import { z } from 'zod';

/** Next.js подставляет значение при сборке только при прямом обращении к переменной. */
export const API_URL = z
  .url({ error: 'Задайте NEXT_PUBLIC_API_URL' })
  .parse(process.env.NEXT_PUBLIC_API_URL);
