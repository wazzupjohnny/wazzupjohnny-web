import { ENDPOINTS, fetchStatic } from '@/shared/api';

import { hobbyListSchema, type Hobby } from '../model/schema';

export function getHobbies(): Promise<Hobby[]> {
  return fetchStatic(ENDPOINTS.hobbies, hobbyListSchema);
}
