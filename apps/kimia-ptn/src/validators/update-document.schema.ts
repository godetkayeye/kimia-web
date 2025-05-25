import {z} from "zod";

// form zod validation schema
export const updateDocumentSchema = z.object({
    name: z.string().min(3, { message: "Le nom du document doit contenir au moins 3 caractères" }).optional(),
    type: z.string().optional(),
    priority: z.string().optional(),
    department: z.string().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
});

// generate form types from zod validation schema
export type UpdateDocumentInput = z.infer<typeof updateDocumentSchema>;
