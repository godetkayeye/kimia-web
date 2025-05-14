import { Currency } from './currency';

export interface Rate {
    id: number;
    value: number;
    currency: Currency;
    reference: string;
    createdAt: Date;
}

export interface RateState {
    rates: Rate[];
    loading: boolean;
    error: string | null;
}

export interface RateResponse {
    id: number;
    value: number;
    currency: Currency;
    reference: string;
    createdAt: Date;
}

export interface CreateRateDto {
    value: number;
    currency: string;
    reference?: string;
}

export interface UpdateRateDto {
    id: number;
    value: number;
    currency?: string;
    reference?: string;
}

export interface RateFilters {
    currency?: string;
    reference?: string;
    createdAt?: {
        start?: string;
        end?: string;
    };
    value?: {
        min?: number;
        max?: number;
    };
    page?: number;
    itemsPerPage?: number;
    order?: {
        [key: string]: 'asc' | 'desc';
    };
}
