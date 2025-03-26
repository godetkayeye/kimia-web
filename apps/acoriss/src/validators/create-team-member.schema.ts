import { z } from 'zod';

// form zod validation schema
export const createTeamMemberSchema = z.object({
  email: z.string().email().optional(),
  role: z.string(),
});

// generate form types from zod validation schema
export type CreateTeamMemberInput = z.infer<typeof createTeamMemberSchema>;
