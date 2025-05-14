import { ArticleDepartment } from '@/types/article-department';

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
    const article = articles.find(a => a?.shortcode === shortcode);
    if (!article) return items;
    
    return addItemWithQuantity(items, article, 1);
}

export function removeItemOrQuantity(
    items: ArticleDepartment[],
    id: string,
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

export function removeItem(items: ArticleDepartment[], id: string) {
    return items.filter((item) => item.id !== id);
}

export function getItem(items: ArticleDepartment[], id: string) {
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

export function inStock(items: ArticleDepartment[], id: string) {
    const item = getItem(items, id);
    if (item) {
        return (item.quantity || 0) < (item.stock || 0);
    }
    return false;
}

export function calculateItemTotals(items: ArticleDepartment[]) {
    return items.map((item) => ({
        ...item,
        itemTotal: item.price * (item.quantity || 0),
    }));
}

export function calculateTotal(items: ArticleDepartment[]) {
    return items.reduce((total, item) => {
        const itemAmount = item.price || 0;
        const itemQuantity = item.quantity || 0;
        return total + (itemAmount * itemQuantity);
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
