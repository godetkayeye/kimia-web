import {z} from "zod";

// form zod validation schema
export const updateDocumentTypeSchema = z.object({
    name: z.string().min(3, { message: "Le nom doit contenir au moins 3 caractères" }).optional(),
    code: z.string().min(1, { message: "Le code est requis" }).max(10, { message: "Le code ne doit pas dépasser 10 caractères" }).optional(),
    description: z.string().optional(),
    isActive: z.boolean().optional(),
});

// generate form types from zod validation schema
export type UpdateDocumentTypeInput = z.infer<typeof updateDocumentTypeSchema>;