import { Currency } from './currency';
import { Member } from './member';
import { Organization } from './organization';
import { BoxType, BoxOperationType } from '@/config/enums';
import {Attachment} from "@/types";
import {Client} from "@/types/client";

export interface Box {
    id: string;
    name: string;
    description?: string;
    logo?: Attachment;
    type: BoxType;
    balance: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt?: string;
    deletedBy?: Member;
    currency: Currency;
    createdAt: string;
    createdBy?: Member;
    updatedAt?: string;
    updatedBy?: Member;
    organization: Organization;
    lastInvoiceRef?: string;
    invoiceRefSyntax?: string;
}

export interface BoxOperation {
    id: string;
    reference?: string;
    description: string;
    amount: number;
    currency: Currency;
    type: BoxOperationType;
    createdAt: string;
    createdBy: Member;
    box: Box;
}

interface BaseBoxOperationDto {
    amount: number;
    type: BoxOperationType;
    box: string;
    currency: string;
    reason?: string
    reference?: string;
    client: string;
    clientName?: string;
    clientPhone?: string;
    clientEmail?: string;
}

export interface CreateBoxOperationDto extends BaseBoxOperationDto {}

export interface UpdateBoxOperationDto extends BaseBoxOperationDto {}

export interface CreateBoxDto {
    name: string;
    description?: string;
    logo?: File;
    type: BoxType;
    initialBalances: {
        [key: string]: number; // currency code -> amount
    };
    invoiceRefSyntax?: string;
    allowedCurrencies: string[]; // array of currency codes
}

export interface UpdateBoxDto {
    id: string;
    name?: string;
    description?: string;
    logo?: File;
    isActive?: boolean;
    invoiceRefSyntax?: string;
}