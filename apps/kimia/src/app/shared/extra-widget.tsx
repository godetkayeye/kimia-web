"use client";

import { atom, useAtomValue } from "jotai";
import PosSearch from "@shared//point-of-sale/pos-search.tsx";
import CurrencySwitcher from "@/layouts/currency-switcher.tsx";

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
