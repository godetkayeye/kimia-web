import {z} from "zod";

// form zod validation schema
export const uploadDocumentSchema =
    z.object({
        label: z.string().optional(),
        file: z
            .instanceof(File)
            .or(z.array(z.instanceof(File)))
            .optional(),

    });

// generate form types from zod validation schema
export type UploadDocumentInput = z.infer<typeof uploadDocumentSchema>;
