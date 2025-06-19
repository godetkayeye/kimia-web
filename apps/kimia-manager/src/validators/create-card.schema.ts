import { z } from 'zod'
import { CardStatusEnum } from '@core/types/card'

// Schéma pour les champs personnalisés
const customFieldSchema = z.object({
    key: z.string().min(1, 'La clé est requise'),
    value: z.string().optional()
})

// Schéma principal pour la création/édition de carte
export const cardSchema = z.object({
    // Informations générales
    name: z.string().min(1, 'Le nom est requis'),
    client: z.string().optional(),
    member: z.string().optional(),
    description: z.string().optional(),
    type: z.string(),
    status: z.nativeEnum(CardStatusEnum, {
        errorMap: () => ({ message: 'Statut invalide' })
    }),

    // Design et apparence
    design: z.string().optional(),
    designName: z.string().optional(),
    designDescription: z.string().optional(),
    frontFile: z.any().optional(),
    backFile: z.any().optional(),
    frontBackgroundColor: z.string().optional(),
    backBackgroundColor: z.string().optional(),

    // Paramètres et validité
    validityStart: z.date().optional(),
    expiryDate: z.date().optional(),
    isPaymentPinRequired: z.boolean().optional(),
    pin: z.string().optional(),
    passwordRequired: z.boolean().optional(),
    allowedCurrencies: z.array(z.string()).optional(),
    allowedZones: z.array(z.string()).optional(),
    customFields: z.array(customFieldSchema).optional(),

})

// Type d'entrée pour la création/édition de carte
export type CreateCardInput = z.infer<typeof cardSchema>;