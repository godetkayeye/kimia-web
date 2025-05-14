import {z} from 'zod';
import {messages} from '@/config/messages';

export const reportFormSchema = z.object({
    label: z.string().min(1, {message: messages.nameIsRequired}),
    office: z.string().optional(),
    user: z.string().optional(),
    startDate: z.date({
        required_error: messages.startDateIsRequired,
    }).optional(),
    endDate: z.date({
        required_error: messages.endDateIsRequired,
    }).optional(),
});

// generate form types from zod validation schema
export type ReportFormInput = z.infer<typeof reportFormSchema>;
