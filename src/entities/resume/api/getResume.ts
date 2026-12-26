import { ENDPOINTS, fetchStatic } from '@/shared/api';

import { resumeResponseSchema, type Resume } from '../model/schema';

export async function getResume(): Promise<Resume | null> {
  const { resume } = await fetchStatic(ENDPOINTS.resume, resumeResponseSchema);

  return resume;
}
