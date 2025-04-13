'use client';

import {useRouter} from "next/navigation";
import {useLocale} from "next-intl";
import {withLocale} from "@/config/routes";

export function useRedirect() {
  const router = useRouter();
  const locale = useLocale();

  return (path: string, options?: {
    locale?: string,
    replace?: boolean
  }) => {
    const targetLocale = options?.locale || locale;
    const localizedPath = withLocale(path, targetLocale);

    if (options?.replace) {
      router.replace(localizedPath);
    } else {
      router.push(localizedPath);
    }
  };
}