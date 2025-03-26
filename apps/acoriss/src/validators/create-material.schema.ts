import {z} from 'zod';

// form zod validation schema
export const shipmentFormSchema = z.object({
    name: z.string().min(1),
    quantity: z.number().int().min(1),
    unit: z.string().min(1),
    description: z.string().optional(),
    price: z.string().min(1),
    supplier: z.string().url(),
    category: z.string().min(1),
    manufacturer: z.string().min(1),
    warrantyExpiryDate: z.string().refine((val) => !isNaN(Date.parse(val))),
    location: z.string().optional(),
    serialNumber: z.string().min(1),
    isActive: z.boolean(),
});

// generate form types from zod validation schema
export type CreateShipmentInput = z.infer<typeof shipmentFormSchema>;
