import {toCurrency} from "./../utils/to-currency.ts";
import {CURRENCY_CODE} from "./../config/constants.ts";
import {useSelector} from "react-redux";
import {RootState} from "../../../../apps/acoriss/src/store";

export const useAmountResolver = () => {
    const currentCurrency: any = useSelector((state: RootState) => state.currencies.current);
    const rates: any[] = useSelector((state: RootState) => state.rates.rates)

    function convertAmount(amount: number, currency: string, toCurrency?: string): number {
        const targetCurrency = toCurrency ?? currentCurrency.min;

        if (currency == targetCurrency) return amount

        const rate = currency == CURRENCY_CODE ? rates.find(r => r.currency.min == targetCurrency) : rates.find(r => r.currency.min == currency)

        if (currency == CURRENCY_CODE) {
            return amount * (rate?.value ?? 1)
        } else {
            return amount / (rate?.value ?? 1)
        }
    }

    function formatCurrency(amount: number, currency: string = CURRENCY_CODE, decimal: boolean = true): string {
        return toCurrency(amount, decimal);
    }

    function convertAmountCurrency(amount: number, currency: string = CURRENCY_CODE, toCurrency?: string, decimal: boolean = false): string {
        const convertedAmount = convertAmount(amount, currency, toCurrency);
        return formatCurrency(convertedAmount, toCurrency ?? currentCurrency.min, decimal);
    }

    return {
        convertAmount,
        convertAmountCurrency,
        formatCurrency
    };
};