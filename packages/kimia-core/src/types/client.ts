import {Address, Attachment, PaymentCard} from "@core/types";
import { Wallet } from '@core/types/wallet.ts'

export interface Client {
    id: number;
    email: string | null;
    phone: string | null;
    firstname: string | null;
    lastname: string | null;
    fullName?: string;
    avatar?: Attachment;
    locale?: string;
    isActive: boolean;
    isDeleted?: boolean;
    wallets?: Wallet[];
    createdAt: string;
    updatedAt?: string;
    importedAt?: string;
    importId?: string;
    importSource?: string;
    cards?: PaymentCard[];
    addresses?: Address[];
}

interface BaseClientDto {
    email?: string | null;
    phone?: string | null;
    firstname?: string | null;
    lastname?: string | null;
    surname?: string | null;
    quota?: number | null;
    comment?: string | null;
    department?: string | null;
}

export interface CreateClientDto extends BaseClientDto {
    firstname: string;
    user?: string | null;
}

export interface UpdateClientDto extends BaseClientDto {
}
