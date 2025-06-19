import { Client } from './client';
import { Currency } from './currency';
import { Wallet } from './wallet';
import { Attachment } from './index';

export enum CardStatusEnum {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    BLOCKED = 'blocked',
    EXPIRED = 'expired',
    LOST = 'lost',
}

export interface CardType {
    id: number;
    name: string;
    description?: string;
    supportsWallet: boolean;
    isVirtual: boolean;
    isContactless: boolean;
    file?: Attachment;
    fileBack?: Attachment;
    qrAttachment?: Attachment;
    withBack: boolean;
    sizeWidth?: number;
    sizeHeight?: number;
    constraints?: Record<string, any>;
    textPlaces: Array<{
        x: number;
        y: number;
        text: string;
        color?: string;
        size?: number;
    }>;
    identificators: Array<{
        type: string;
        x: number;
        y: number;
        width: number;
        height: number;
    }>;
}

export interface Card {
    id: string;
    cardNumber: string;
    name: string;
    number: string;
    expiryAt: string;
    type: CardType;
    status: CardStatusEnum;
    pin?: string;
    isActive: boolean;
    reference: string;
    passwordRequired: boolean;
    wallets: Wallet[];
    client?: Client;
    qrAttachment?: Attachment;
    createdAt: string;
    updatedAt?: string;
    validatedAt?: string;
    withNotificationSMS: boolean;
    withNotificationMail: boolean;
    withNotificationWhatsapp: boolean;
    writedCounter: number;
}

export interface CreateCardDto {
    name: string;
    type: string;
    client?: string;
    pin?: string;
    allowedCurrencies?: Currency[];
    isActive?: boolean;
    passwordRequired?: boolean;
}

export interface UpdateCardDto {
    name?: string;
    isActive?: boolean;
    pin?: string;
    passwordRequired?: boolean;
    withNotificationSMS?: boolean;
    withNotificationMail?: boolean;
    withNotificationWhatsapp?: boolean;
}

export interface ActivateCardDto {
    code: string;
    pin?: string;
}

export interface DeactivateCardDto {
    code: string;
    reason?: string;
}

export interface RechargeCardDto {
    code: string;
    amount: string;
    currency: string;
}

// Pour la compatibilité avec l'ancien type PaymentCard
export interface PaymentCard {
    cardNumber: string;
    client: Client;
    expiryAt: string;
    id: number;
    isActive: boolean;
    wallets: Wallet[];
    passwordRequired?: boolean;
}