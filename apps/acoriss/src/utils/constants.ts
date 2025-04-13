export const CART_KEY = 'kimia-cart';
export const POS_CART_KEY = 'kimia-pos-cart';
export const DUMMY_ID = 'FC6723757651DB74';
export const CHECKOUT = 'kimia-checkout';
export const CURRENCY_CODE = 'USD';
export const LOCALE_DEFAULT = 'fr';
export const LOCALES = ["fr", "en", "de", "es", "ar", "zh"] as const;

export type Locale = typeof LOCALES[number];

export const LOCALE_LABELS: Record<Locale, string> = {
    fr: 'Français',
    en: 'English',
    de: 'Deutsch',
    es: 'Español',
    ar: 'العربية',
    zh: '中文',
} as const;

export const LOCALE_FLAGS: Record<Locale, string> = {
    fr: '🇫🇷',
    en: '🇬🇧',
    de: '🇩🇪',
    es: '🇪🇸',
    ar: '🇸🇦',
    zh: '🇨🇳',
} as const;

export const CURRENCY_OPTIONS = {
  formation: 'en-US',
  fractions: 2,
};

export const ROW_PER_PAGE_OPTIONS = [
  {
    value: 5,
    name: '5',
  },
  {
    value: 10,
    name: '10',
  },
  {
    value: 15,
    name: '15',
  },
  {
    value: 20,
    name: '20',
  },
];

export const ROLES = {
  Administrator: 'Administrator',
  Manager: 'Manager',
  Sales: 'Sales',
  Support: 'Support',
  Developer: 'Developer',
  HRD: 'HR Department',
  RestrictedUser: 'Restricted User',
  Customer: 'Customer',
} as const;

export const PERSIST_STORE_NAME = "root"

export const APP_NAME = 'Kimia Manager'

export const REDIRECT_URL_KEY = 'redirectUrl'

export const tokenCookiesKey = 'tokenKey'
export const organizationCookiesKey = 'organization'

// TODO: Replace this line by getting the right department id
export const departmentId = 42
