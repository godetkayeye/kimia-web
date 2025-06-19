import { toCurrency as fixCurrency } from "@core/utils/to-currency";
import { CURRENCY_CODE } from "@core/types/currency";
import { useLocale } from "next-intl";
import useOrganization from "@/hooks/use-organization";
import { convertAmount as convertCurrencyAmount } from "@core/utils/currency-converter";

export const useAmountResolver = () => {
  const locale = useLocale();
  const { currentCurrency } = useOrganization();

  function convertAmount(amount: number, currency: string, toCurrency?: string) {
    const toConvertCurrency = toCurrency ?? currentCurrency?.code ?? CURRENCY_CODE;
    return convertCurrencyAmount(amount, currency, toConvertCurrency);
  }

  function formatCurrency(amount: number, currency: string = CURRENCY_CODE, decimal: boolean = true) {
    return fixCurrency(amount, currency, locale, decimal);
  }

  function convertAmountCurrency(amount: number, currency: string = CURRENCY_CODE, toCurrency?: string, decimal: boolean = false) {
    const convertedAmount: number = convertAmount(amount, currency, toCurrency);
    return formatCurrency(convertedAmount, toCurrency ?? currentCurrency?.code ?? CURRENCY_CODE, decimal);
  }

  return {
    convertAmount,
    convertAmountCurrency,
    formatCurrency
  };
};
