import {Locale} from "@core/config/enums";

export const PERSIST_STORE_NAME = 'kimia'
export const DUMMY_ID = 'FC6723757651DB74';
export const LOCALE_DEFAULT = Locale.FRENCH;
export const LOCALES = Object.values(Locale);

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

export const tokenCookiesKey = PERSIST_STORE_NAME + 'TokenKey'
export const organizationCookiesKey = PERSIST_STORE_NAME + 'OrganizationKey'
export const userStorageKey = PERSIST_STORE_NAME + '-user'
export const currentCurrencyKey = PERSIST_STORE_NAME + '-current-currency'
export const currentDepartmentKey = PERSIST_STORE_NAME + '-current-department'





