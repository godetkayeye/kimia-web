import {z} from "zod";

// form zod validation schema
export const createGoalSchema =
    z.object({
        label: z.string().min(3),
        description: z.string(),
        tasks: z.array(
            z.object({
                label: z.string(),
                dataset: z.array(z.string())
            })
        ).optional(),
    });

// generate form types from zod validation schema
export type CreateGoalInput = z.infer<typeof createGoalSchema>;
