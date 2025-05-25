"use client";

import { useGetCurrenciesQuery } from "@core/services/currencyQuery";
import { useDispatch, useSelector } from "react-redux";
import { Currency } from "@core/types/currency";
import {Select} from "rizzui";
import cn from "@core/utils/class-names";
import React, { useEffect, useState } from "react";
import {selectCurrency} from "@/store/selections";
import {AppDispatch, RootState} from "@/store";

export default function CurrencySwitcher(
  {
    className,
    iconClassName,
    selectClassName,
  }: {
    className?: string;
    iconClassName?: string;
    selectClassName?: string;
  }) {
  const { data: currencies, isLoading } = useGetCurrenciesQuery()
  const currency: Currency = useSelector((state: RootState) => state.selections.currentCurrency);

  const dispatch: AppDispatch = useDispatch()

  const [selectedOptions, setSelectedOptions] = useState({
    value: currency?.id,
    label: currency?.code,
  });

  useEffect(() => {
    if (!isLoading)
      setSelectedOptions({
        value: currency?.id,
        label: currency?.code,
      })
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="h-[34px] md:h-9 w-20 bg-slate-300 animate-pulse rounded-md"></div>
    )
  }
  const transformedOptions = currencies?.map((currency: Currency) => ({
    value: currency.id,
    label: currency.code,
  })) ?? [];

  const handleChange = (selected: any) => {
    setSelectedOptions(selected);
    dispatch(selectCurrency(currencies?.find((c: Currency) => c.id == selected.value)))
  };
  return (
    <Select
      size="sm"
      className={cn("w-auto", className)}
      placement="bottom-end"
      options={transformedOptions}
      value={selectedOptions}
      onChange={handleChange}
      dropdownClassName="w-auto"
      suffixClassName={iconClassName}
      selectClassName={cn(
        "w-auto h-[34px] md:h-9 ring-0 border-none shadow backdrop-blur-md dark:bg-gray-100",
        selectClassName
      )}
    />
  )
}
