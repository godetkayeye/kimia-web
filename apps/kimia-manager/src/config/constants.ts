
import {
    PERSIST_STORE_NAME,
    DUMMY_ID,
    LOCALE_DEFAULT,
    LOCALES,
    LOCALE_LABELS,
    LOCALE_FLAGS,
    tokenCookiesKey,
    organizationCookiesKey,
} from "@core/config/constants";

export {
  DUMMY_ID,
  LOCALE_DEFAULT,
  LOCALES,
  LOCALE_LABELS,
  LOCALE_FLAGS,
  tokenCookiesKey,
  organizationCookiesKey
};

export const APP_NAME = 'Kimia Manager' as const;
export const CART_KEY = `${PERSIST_STORE_NAME.toLowerCase()}-cart`;
export const POS_CART_KEY = `${PERSIST_STORE_NAME.toLowerCase()}-pos-cart`;
export const CHECKOUT = `${PERSIST_STORE_NAME.toLowerCase()}-checkout`;
export const PRESET_STORAGE_KEY = `${PERSIST_STORE_NAME.toLowerCase()}-preset`;
export const PRESET_NAME_STORAGE_KEY = `${PERSIST_STORE_NAME.toLowerCase()}-preset-name`;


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

