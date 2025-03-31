import { createSharedPathnamesNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";
import {LOCALE_DEFAULT, LOCALES} from "@/config/constants.ts";

export const routing = defineRouting({
  defaultLocale: LOCALE_DEFAULT,
  locales: LOCALES,
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter } = createSharedPathnamesNavigation(routing);
