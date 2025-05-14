import { z } from 'zod';

// form zod validation schema
export const projectFormSchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  actualBudget: z.string().optional(),
  startDate: z.date().optional(),
  plannedEndDate: z.date().optional(),
});

// generate form types from zod validation schema
export type ProjectFormInput = z.infer<typeof projectFormSchema>;
