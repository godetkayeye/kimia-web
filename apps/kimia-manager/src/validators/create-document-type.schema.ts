import {z} from "zod";

// form zod validation schema
export const createDocumentTypeSchema = z.object({
    name: z.string().min(3, { message: "Le nom doit contenir au moins 3 caractères" }),
    code: z.string().min(1, { message: "Le code est requis" }).max(10, { message: "Le code ne doit pas dépasser 10 caractères" }),
    description: z.string().optional(),
    isActive: z.boolean().default(true),
});

// generate form types from zod validation schema
export type CreateDocumentTypeInput = z.infer<typeof createDocumentTypeSchema>;