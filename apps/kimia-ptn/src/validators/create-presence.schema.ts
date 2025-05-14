import {z} from "zod";

// form zod validation schema
export const createPresenceSchema =
    z.object({
        user: z.string().optional(),
        notes: z.string(),
    });

// generate form types from zod validation schema
export type CreatePresenceInput = z.infer<typeof createPresenceSchema>;
