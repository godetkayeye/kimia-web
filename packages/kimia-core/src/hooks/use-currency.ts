import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { Currency } from "@/types";

export function useCurrency() {
    const currentCurrency: Currency = useSelector((state: RootState) => state.currenciesReducer.current);
    const currencies: Currency[] = useSelector((state: RootState) => state.currenciesReducer.currencies);

    return {
        currentCurrency,
        currencies,
        code: currentCurrency?.code,
    };
}