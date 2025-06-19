import { z } from 'zod';
import { ShippingFeeMethodEnum } from '@core/types/department.ts'

// Schéma pour les zones de livraison personnalisées
const zoneSchema = z.object({
  pattern: z.string().min(1, 'Le motif de zone est requis'),
  fee: z.number().min(0, 'Les frais doivent être positifs')
});

// Schéma pour la configuration de livraison
const deliveryConfigSchema = z.object({
  flatRate: z.number().optional(),
  baseRate: z.number().optional(),
  ratePerKg: z.number().optional(),
  ratePerKm: z.number().optional(),
  timeBased: z.number().optional(),
  freeDeliveryThreshold: z.number().optional(),
  baseFee: z.number().optional(),
  feePerKg: z.number().optional(),
  zones: z.array(zoneSchema).default([])
});

// Schéma pour les actions spécifiques
const specificActionSchema = z.object({
  label: z.string().min(1, 'Le nom de l\'action est requis'),
  type: z.string().min(1, 'Le type d\'action est requis'),
  requirement: z.string().optional(),
  departmentToSendId: z.string().nullable().optional(),
  officeToSendId: z.string().nullable().optional(),
  statusToUpdate: z.string().nullable().optional(),
  notificationMessage: z.string().optional()
});

// Schéma principal pour la création/édition d'un département
export const createDepartmentSchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional(),
  isActive: z.boolean().default(true),
  parent: z.string().nullable().optional(),
  departmentType: z.string().nullable().optional(),
  isBookable: z.boolean().default(false),
  refSyntax: z.string().nullable().optional(),
  refCounter: z.number().nullable().optional(),
  defaultStockAlertThreshold: z.number().nullable().optional(),
  hasCustomDeliveryFees: z.boolean().default(false),
  baseDeliveryFee: z.number().nullable().optional(),
  deliveryFeeMethod: z.nativeEnum(ShippingFeeMethodEnum).nullable().optional(),
  deliveryConfig: deliveryConfigSchema.optional().default({}),
  deliveryZones: z.array(z.string()).default([]),
  specificActions: z.array(specificActionSchema).default([])
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;