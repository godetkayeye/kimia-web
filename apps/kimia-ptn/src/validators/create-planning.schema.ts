import {z} from 'zod';
import {messages} from '@/config/messages';

export const planningFormSchema = z.object({
    id: z.string().optional(),
    title: z.string().min(1, {message: messages.nameIsRequired}),
    description: z.string().optional(),
    category: z.string().optional(),
    startDate: z.date({
        required_error: messages.startDateIsRequired,
    }),
    endDate: z.date({
        required_error: messages.endDateIsRequired,
    }),
    users: z.string().array()
});

// generate form types from zod validation schema
export type PlanningFormInput = z.infer<typeof planningFormSchema>;
