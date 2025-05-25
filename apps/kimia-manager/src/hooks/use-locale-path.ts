'use client';

import {useLocale} from "next-intl";
import {withLocale} from "@core/config/routes";

export function useLocalePath() {
  const locale = useLocale();

  return (path: string, targetLocale?: string) => {
    return withLocale(path, targetLocale || locale);
  };
}