import {z} from "zod";

// form zod validation schema
export const createDepartmentSchema =
    z.object({
        name: z.string().min(3),
        description: z.string(),
        isActive: z.boolean().default(true),
        departmentActions: z.array(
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
export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
