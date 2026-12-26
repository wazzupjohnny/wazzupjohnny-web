import { z } from 'zod';

const resumeSchema = z.object({
  downloadUrl: z.url(),
  sizeBytes: z.number().int().positive(),
  updatedOn: z.iso.date(),
});

/** Если резюме не загружено или скрыто, приходит null */
export const resumeResponseSchema = z.object({ resume: resumeSchema.nullable() });

export type Resume = z.infer<typeof resumeSchema>;
