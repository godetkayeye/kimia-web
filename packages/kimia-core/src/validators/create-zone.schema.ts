import { z } from 'zod';
import { ShippingZoneTypeEnum, ZoneTypeEnum } from '@core/types/zone'

// Schéma pour la création/édition d'une zone
export const createZoneSchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional(),
  requiresAttendanceTracking: z.boolean().default(false),
  type: z.nativeEnum(ZoneTypeEnum),
  address: z.string().nullable().optional(),
  deliveryZoneType: z.nativeEnum(ShippingZoneTypeEnum).nullable().optional(),
  deliveryFeeMultiplier: z.number().nullable().optional(),
  keywords: z.string().optional().transform(val => 
    val ? val.split(',').map(k => k.trim()) : []
  ),
  parentZone: z.string().nullable().optional(),
  geoCoordinates: z.tuple([z.number(), z.number()]).nullable().optional(),
  boundaries: z.array(z.any()).default([]),
  isActive: z.boolean().default(true),
});

export type CreateZoneInput = z.infer<typeof createZoneSchema>;