import {z} from "zod";
import {fileSchema} from "@/validators/common-rules.ts";

// form zod validation schema
export const updateDocumentSchema =
    z.object({
        label: z.string().min(3).optional(),
        type: z.string().optional(),
        priority: z.string().optional(),
    });

// generate form types from zod validation schema
export type updateDocumentInput = z.infer<typeof updateDocumentSchema>;
