import type { ZodType } from 'zod';

import { API_URL } from '@/shared/config';

/** Запрос при сборке. Если API упал, сборка тоже падает и на сайте остаётся старая версия */
export async function fetchStatic<T>(path: string, schema: ZodType<T>): Promise<T> {
  const url = new URL(path, API_URL);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${url} ответил ${response.status}`);
  }

  return schema.parse(await response.json());
}
