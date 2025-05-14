import {z} from "zod";

// form zod validation schema
export const createAssignmentSchema =
    z.object({
        user: z.string(),
        comment: z.string().nullable().optional(),
        status: z.string().nullable().optional(),
    });

// generate form types from zod validation schema
export type CreateAssignmentInput = z.infer<typeof createAssignmentSchema>;
