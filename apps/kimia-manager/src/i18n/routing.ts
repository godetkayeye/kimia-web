import { createSharedPathnamesNavigation } from 'next-intl/navigation';

export const locales = ['en', 'fr', 'li'];
export const defaultLocale = 'fr';

export const routing = {
  locales,
  defaultLocale,
};

export type Locale = (typeof locales)[number];

export const { Link, redirect, usePathname, useRouter } = createSharedPathnamesNavigation({
  locales,
  // Toujours afficher le préfixe de locale dans l'URL
  localePrefix: 'always'
});
