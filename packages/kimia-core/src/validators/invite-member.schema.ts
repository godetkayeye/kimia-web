import * as z from 'zod';

// form zod validation schema
export const inviteMemberSchema = z.object({
  email: z.string().email('Email invalide'),
  profile: z.string().optional(),
  message: z.string().optional(),
  expiresAt: z.string().optional(),
});

// generate form types from zod validation schema
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;
