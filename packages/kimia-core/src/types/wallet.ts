import { Currency } from './currency';

export interface Wallet {
    id: string;
    balance: string;
    currency: Currency;
    name: string;
    createdAt: string;
    balanceUpdatedAt?: string;
    number: string;
    closed: boolean;
    closedAt?: string;
    code?: string;
    isDefault: boolean;
    allowNegativeBalance: boolean;
    transactionLimit: string;
    withdrawalLimit: string;
    dailyTransactionLimit: string;
    isActive?: boolean;
}

export interface CreateWalletDto {
    name: string;
    currency: Currency;
    isDefault: boolean;
    type?: string;
}

export interface UpdateWalletDto {
    name?: string;
    isDefault?: boolean;
    isActive?: boolean;
    allowNegativeBalance?: boolean;
    transactionLimit?: string;
    withdrawalLimit?: string;
    dailyTransactionLimit?: string;
}