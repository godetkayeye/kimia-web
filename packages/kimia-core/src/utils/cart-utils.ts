import { ArticleDepartment } from '@core/types/article-department';
import { ArticleCombination } from '@core/types/article';
import { Currency } from '@core/types/currency';
import { convertAmount } from './currency-converter';

export interface UpdateItemInput {
    quantity?: number;
    [key: string]: any;
}

export function addItemWithQuantity(
    items: ArticleDepartment[],
    item: ArticleDepartment,
    quantity: number
) {
    if (quantity <= 0) {
        throw new Error("cartQuantity can't be zero or less than zero");
    }

    const existingItemIndex = items.findIndex(
        (existingItem) => existingItem.id === item.id
    );

    if (existingItemIndex > -1) {
        const newItems = [...items];
        newItems[existingItemIndex].quantity = (newItems[existingItemIndex].quantity || 0) + quantity;
        return newItems;
    }
    return [...items, { ...item, quantity }];
}

export function addItemByScan(
    articles: ArticleDepartment[],
    items: ArticleDepartment[],
    shortcode?: string
) {
    if (!shortcode) return items;
    const article = articles.find(a => a?.barcode === shortcode);
    if (!article) return items;

    return addItemWithQuantity(items, article, 1);
}

export function removeItemOrQuantity(
    items: ArticleDepartment[],
    id: number | string,
    quantity: number
) {
    return items.reduce((acc: ArticleDepartment[], item) => {
        if (item.id === id) {
            const newQuantity = (item.quantity || 0) - quantity;
            return newQuantity > 0
                ? [...acc, { ...item, quantity: newQuantity }]
                : acc;
        }
        return [...acc, item];
    }, []);
}

export function removeItem(items: ArticleDepartment[], id: string|number) {
    return items.filter((item) => item.id !== id);
}

export function getItem(items: ArticleDepartment[], id: string|number) {
    return items?.find((item) => item.id === id);
}

export function updateItem(
    items: ArticleDepartment[],
    id: string,
    item: UpdateItemInput
) {
    return items.map((existingItem) =>
        existingItem.id === id ? { ...existingItem, ...item } : existingItem
    );
}

export function inStock(items: ArticleDepartment[], id: string|number) {
    const item = getItem(items, id);
    if (item) {
        return (item.quantity || 0) < (item.stock || 0);
    }
    return false;
}

export function calculateItemTotals(items: ArticleDepartment[]) {
    return items.map((item) => ({
        ...item,
        itemTotal: item.salePrice * (item.quantity || 0),
    }));
}


/**
 * Calcule le total des articles en tenant compte des conversions de devise
 * @param items Articles du panier
 * @param targetCurrency Devise cible pour le total
 * @returns Total converti dans la devise cible
 */
export function calculateTotal(
    items: ArticleDepartment[],
    targetCurrency?: string
) {
    return items.reduce((total, item) => {
        const itemAmount = item.salePrice || 0;
        const itemQuantity = item.quantity || 0;
        const itemCurrency = item.currency?.code || 'USD';
        
        // Convertir le montant si une devise cible est spécifiée
        const convertedAmount = targetCurrency 
            ? convertAmount(itemAmount, itemCurrency, targetCurrency)
            : itemAmount;
            
        return total + (convertedAmount * itemQuantity);
    }, 0);
}

export function calculateTotalItems(items: ArticleDepartment[]) {
    return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
}

export function calculateUniqueItems(items: ArticleDepartment[]) {
    return items.length;
}

interface PriceValues {
    totalAmount: number;
    tax: number;
    shipping_charge: number;
}

export function calculatePaidTotal(
    { totalAmount, tax, shipping_charge }: PriceValues,
    discount?: number
) {
    let paidTotal = totalAmount + tax + shipping_charge;
    if (discount) {
        paidTotal = paidTotal - discount;
    }
    return paidTotal;
}

// Nouvelles fonctions pour les combinaisons
export function addCombination(
    combinations: ArticleCombination[],
    combination: ArticleCombination
) {
    // Vérifier si la combinaison existe déjà (par exemple par son ID)
    const existingCombinationIndex = combinations.findIndex(
        (existingCombination) => existingCombination.id === combination.id
    );

    if (existingCombinationIndex > -1) {
        // Si la combinaison existe, incrémenter sa quantité
        const newCombinations = [...combinations];
        newCombinations[existingCombinationIndex].quantity =
            (newCombinations[existingCombinationIndex].quantity || 0) + 1;
        return newCombinations;
    }

    // Sinon, ajouter la nouvelle combinaison avec une quantité de 1
    return [...combinations, { ...combination, quantity: 1 }];
}

export function removeCombination(
    combinations: ArticleCombination[],
    id: string | number
) {
    return combinations.filter((combination) => combination.id !== id);
}

export function getCombination(
    combinations: ArticleCombination[],
    id: string | number
) {
    return combinations.find((combination) => combination.id === id);
}

/**
 * Calcule le total des combinaisons en tenant compte des conversions de devise
 * @param combinations Combinaisons du panier
 * @param targetCurrency Devise cible pour le total
 * @returns Total converti dans la devise cible
 */
export function calculateCombinationsTotal(
    combinations: ArticleCombination[],
    targetCurrency?: string
) {
    return combinations.reduce((total, combination) => {
        const price = combination.category.combinationAmount || 0;
        const quantity = combination.quantity || 1;
        const combinationCurrency = combination.category.combinationCurrency?.code || 'USD';
        
        // Convertir le montant si une devise cible est spécifiée
        const convertedPrice = targetCurrency 
            ? convertAmount(price, combinationCurrency, targetCurrency)
            : price;
            
        return total + (convertedPrice * quantity);
    }, 0);
}

/**
 * Calcule le total global (articles + combinaisons) en tenant compte des conversions de devise
 * @param items Articles du panier
 * @param combinations Combinaisons du panier
 * @param targetCurrency Devise cible pour le total
 * @returns Total global converti dans la devise cible
 */
export function calculateGrandTotal(
    items: ArticleDepartment[],
    combinations: ArticleCombination[],
    targetCurrency?: string
) {
    const itemsTotal = calculateTotal(items, targetCurrency);
    const combinationsTotal = calculateCombinationsTotal(combinations, targetCurrency);
    
    return itemsTotal + combinationsTotal;
}