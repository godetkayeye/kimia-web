import { PaymentGateway } from "@core/config/enums";
import { Currency } from "./currency";
import { Department } from "./department";
import { User } from "./user";
import { Rate } from "./rate";
import { ArticleDepartment } from "./article-department";
import { Client } from "./client";
import { Wallet } from "./wallet";

export enum OrderStatusEnum {
    WAITING = 'WAITING',
    VALIDATED = 'VALIDATED',
    REJECTED = 'REJECTED',
    PROCESSING = 'PROCESSING',
    SHIPPED = 'SHIPPED',
    DELIVERED = 'DELIVERED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    ON_HOLD = 'ON_HOLD'
}

export enum OrderPaymentMethodEnum {
    CASH = 'CSH',
    CARD = 'CRD',
    MOBILE = 'MOB',
    TRANSFER = 'TRF',
    WALLET = 'WLT'
}

export interface OrderItem {
    id: string;
    article: ArticleDepartment;
    command: Order;
    amount: number;
    currency: Currency;
    quantity: number;
    createdAt: string;
    updatedAt?: string;
}

export interface OrderCombination {
    id: string;
    items: OrderItem[];
    amount: number;
    quantity: number;
}

export interface Payout {
    amount: number;
    currency: Currency;
}

export interface Order {
    id: string;
    reference: string;
    name?: string;
    phone?: string;
    author: User;
    waiter?: User;
    amount: number;
    payout?: number;
    payouts: Payout[];
    currency: Currency;
    department?: Department;
    bookedDepartment?: Department;
    rate: Rate;
    status: OrderStatusEnum;
    isDeliverable: boolean;
    isProforma: boolean;
    isPaid: boolean;
    method: PaymentGateway;
    paymentMethod?: OrderPaymentMethodEnum;
    paymentReference?: string;
    paymentOperator?: string;
    paymentPin?: string;
    sourceAccount?: string;
    wallet?: Wallet;
    client: Client | null;
    clients: Client[];
    items: OrderItem[];
    combinations: OrderCombination[];
    createdAt: string;
    updatedAt: string;
    deletedAt?: string;
}

export interface OrderItemDto {
    article: string;
    quantity: number;
    amount: number;
}

export interface OrderCombinationDto {
    items: OrderItemDto[];
    quantity: number;
}

export interface OrderPayoutDto {
    amount: number;
    currency: string;
}

export interface OrderFilters {
    reference?: string;
    department?: string;
    organization?: string;
    status?: OrderStatusEnum;
    isDeliverable?: boolean;
    createdAt?: string;
    updatedAt?: string;
    method?: PaymentGateway;
    client?: string;
    startDate?: string;
    endDate?: string;
}

export interface CreateOrderDto {
    name?: string;
    phone?: string;
    items: OrderItemDto[];
    combinations?: OrderCombinationDto[];
    payouts?: OrderPayoutDto[];
    currency: string;
    isDeliverable?: boolean;
    status: OrderStatusEnum;
    method?: PaymentGateway;
    paymentMethod?: OrderPaymentMethodEnum;
    paymentOperator?: string;
    paymentReference?: string;
    paymentPin?: string;
    sourceAccount?: string;
    department?: string;
    reference?: string;
    clients?: string[];
}

export interface UpdateOrderDto {
    name?: string;
    phone?: string;
    status?: OrderStatusEnum;
    isDeliverable?: boolean;
    paymentMethod?: OrderPaymentMethodEnum;
    paymentReference?: string;
    paymentOperator?: string;
    department?: string;
}

export interface OrderStats {
    total: number;
    count: number;
    average: number;
    currency: Currency;
}

export interface OrderSummary {
    stats: OrderStats[];
    topProducts: {
        article: ArticleDepartment;
        total: number;
        count: number;
    }[];
    topDepartments: {
        department: Department;
        total: number;
        count: number;
    }[];
}
