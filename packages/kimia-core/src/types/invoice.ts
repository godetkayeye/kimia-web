import {Member} from './member';
import {Box, BoxOperation} from "@/types/box.ts";
import {Currency} from "@/types/currency.ts";
import {Client} from "@/types/client.ts";

export enum InvoiceStatusEnum {
    DRAFT = 'DRAFT',
    PENDING = 'PENDING',
    PAID = 'PAID',
    CANCELLED = 'CANCELLED',
    REFUNDED = 'REFUNDED'
}

export enum PaymentMethodsEnum {
    CASH = 'CASH',
    CARD = 'CARD',
    TRANSFER = 'TRANSFER',
    CHECK = 'CHECK',
    OTHER = 'OTHER'
}

export interface Invoice {
    id: number;
    items: Array<{
        name: string;
        quantity: number;
        price: number;
        total: number;
        description?: string;
    }> | null;
    amount: number;
    payout: number | null;
    currency: Currency;
    soldAt: Date | string | null; // ISO date string
    paymentMethod: PaymentMethodsEnum;
    isProforma: boolean;
    status: InvoiceStatusEnum;
    createdAt: Date | string; // ISO date string
    createdBy: Member | null;
    updatedAt: Date | string | null; // ISO date string
    updatedBy: Member | null;
    paymentReference: string | null;
    box: Box | null;
    boxOperations: BoxOperation[];
    reference: string;
    client: Client | null;
    clientName: string | null;
    clientPhone: string | null;
    clientEmail: string | null;
    clientAddress: string | null;
    withOperation: boolean;
    reason: string | null;
    note: string | null;
}


// Types pour les filtres de recherche
export interface InvoiceFilters {
    status?: InvoiceStatusEnum;
    paymentMethod?: PaymentMethodsEnum;
    dateFrom?: string;
    dateTo?: string;
    clientName?: string;
    minAmount?: number;
    maxAmount?: number;
    box?: string;
    reference?: string;
}

// Type pour les statistiques des factures
export interface InvoiceStats {
    totalAmount: number;
    totalCount: number;
    paidAmount: number;
    paidCount: number;
    pendingAmount: number;
    pendingCount: number;
    cancelledAmount: number;
    cancelledCount: number;
}


export interface CreateInvoiceDto {
  items?: Array<{
    name: string;
    quantity: number;
    price: number;
    description?: string;
  }>;
  amount: number;
  payout?: number;
  currency: string; // currency ID
  paymentMethod: PaymentMethodsEnum;
  isProforma?: boolean;
  status: InvoiceStatusEnum;
  paymentReference?: string;
  box?: string; // box ID
  client?: string; // client ID
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  clientAddress?: string;
  withOperation?: boolean;
  reason?: string;
  note?: string;
}

export interface UpdateInvoiceDto extends Partial<CreateInvoiceDto> {
  soldAt?: string; // ISO date string
}
