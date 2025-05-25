import { z } from 'zod';
import { messages } from '@/config/messages';
import { MemberStatus } from '@core/types/member';

const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;

// form zod validation schema
export const updateMemberSchema = z.object({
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
        invalid_type_error: messages.invalidEndDate,
    }).optional(),

    // Affectation
    profile: z.string().min(1, { message: messages.profileRequired }).optional(),
    department: z.string().min(1, { message: messages.departmentRequired }).optional(),
    permissions: z.array(z.string()).min(1, { message: messages.permissionsRequired }),

    // Compétences et tags
    skills: z.array(z.string()).optional(),
    certifications: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),

    // Notes et biographie
    biography: z.string().optional(),
    note: z.string().optional(),

    status: z.nativeEnum(MemberStatus).default(MemberStatus.ACTIVE),
}).refine((data) => {
    return !(data.endDate && data.startDate > data.endDate);
}, {
    message: messages.endDateBeforeStartDate,
    path: ['endDate'],
});

// generate form types from zod validation schema
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>;