import { z } from 'zod';
import { ContractTypeEnum, PaymentFrequencyEnum, WorkScheduleEnum } from '@core/types/member';

const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;


export const createMemberSchema = z.object({
    // Informations générales
    firstname: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
    lastname: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    postname: z.string().optional(),
    email: z.string().email('Email invalide'),
    phone: z.string()
        .optional()
        .refine(val => !val || phoneRegex.test(val), {
            message: 'Format de numéro de téléphone invalide'
        }),
    country: z.string().optional(),

    profile: z.string(),
    department: z.string().optional(),
    manager: z.string().optional(),

    // Contact professionnel
    workPhone: z.string()
        .optional()
        .refine(val => !val || phoneRegex.test(val), {
            message: 'Format de numéro de téléphone professionnel invalide'
        }),
    workEmail: z.string()
        .optional()
        .refine(val => !val || z.string().email().safeParse(val).success, {
            message: 'Format d\'email professionnel invalide'
        }),

    // Informations contractuelles
    contractType: z.nativeEnum(ContractTypeEnum).optional(),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    salary: z.number().positive().optional(),
    currency: z.string().optional(),
    jobTitle: z.string().optional(),
    workSchedule: z.nativeEnum(WorkScheduleEnum).optional(),
    workDays: z.array(z.string()).optional(),
    workStartTime: z.date().optional(),
    workEndTime: z.date().optional(),
    hoursPerWeek: z.number().positive().optional(),
    remoteLocation: z.string().optional(),

    // Informations de paiement
    paymentFrequency: z.nativeEnum(PaymentFrequencyEnum).optional(),
    paymentDay: z.string().optional(),
    paymentWeekday: z.string().optional(),

    // Informations additionnelles
    note: z.string().max(1000, 'La note ne peut pas dépasser 1000 caractères').optional(),
    biography: z.string().max(2000, 'La biographie ne peut pas dépasser 2000 caractères').optional(),

    // Options de création de compte
    createAccount: z.boolean().default(false),
    plainPassword: z.string().optional()
}).refine(data => {
    // Si createAccount est true, plainPassword est requis
    if (data.createAccount && !data.plainPassword) {
        return false;
    }
    return true;
}, {
    message: 'Le mot de passe est requis pour créer un compte',
    path: ['plainPassword']
}).refine(data => {
    // Si workSchedule est part-time ou flexible, hoursPerWeek est requis
    if ((data.workSchedule === WorkScheduleEnum.PART_TIME || data.workSchedule === WorkScheduleEnum.FLEXIBLE) && !data.hoursPerWeek) {
        return false;
    }
    return true;
}, {
    message: 'Le nombre d\'heures par semaine est requis pour un horaire à temps partiel ou flexible',
    path: ['hoursPerWeek']
}).refine(data => {
    // Si workSchedule est part-time, workDays et workStartTime/workEndTime sont requis
    if (data.workSchedule === WorkScheduleEnum.PART_TIME) {
        if (!data.workDays || data.workDays.length === 0) {
            return false;
        }
        if (!data.workStartTime || !data.workEndTime) {
            return false;
        }
    }
    return true;
}, {
    message: 'Les jours et horaires de travail sont requis pour un horaire à temps partiel',
    path: ['workDays']
}).refine(data => {
    // Si paymentFrequency est monthly/quarterly/annually, paymentDay est requis
    if (['monthly', 'quarterly', 'annually'].includes(data.paymentFrequency as string) && !data.paymentDay) {
        return false;
    }
    return true;
}, {
    message: 'Le jour de paiement est requis pour cette fréquence de paiement',
    path: ['paymentDay']
}).refine(data => {
    // Si paymentFrequency est weekly/biweekly, paymentWeekday est requis
    if (['weekly', 'biweekly'].includes(data.paymentFrequency as string) && !data.paymentWeekday) {
        return false;
    }
    return true;
}, {
    message: 'Le jour de la semaine pour le paiement est requis pour cette fréquence de paiement',
    path: ['paymentWeekday']
});

export type CreateMemberInput = z.infer<typeof createMemberSchema>;