import { z } from 'zod';
import { messages } from '@core/config/messages';
import {MemberStatus} from "@core/types/member";

const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;

export const createMemberSchema = z.object({
    firstname: z.string().min(1, { message: messages.firstNameRequired }),
    lastname: z.string().min(1, { message: messages.lastNameRequired }),
    surname: z.string().optional(),

    // Contact personnel
    phone: z.string()
        .min(1, { message: messages.phoneRequired })
        .regex(phoneRegex, { message: messages.invalidPhoneFormat }),
    email: z.string()
        .min(1, { message: messages.emailRequired })
        .email({ message: messages.invalidEmail }),

    // Contact professionnel
    workEmail: z.string()
        .email({ message: messages.invalidEmail })
        .optional(),
    workPhone: z.string()
        .regex(phoneRegex, { message: messages.invalidPhoneFormat })
        .optional(),

    // Informations professionnelles
    jobTitle: z.string().optional(),
    employeeId: z.string().optional(),
    office: z.string().optional(),
    contractType: z.string().optional(),

    // Dates
    startDate: z.date({
        required_error: messages.startDateRequired,
        invalid_type_error: messages.invalidStartDate,
    }).optional(),
    endDate: z.date({
        required_error: messages.endDateRequired,
        invalid_type_error: messages.invalidEndDate,
    }).optional(),

    // Affectation
    profile: z.string().optional(),
    department: z.string().optional(),

    // Compétences et tags
    skills: z.array(z.string()).optional(),
    certifications: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),

    // Notes et biographie
    biography: z.string().optional(),
    note: z.string().optional(),

    // Photo
    photo: z.instanceof(File, { message: messages.photoRequired }).optional(),


    status: z.nativeEnum(MemberStatus).default(MemberStatus.ACTIVE),
}).refine((data) => {
    return !(data.endDate && data.startDate > data.endDate);

}, {
    message: messages.endDateBeforeStartDate,
    path: ['endDate'],
});

export type CreateMemberInput = z.infer<typeof createMemberSchema>;