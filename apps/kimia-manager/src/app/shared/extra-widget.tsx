"use client";

import { atom, useAtomValue } from "jotai";
import CurrencySwitcher from "@/layouts/currency-switcher";
import PosSearch from "@core/components/atoms/pos-search";

export const extraWidgetValue = atom(false);
export default function ExtraWidget() {

  const widgetValue = useAtomValue(extraWidgetValue)

  return widgetValue ? (
    <div className={"flex gap-3 items-center mr-5"}>
      <PosSearch />
      <CurrencySwitcher />
    </div>
  ) : null;
}
