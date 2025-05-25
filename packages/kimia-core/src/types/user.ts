import {Locale, OTPType, UserStatus} from "@core/config/enums";
import {Department} from "@core/types/department";
import {Attachment} from "@core/types/index";

export interface OTP {
    id: number | null;
    user: User | null;
    type: OTPType;
}

/**
 * DTO pour la création d'un utilisateur
 */
export interface CreateUserDto {
    firstname: string;
    lastname: string;
    surname?: string;
    email: string;
    phone?: string;
    country?: string;
    plainPassword: string;
}

/**
 * DTO pour le changement de mot de passe
 */
export interface ChangePasswordDto {
    actualPassword: string;
    newPassword: string;
}

/**
 * DTO pour la mise à jour de la locale
 */
export interface UpdateLocaleDto {
    locale: Locale;
}

/**
 * Interface principale pour un utilisateur
 */
export interface User{
    readonly id: string;
    firstname: string | null;
    lastname: string | null;
    surname: string | null;
    email: string;
    phone: string | null;
    isPhoneVerified: boolean;
    country: string | null;
    roles: string[];
    isVerified: boolean;
    status: UserStatus;
    createdAt: Date;
    updatedAt: Date | null;
    bannedAt: Date | null;
    lastLoginAt: Date | null;
    lastClientSync: Date | null;
    locale: Locale;
    fullName: string;
    department: Department | null;
    image?: Attachment;
    avatar?: string;
    lastLogin?: string;
    language?: string;
    timezone?: string;
    city?: string;
    address?: string;
    postalCode?: string;
    company?: string;
    position?: string;
    bio?: string;
    birthdate?: string;
    gender?: string;
    metadata?: Record<string, any>;
}

/**
 * Interface pour la configuration utilisateur
 */
export interface UserConfig {
    language: string;
    timezone: string;
    currency: string;
    notifications: {
        email: boolean;
        sms: boolean;
        push: boolean;
    };
}
