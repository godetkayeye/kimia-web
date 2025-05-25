import { z } from 'zod';
import { messages } from '@/config/messages';

// form zod validation schema
export const profileFormSchema = z.object({
  label: z.string().min(1, { message: messages.profileNameRequired }),
  description: z.string().optional(),
  permissions: z.array(z.string()).min(1, { message: messages.permissionsRequired }),
  isActive: z.boolean().default(true),
});

// generate form types from zod validation schema
export type ProfileFormInput = z.infer<typeof profileFormSchema>;

export const defaultValues = {
  label: '',
  description: '',
  permissions: [],
  isActive: true,
};