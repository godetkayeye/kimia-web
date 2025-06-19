import { z } from 'zod';
import { messages } from '@/config/messages';
import { fileSchema } from './common-rules';
import { BoxType } from '@core/types/box'

// Schema pour les soldes initiaux
const initialBalanceSchema = z.object({
  currency: z.string().min(1, { message: messages.currencyIsRequired }),
  currencyCode: z.string().optional(),
  amount: z.coerce.number().min(0, { message: messages.amountMustBePositive }),
});

// form zod validation schema
export const boxFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: messages.nameIsRequired })
    .max(50, { message: messages.maxLength(50) }),
  
  description: z
    .string()
    .max(255, { message: messages.maxLength(255) })
    .optional(),
  
  type: z.nativeEnum(BoxType, {
    required_error: messages.typeIsRequired,
  }),
  
  logo: fileSchema.optional(),
  
  initialBalances: z
    .array(initialBalanceSchema)
    .optional()
    .default([]),
  
  refSyntax: z
    .string()
    .max(255, { message: messages.maxLength(255) })
    .optional(),
  
  refCounter: z
    .number()
    .int()
    .min(0, { message: messages.counterMustBePositive })
    .optional()
    .default(0),

  allowedCurrencies: z
    .array(z.string())
    .min(1, { message: messages.atLeastOneCurrency })
    .default([]),
  
  isActive: z.boolean().optional().default(true),
});

// generate form types from zod validation schema
export type CreateBoxInput = z.infer<typeof boxFormSchema>;