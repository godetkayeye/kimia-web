import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { Currency } from "@core/types/currency";
import {useGetCurrenciesQuery} from "@core/services/currencyQuery";

export function useCurrency() {
    const currentCurrency: Currency = useSelector((state: RootState) => state.selections.currentCurrency);
    const {data: currencies = []} = useGetCurrenciesQuery();

    return {
        currentCurrency,
        currencies,
        code: currentCurrency?.code,
    };
}