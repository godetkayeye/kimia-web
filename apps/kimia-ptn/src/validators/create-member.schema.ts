import {z} from "zod";

// form zod validation schema
export const createMemberSchema =
    z.object({
        lastName: z.string().min(3),
        postName: z.string().min(3),
        firstName: z.string().min(3),
        email: z.string().email(),
        phone: z.string(),
        profile: z.string(),
        office: z.string(),
        plainPassword: z.string().optional(),
    });

// generate form types from zod validation schema
export type CreateMemberInput = z.infer<typeof createMemberSchema>;
