"use client";

import {useGetCurrenciesQuery} from "@core/services/currencyQuery.ts";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "@/store";
import {Select} from "rizzui";
import React, {useEffect, useState} from "react";
import {selectCurrency} from "@/store/currencies";
import {Currency} from "@/types";
import cn from "@core/utils/class-names";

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
    const {data: currencies, isLoading} = useGetCurrenciesQuery({})
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);

    const dispatch: AppDispatch = useDispatch()

    const [selectedOptions, setSelectedOptions] = useState({
        value: currency?.id,
        label: currency?.min,
    });

    useEffect(() => {
        if (!isLoading)
            setSelectedOptions({
                value: currency?.id,
                label: currency?.min,
            })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoading]);

    if (isLoading) {
        return (
            <div className="h-[34px] md:h-9 w-20 bg-slate-300 animate-pulse rounded-md"></div>
        )
    }
    const transformedOptions = (currencies ?? []).map((currency: any) => ({
        value: currency.id,
        label: currency.min,
    }));

    const handleChange = (selected: any) => {
        setSelectedOptions(selected);
        dispatch(selectCurrency((currencies ?? []).find((c: any) => c.id == parseInt(selected.value))))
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
