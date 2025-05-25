import {z} from "zod";

// form zod validation schema
export const updateMemberSchema =
    z.object({
        lastName: z.string().min(3).optional(),
        postName: z.string().min(3).optional(),
        firstName: z.string().min(3).optional(),
        phone: z.string().optional(),
        profile: z.string().optional(),
        office: z.string().optional(),
    });

// generate form types from zod validation schema
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>;
