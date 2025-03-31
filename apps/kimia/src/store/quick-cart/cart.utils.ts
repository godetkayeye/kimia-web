import { TProduct as Product } from '@/types';

export interface UpdateItemInput extends Partial<Omit<Product, 'id'>> { }

export function addItemWithQuantity(
  items: Product[],
  item: Product,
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
  return [...items, { ...item, quantity }];
}

export function addItemByScan(
  articles: Product[],
  items: Product[],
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
    return [...items, { ...item, quantity: 1 }]
  }

  return items;
}

export function removeItemOrQuantity(
  items: Product[],
  id: Product['id'],
  quantity: number
) {
  return items.reduce((acc: Product[], item) => {
    if (item.id === id) {
      const newQuantity = item.quantity! - quantity;

      return newQuantity > 0
        ? [...acc, { ...item, quantity: newQuantity }]
        : [...acc];
    }
    return [...acc, item];
  }, []);
}
// Simple CRUD for Item
export function addItem(items: Product[], item: Product) {
  return [...items, item];
}

export function getItem(items: Product[], id: Product['id']) {
  return items?.find((item) => item.id === id);
}

export function updateItem(
  items: Product[],
  id: Product['id'],
  item: UpdateItemInput
) {
  return items.map((existingItem) =>
    existingItem.id === id ? { ...existingItem, ...item } : existingItem
  );
}

export function removeItem(items: Product[], id: Product['id']) {
  return items.filter((existingItem) => existingItem.id !== id);
}
export function inStock(items: Product[], id: Product['id']) {
  const item = getItem(items, id);
  return item?.article.isActive
}
export const calculateItemTotals = (items: Product[]) =>
  items.map((item) => ({
    ...item,
    itemTotal: item.amount * item.quantity!,
  }));

export const calculateTotal = (items: Product[]) =>
  items.reduce((total, item) => total + item.quantity! * item.amount, 0);

export const calculateTotalItems = (items: Product[]) =>
  items.reduce((sum, item) => sum + item.quantity!, 0);

export const calculateUniqueItems = (items: Product[]) => items.length;

interface PriceValues {
  totalAmount: number;
  tax: number;
  shipping_charge: number;
}
export const calculatePaidTotal = (
  { totalAmount, tax, shipping_charge }: PriceValues,
  discount?: number
) => {
  let paidTotal = totalAmount + tax + shipping_charge;
  if (discount) {
    paidTotal = paidTotal - discount;
  }
  return paidTotal;
};
