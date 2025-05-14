import { toCurrency as fixCurrency } from "./../utils/to-currency.ts";
import { useLocale } from "next-intl";
import { CURRENCY_CODE } from "./../config/constants.ts";
import { Currency } from "./../types";
import { useSelector } from "react-redux";
import { RootState } from "./../store";

export const useAmountResolver = () => {
  const locale = useLocale();
  const rate = 2900;
  const currentCurrency: Currency = useSelector((state: RootState) => state.currenciesReducer.current);


  function convertAmount(amount: number, currency: string, toCurrency?: string) {
    let result: number
    const toConvertCurrency = toCurrency ?? currentCurrency.code;
    if (currency === toConvertCurrency)
      result = amount;
    else
      result = currency === CURRENCY_CODE ? amount * rate : amount / rate;

    return result
  }

  function formatCurrency(amount: number, currency: string = CURRENCY_CODE, decimal: boolean = true) {
    return fixCurrency(amount, currency, locale, decimal);
  }

  function convertAmountCurrency(amount: number, currency: string = CURRENCY_CODE, toCurrency?: string, decimal: boolean = false) {
    const convertedAmount: number = convertAmount(amount, currency, toCurrency)
    return formatCurrency(convertedAmount, toCurrency ?? currentCurrency.code, decimal);
  }

  return {
    convertAmount,
    convertAmountCurrency,
    formatCurrency
  };
};
