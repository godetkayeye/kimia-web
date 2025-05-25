import {z} from "zod";

// form zod validation schema
export const createSchema =
    z.object({
        label: z.string().min(3),
        permissions: z.string().array(),
        isActive: z.boolean().optional()
    });

// generate form types from zod validation schema
export type CreateInput = z.infer<typeof createSchema>;
