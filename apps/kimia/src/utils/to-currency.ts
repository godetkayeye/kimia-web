export function toCurrency(
  number: number | string,
  currency: string = "USD",
  locale: string = 'fr',
  disableDecimal = false,
  decimalPlaces = 2
) {
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: disableDecimal ? 0 : decimalPlaces,
    maximumFractionDigits: disableDecimal ? 0 : decimalPlaces,
  });
  return formatter.format(+number);
}
