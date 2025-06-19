import {z} from "zod";

// form zod validation schema
export const createDocumentSchema = z.object({
    name: z.string().min(3, { message: "Le nom du document doit contenir au moins 3 caractères" }),
    type: z.string({ required_error: "Le type de document est requis" }),
    priority: z.string().optional().default("normal"),
    department: z.string().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
    file: z
        .instanceof(File)
        .or(z.array(z.instanceof(File)))
        .optional(),
});

// generate form types from zod validation schema
export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
