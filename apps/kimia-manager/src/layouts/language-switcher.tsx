"use client";

import { Select } from "rizzui";
import cn from "@core/utils/class-names";
import { useLocale } from "next-intl";
import { IconType } from "react-icons/lib";
import { useState, useTransition } from "react";
import { Locale, usePathname, useRouter } from "@/i18n/routing";
//import CDFlagIcon from "@core/components/icons/language/CDFlag";
import USFlagIcon from "@core/components/icons/language/USFlag";
//import FRFlagIcon from "@core/components/icons/language/FRFlag";

type LocaleOptionsType = {
  label: string;
  value: Locale|string;
  icon: IconType;
};

const localeOptions: LocaleOptionsType[] = [
  {
    label: "English",
    value: "en",
    icon: USFlagIcon,
  },
  {
    label: "Français",
    value: "fr",
    icon: USFlagIcon,
  },
  {
    label: "Lingala",
    value: "li",
    icon: USFlagIcon,
  },
];

interface LanguageSwitcherProps {
  className?: string;
  iconClassName?: string;
  selectClassName?: string;
}

export default function LanguageSwitcher({
  className,
  iconClassName,
  selectClassName,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const locale = useLocale();
  const pathname = usePathname();
  const [_, startTransition] = useTransition();
  
  const selectedLocale = localeOptions.find(
    (item) => item.value.toLowerCase() === locale.toLowerCase()
  );
  
  if (!selectedLocale) {
    throw new Error(`Unsupported locale: ${locale}`);
  }

  const [selected, setSelected] = useState(selectedLocale);

  function handleChange(option: LocaleOptionsType) {
    setSelected(option);
    startTransition(() => {
      router.replace(pathname, { locale: option.value as Locale });
    });
  }

  return (
    <Select<LocaleOptionsType>
      size="sm"
      value={selected}
      className={cn("w-auto", className)}
      placement="bottom-end"
      onChange={handleChange}
      options={localeOptions}
      dropdownClassName="w-40"
      suffixClassName={iconClassName}
      selectClassName={cn(
        "w-auto h-[34px] md:h-9 ring-0 border-none shadow backdrop-blur-md dark:bg-gray-100",
        selectClassName
      )}
      displayValue={(option: LocaleOptionsType) => renderDisplayValue(option)}
      getOptionDisplayValue={(option: LocaleOptionsType) => renderOptionDisplayValue(option)}
    />
  );
}

function renderDisplayValue(option: LocaleOptionsType) {
  const Icon = option.icon;
  return <Icon className="size-5" />;
}

function renderOptionDisplayValue(option: LocaleOptionsType) {
  const Icon = option.icon;
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-5" />
      <span>{option.label}</span>
    </div>
  );
}