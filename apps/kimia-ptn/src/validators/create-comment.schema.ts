import {z} from "zod";

// form zod validation schema
export const createCommentSchema =
    z.object({
        message: z.string().min(2),
        scope: z.array(
            z.object({
                type: z.string(),
                ids: z.string().array()
            })
        ).min(1),
    });

// generate form types from zod validation schema
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
