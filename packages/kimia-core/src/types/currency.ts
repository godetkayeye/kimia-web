export interface Currency {
    id: string;
    code: string;
    name: string;
    symbol: string;
    isActive: boolean;
    organization?: string;
    updatedAt?: string;
}

export interface CreateCurrencyDto {
    code: string;
    name: string;
    symbol: string;
    isActive: boolean;
}

export interface UpdateCurrencyDto {
    id: string;
    code?: string;
    name?: string;
    symbol?: string;
    isActive?: boolean;
}

export interface CurrencyState {
    currencies: Currency[];
    current?: Currency;
}

export interface CurrencyOptions {
    formation: string;
    fractions: number;
}

export const CURRENCY_CODE = 'USD';
export const CURRENCY_OPTIONS: CurrencyOptions = {
    formation: 'en-US',
    fractions: 2,
};

export const initalCurrency: Currency = {
    id: CURRENCY_CODE,
    code: CURRENCY_CODE,
    name: 'Dollar américain',
    symbol: '$',
    isActive: true,
}