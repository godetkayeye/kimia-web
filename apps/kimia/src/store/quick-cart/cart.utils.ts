import {TProduct as ArticleDepartment} from '@/types';

export type UpdateItemInput = Partial<Omit<ArticleDepartment, 'id'>>

export function addItemWithQuantity(
    items: ArticleDepartment[],
    item: ArticleDepartment,
    quantity: number
) {
    if (quantity <= 0)
        throw new Error("cartQuantity can't be zero or less than zero");
    const existingItemIndex = items.findIndex(
        (existingItem) => existingItem.id === item.id
    );

    if (existingItemIndex > -1) {
        const newItems = [...items];
        if (newItems[existingItemIndex].quantity) {
            newItems[existingItemIndex].quantity += quantity;
        } else {
            newItems[existingItemIndex].quantity = 1
        }
        return newItems;
    }
    return [...items, {...item, quantity}];
}

export function addItemByScan(
    articles: ArticleDepartment[],
    items: ArticleDepartment[],
    shortcode: string | undefined,
) {

    const existingItemIndex = items.findIndex(
        (existingItem) => String(existingItem.article?.shortcode) === String(shortcode?.trim())
    );

    if (existingItemIndex > -1) {
        const newItems = [...items];
        if (newItems[existingItemIndex].quantity) {
            newItems[existingItemIndex].quantity += 1;
        } else {
            newItems[existingItemIndex].quantity = 1
        }
        return newItems;
    }

    const item = articles.find(product => String(product.article?.shortcode) === String(shortcode?.trim()));

    if (item) {
        return [...items, {...item, quantity: 1}]
    }

    return items;
}

export function removeItemOrQuantity(
    items: ArticleDepartment[],
    id: ArticleDepartment['id'],
    quantity: number
) {
    return items.reduce((acc: ArticleDepartment[], item) => {
        if (item.id === id) {
            const newQuantity = item.quantity! - quantity;

            return newQuantity > 0
                ? [...acc, {...item, quantity: newQuantity}]
                : [...acc];
        }
        return [...acc, item];
    }, []);
}

// Simple CRUD for Item
export function addItem(items: ArticleDepartment[], item: ArticleDepartment) {
    return [...items, item];
}

export function getItem(items: ArticleDepartment[], id: ArticleDepartment['id']) {
    return items?.find((item) => item.id === id);
}

export function updateItem(
    items: ArticleDepartment[],
    id: ArticleDepartment['id'],
    item: UpdateItemInput
) {
    return items.map((existingItem) =>
        existingItem.id === id ? {...existingItem, ...item} : existingItem
    );
}

export function removeItem(items: ArticleDepartment[], id: ArticleDepartment['id']) {
    return items.filter((existingItem) => existingItem.id !== id);
}

export function inStock(items: ArticleDepartment[], id: ArticleDepartment['id']) {
    const item = getItem(items, id);
    return item?.article.isActive
}

export const calculateItemTotals = (items: ArticleDepartment[]) =>
    items.map((item) => ({
        ...item,
        itemTotal: item.amount * item.quantity!,
    }));

export const calculateTotal = (items: ArticleDepartment[]) =>
    items.reduce((total, item) => total + item.quantity! * item.amount, 0);

export const calculateTotalItems = (items: ArticleDepartment[]) =>
    items.reduce((sum, item) => sum + item.quantity!, 0);

export const calculateUniqueItems = (items: ArticleDepartment[]) => items.length;

interface PriceValues {
    totalAmount: number;
    tax: number;
    shipping_charge: number;
}

export const calculatePaidTotal = (
    {totalAmount, tax, shipping_charge}: PriceValues,
    discount?: number
) => {
    let paidTotal = totalAmount + tax + shipping_charge;
    if (discount) paidTotal = paidTotal - discount;
    return paidTotal;
};
