import { z } from 'zod';
import { OrganizationTypeEnum } from '@core/config/enums';
import { BillingPeriodEnum } from '@core/types/subscription';

export const createOrganizationSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  description: z.string().optional(),
  slogan: z.string().optional(),
  type: z.nativeEnum(OrganizationTypeEnum),
  size: z.number().int().positive().optional(),
  email: z.string().email({ message: 'Invalid email address' }),
  phone: z.string().optional(),
  website: z.string().url({ message: 'Invalid URL' }).optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  theme: z.any().optional(),
  subscriptionPlan: z.string().optional(),
  billingPeriod: z.nativeEnum(BillingPeriodEnum).optional(),
  locale: z.nativeEnum(Locale),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;