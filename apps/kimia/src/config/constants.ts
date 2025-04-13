import {Locale, Role} from "@/config/enums.ts";
import {Currency} from "@/types";

// Application Configuration
export const APP_NAME = 'Kimia Manager' as const;
export const PERSIST_STORE_NAME = 'kimia'
export const CART_KEY = 'kimia-cart';
export const POS_CART_KEY = 'kimia-pos-cart';
export const DUMMY_ID = 'FC6723757651DB74';
export const CHECKOUT = 'kimia-checkout';
export const CURRENCY_CODE = 'USD';
export const CURRENCY_OPTIONS = {
    formation: 'en-US',
    fractions: 2,
};
export const LOCALE_DEFAULT = Locale.FRENCH;
export const LOCALES = Object.values(Locale);

export const tokenCookiesKey = 'tokenKey'
export const organizationCookiesKey = 'organizationKey'

export const LOCALE_LABELS: Record<Locale, string> = {
    [Locale.FRENCH]: 'Français',
    [Locale.ENGLISH]: 'English',
    [Locale.LINGALA]: 'Lingala',
} as const;

export const LOCALE_FLAGS: Record<Locale, string> = {
    [Locale.FRENCH]: '🇫🇷',
    [Locale.ENGLISH]: '🇬🇧',
    [Locale.LINGALA]: '🇨🇩',
} as const;


// Pagination Configuration
export interface PaginationOption {
    value: number;
    name: string;
}

export const ROW_PER_PAGE_OPTIONS: readonly PaginationOption[] = [
    { value: 5, name: '5' },
    { value: 10, name: '10' },
    { value: 15, name: '15' },
    { value: 20, name: '20' },
] as const;

