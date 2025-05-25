import { z } from "zod";

export const mobileCashFormSchema = z.object({
    operator: z.string(),
    reference: z.string().optional(),
    currency: z.string(),
})

export type MobileCashFormSchema = z.infer<typeof mobileCashFormSchema>;
