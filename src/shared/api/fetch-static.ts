import type { ZodType } from 'zod';

import { API_URL } from '@/shared/config';

/**
 * Загружает данные во время сборки страниц.
 * Next.js хранит ответы между сборками, поэтому `prebuild` очищает этот кеш.
 * Ошибка намеренно останавливает сборку: на сайте останется прошлая рабочая версия.
 */
export async function fetchStatic<T>(path: string, schema: ZodType<T>): Promise<T> {
  const url = new URL(path, API_URL);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${url} ответил ${response.status}`);
  }

  return schema.parse(await response.json());
}
