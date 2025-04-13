'use client';

import { useLocale } from "next-intl";
import { withLocale } from "@/config/routes";

export function useLocalePath() {
  const locale = useLocale();

  const getLocalePath = (path: string, targetLocale?: string) => {
    return withLocale(path, targetLocale || locale);
  };

  return getLocalePath;
}