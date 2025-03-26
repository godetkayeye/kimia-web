import {CartTotal, Category, Combination, TProduct} from "@/types";

export function calculateCartDetailsWithMultiCategory(
    cartProducts: TProduct[],
    categories: Category[],
    priceTransformer: (total: number, currency: string, toCurrency?: string, decimal?: boolean) => string,
    convertAmount: (amount: number, currency: string, toCurrency?: string) => number,
    currency: string,
    toCurrency?: string,
): CartTotal {
    let cartTotal = 0;
    const combinationsDetails: any[] = [];
    const remainingProductsDetails: any[] = [];

    // Create a Map for quick category lookup (key: collection ID)
    const productMap = new Map<number, TProduct[]>();

    for (const product of cartProducts) {
        for (const collection of product.article.collections) {
            if (!productMap.has(collection.id)) {
                productMap.set(collection.id, []);
            }
            productMap.get(collection.id)!.push(product);
        }
    }

    // Sort categories by largest combination first
    const sortedCategories = categories
        .filter((c) => c.conditionCollections?.length)
        .sort((a, b) => (b.conditionCollections?.[0]?.length ?? 0) - (a.conditionCollections?.[0]?.length ?? 0));

    for (const category of sortedCategories) {
        for (const combination of category.conditionCollections!) {
            let combinationPossible = true;

            // Track selected products for this combination
            const combinationCartItems: TProduct[] = [];
            const usedProducts = new Set<number>(); // Prevent picking the same product twice for different categories in the combination

            for (const cat of combination) {
                const availableProducts = (productMap.get(cat.id) ?? []).filter((p) => p.quantity! > 0 && !usedProducts.has(p.id));

                if (availableProducts.length === 0) {
                    combinationPossible = false;
                    break;
                }

                // Select only **one product** per category
                const selectedProduct = availableProducts[0];
                combinationCartItems.push({...selectedProduct, quantity: 1});
                usedProducts.add(selectedProduct.id); // Mark as used
            }

            if (combinationPossible) {
                const convertedAmount = convertAmount(category.conditionAmount!, category.conditionCurrency!.min, toCurrency);
                cartTotal += convertedAmount;

                combinationsDetails.push({
                    combinationId: category.id,
                    combinationPrice: category.conditionAmount,
                    combinationDetails: combination,
                    productDetails: combinationCartItems,
                    combinationCurrency: category.conditionCurrency,
                });

                // Deduct one unit from each selected product
                combinationCartItems.forEach((item) => {
                    const originalProduct = cartProducts.find((p) => p.id === item.id);
                    if (originalProduct) {
                        originalProduct.quantity! -= 1;
                    }
                });
            }
        }
    }

    // Process remaining products
    for (const product of cartProducts) {
        if (product.quantity! > 0) {
            const totalPrice = convertAmount(product.amount * product.quantity!, currency, toCurrency);
            cartTotal += totalPrice;
            remainingProductsDetails.push(product);
        }
    }

    return {
        combinations: combinationsDetails,
        remainingProducts: remainingProductsDetails,
        cartTotal: cartTotal,
    };
}


export function extractIds(data: CartTotal) {
    const result = {};
    const combinations = groupCombinations(data.combinations)

    if (combinations.length) {
        (result as any).combinations = combinations.map((combination) => ({
            collectionId: combination.combinationId,
            // combinationDetails: combination.combinationDetails.map((detail: any) => ({ id: detail.id })),
            items: combination.productDetails.map((product: any) => ({article: product.id.toString(), quantity: 1})),
            // combinationCurrency: { id: combination.combinationCurrency.id }
            quantity: combination.quantity ?? 1,
        }));
    }

    if (data.remainingProducts.length) {
        (result as any).items = data.remainingProducts.map((unit: any) => ({
            article: unit.id.toString(),
            quantity: unit.quantity,
            // article: unit.article,
        }));
    } else {
        (result as any).items = []
    }

    return result;
}

export const groupCombinations = (combinations: Combination[]) => {
    const combinationMap = new Map<string, Combination>();
    combinations.forEach((combination) => {
        const key = combination.productDetails
            .flatMap((p) => p.id)
            .sort()
            .join(',');

        if (combinationMap.has(key)) {
            const existingCombination = combinationMap.get(key)!;
            combinationMap.set(key, {
                ...existingCombination,
                quantity: (existingCombination.quantity ?? 0) + 1,
            });
        } else {
            combinationMap.set(key, {...combination, quantity: 1});
        }
    });

    return Array.from(combinationMap.values());
}
