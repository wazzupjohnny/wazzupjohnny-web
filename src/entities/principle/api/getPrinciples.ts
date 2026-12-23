import { ENDPOINTS, fetchStatic } from '@/shared/api';

import { principleListSchema, type Principle } from '../model/schema';

export function getPrinciples(): Promise<Principle[]> {
  return fetchStatic(ENDPOINTS.principles, principleListSchema);
}
