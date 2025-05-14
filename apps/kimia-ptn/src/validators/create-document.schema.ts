import {z} from "zod";
import {fileSchema} from "@/validators/common-rules.ts";

// form zod validation schema
export const createDocumentSchema =
    z.object({
        label: z.string().min(3),
        type: z.string(),
        priority: z.string().optional(),
        office: z.string().optional(),
        file: z
            .instanceof(File)
            .or(z.array(z.instanceof(File)))
            .optional(),

    });

// generate form types from zod validation schema
export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
