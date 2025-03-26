import { z } from 'zod';
import { BoxType } from '@/config/enums';

export const boxFormSchema = z.object({
    name: z.string().min(1, "Le nom est requis"),
    description: z.string().optional(),
    type: z.nativeEnum(BoxType, {
        required_error: "Le type de caisse est requis",
        invalid_type_error: "Type de caisse invalide",
    }),
    currency: z.string().min(1, "La devise est requise"),
    balance: z.coerce.number().min(0, "La balance ne peut pas être négative"),
    isActive: z.boolean().default(true),
});

export type CreateBoxInput = z.infer<typeof boxFormSchema>;
