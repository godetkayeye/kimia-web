import { z } from 'zod';
import { messages } from '@core/config/messages';
import { AddressTypeEnum } from '@core/types/address';

// Schéma de validation pour la création d'une adresse
export const createAddressSchema = z.object({
  // Informations de base de l'adresse
  number: z.string().min(1, { message: messages.numberIsRequired }),
  street: z.string().min(1, { message: messages.streetIsRequired }),
  city: z.string().min(1, { message: messages.cityIsRequired }),
  postalCode: z.string().min(1, { message: messages.zipCodeRequired }),
  country: z.string().min(1, { message: messages.countryIsRequired }),
  
  // Informations additionnelles (optionnelles)
  district: z.string().optional(),
  commune: z.string().optional(),
  
  // Informations de contact
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
  
  // Paramètres
  isDefault: z.boolean().default(false),
  type: z.nativeEnum(AddressTypeEnum).default(AddressTypeEnum.OTHER),
  
  // Coordonnées géographiques (optionnelles)
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  
  // Relations (optionnelles)
  client: z.string().optional(),
  member: z.string().optional(),
  organization: z.string().optional(),
});

// Type généré à partir du schéma Zod
export type CreateAddressInput = z.infer<typeof createAddressSchema>;