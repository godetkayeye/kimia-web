import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ArticleDepartment } from '@core/types/article-department.ts';
import {Currency, initalCurrency} from '@core/types/currency.ts';
import {
    addItemWithQuantity as addItemWithQuantityUtil,
    removeItemOrQuantity as removeItemOrQuantityUtil,
    calculateUniqueItems,
    calculateTotalItems,
    calculateTotal,
    addItemByScan as addItemByScanUtil,
    removeItem as removeItemUtil,
} from '@core/utils/cart-utils.ts';
import {LOCALE_DEFAULT} from "../../../../apps/kimia-manager/src/config/constants";

export interface CartState {
    items: ArticleDepartment[];
    isEmpty: boolean;
    totalItems: number;
    totalUniqueItems: number;
    total: number;
    subTotal: number;
    tax: number;
    currency: Currency;
    language: string;
    meta?: Record<string, unknown>;
}

export const initialState: CartState = {
    items: [],
    isEmpty: true,
    totalItems: 0,
    totalUniqueItems: 0,
    total: 0,
    subTotal: 0,
    tax: 0,
    currency: initalCurrency,
    language: LOCALE_DEFAULT,
    meta: {},
};

const updateCartState = (state: CartState, items: ArticleDepartment[]) => {
    state.items = items;
    state.isEmpty = items.length === 0;
    state.totalItems = calculateTotalItems(items);
    state.totalUniqueItems = calculateUniqueItems(items);
    state.total = calculateTotal(items);
    state.subTotal = state.total; // Peut être modifié si besoin de calculs différents
};

const cart = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItemsWithQuantity: (state, action: PayloadAction<ArticleDepartment[]>) => {
            const items = [...state.items, ...action.payload];
            updateCartState(state, items);
        },
        
        addItemWithQuantity: (state, action: PayloadAction<{ item: ArticleDepartment; quantity: number }>) => {
            const items = addItemWithQuantityUtil(
                state.items,
                action.payload.item,
                action.payload.quantity
            );
            updateCartState(state, items);
        },

        addItemByScan: (state, action: PayloadAction<{ shortcode?: string; articles: ArticleDepartment[] }>) => {
            const items = addItemByScanUtil(
                action.payload.articles,
                state.items,
                action.payload.shortcode
            );
            updateCartState(state, items);
        },

        removeItemOrQuantity: (state, action: PayloadAction<{ id: string; quantity?: number }>) => {
            const items = removeItemOrQuantityUtil(
                state.items,
                action.payload.id,
                action.payload.quantity ?? 1
            );
            updateCartState(state, items);
        },

        removeItem: (state, action: PayloadAction<string>) => {
            const items = removeItemUtil(state.items, action.payload);
            updateCartState(state, items);
        },

        updateCartCurrency: (state, action: PayloadAction<Currency>) => {
            state.currency = action.payload;
            // Recalculer les totaux si nécessaire avec le nouveau taux de change
            const items = [...state.items];
            updateCartState(state, items);
        },

        updateCartLanguage: (state, action: PayloadAction<string>) => {
            state.language = action.payload;
        },

        updateCartMeta: (state, action: PayloadAction<Record<string, unknown>>) => {
            state.meta = { ...state.meta, ...action.payload };
        },

        loadSavedCart: (state, action: PayloadAction<ArticleDepartment[]>) => {
            updateCartState(state, action.payload);
        },

        resetCart: () => initialState,
    },
});

// Selectors
export const selectCart = (state: { cart: CartState }) => state.cart;
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) => state.cart.total;
export const selectCartItemsCount = (state: { cart: CartState }) => state.cart.totalItems;
export const selectIsCartEmpty = (state: { cart: CartState }) => state.cart.isEmpty;
export const selectCartCurrency = (state: { cart: CartState }) => state.cart.currency;

export const {
    addItemsWithQuantity,
    addItemWithQuantity,
    addItemByScan,
    removeItemOrQuantity,
    removeItem,
    updateCartCurrency,
    updateCartLanguage,
    updateCartMeta,
    loadSavedCart,
    resetCart,
} = cart.actions;

export default cart.reducer;