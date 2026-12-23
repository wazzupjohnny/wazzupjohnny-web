import { z } from 'zod';

/** Next.js подставляет переменную, только если писать её целиком */
export const API_URL = z
  .url({ error: 'Задайте NEXT_PUBLIC_API_URL' })
  .parse(process.env.NEXT_PUBLIC_API_URL);
