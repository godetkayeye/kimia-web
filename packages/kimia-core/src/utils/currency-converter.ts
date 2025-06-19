import { Currency, CURRENCY_CODE } from "@core/types/currency";

/**
 * Convertit un montant d'une devise à une autre
 * @param amount Montant à convertir
 * @param fromCurrency Code de la devise source
 * @param toCurrency Code de la devise cible (optionnel)
 * @param rate Taux de change personnalisé (optionnel)
 * @returns Montant converti
 */
export function convertAmount(
  amount: number, 
  fromCurrency: string = CURRENCY_CODE, 
  toCurrency?: string, 
  rate?: number
): number {
  // Si aucune devise cible n'est spécifiée, retourner le montant original
  if (!toCurrency) {
    return amount;
  }

  // Si les devises sont identiques, pas de conversion nécessaire
  if (fromCurrency === toCurrency) {
    return amount;
  }

  // Taux de change par défaut (USD/CDF)
  const defaultRate = rate || 2900;
  
  // Conversion simple basée sur les codes de devise
  if (fromCurrency === 'USD' && toCurrency === 'CDF') {
    return amount * defaultRate;
  } else if (fromCurrency === 'CDF' && toCurrency === 'USD') {
    return amount / defaultRate;
  }

  // Pour d'autres paires de devises, on pourrait implémenter une logique plus complexe
  // ou utiliser une API de taux de change

  // Si aucune conversion n'est possible, retourner le montant original
  return amount;
}

/**
 * Convertit un montant en utilisant un objet Currency
 * @param amount Montant à convertir
 * @param fromCurrency Objet Currency source
 * @param toCurrency Objet Currency cible
 * @param rate
 * @returns Montant converti
 */
export function convertAmountWithCurrency(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency,
  rate?: number
): number {
  if (!fromCurrency || !toCurrency) {
    return amount;
  }

  return convertAmount(
    amount,
    fromCurrency.code,
    toCurrency.code,
    rate
  );
}

/**
 * Convertit un tableau de montants d'une devise à une autre
 * @param amounts Tableau de montants à convertir
 * @param fromCurrency Code de la devise source
 * @param toCurrency Code de la devise cible
 * @param rate Taux de change personnalisé (optionnel)
 * @returns Tableau de montants convertis
 */
export function convertAmounts(
  amounts: number[],
  fromCurrency: string,
  toCurrency: string,
  rate?: number
): number[] {
  return amounts.map(amount => 
    convertAmount(amount, fromCurrency, toCurrency, rate)
  );
}

/**
 * Calcule le taux de change entre deux devises
 * @param baseCurrency Devise de base
 * @param targetCurrency Devise cible
 * @param customRate Taux personnalisé (optionnel)
 * @returns Taux de change
 */
export function getExchangeRate(
  baseCurrency: string,
  targetCurrency: string,
  customRate?: number
): number {
  if (baseCurrency === targetCurrency) {
    return 1;
  }

  const defaultRate = customRate || 2900;
  
  if (baseCurrency === 'USD' && targetCurrency === 'CDF') {
    return defaultRate;
  } else if (baseCurrency === 'CDF' && targetCurrency === 'USD') {
    return 1 / defaultRate;
  }

  // Taux par défaut
  return 1;
}