import {z} from "zod";

// form zod validation schema
export const createOfficeSchema =
    z.object({
        label: z.string().min(3),
        description: z.string(),
        active: z.boolean().default(true),
        action: z.array(
            z.object({
                label: z.string(),
                type: z.string(),
                requirement: z.string().optional(),
                officeToSendId: z.string().nullable().optional(),
                statusToUpdate: z.string().nullable().optional(),
            })
        ).optional(),
    });

// generate form types from zod validation schema
export type CreateOfficeInput = z.infer<typeof createOfficeSchema>;
