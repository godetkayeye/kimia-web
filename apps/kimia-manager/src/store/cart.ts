import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ArticleDepartment } from '@core/types/article-department';
import { ArticleCombination } from '@core/types/article';
import { Currency, initalCurrency } from '@core/types/currency';
import {
    addItemWithQuantity as addItemWithQuantityUtil,
    removeItemOrQuantity as removeItemOrQuantityUtil,
    calculateUniqueItems,
    calculateTotalItems,
    calculateTotal,
    addItemByScan as addItemByScanUtil,
    removeItem as removeItemUtil,
    addCombination as addCombinationUtil,
    removeCombination as removeCombinationUtil,
    calculateCombinationsTotal,
    calculateGrandTotal,
} from '@core/utils/cart-utils';
import { LOCALE_DEFAULT } from "@core/config/constants";

export interface CartState {
    items: ArticleDepartment[];
    combinations: ArticleCombination[];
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
    combinations: [],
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

const updateCartState = (state: CartState, items: ArticleDepartment[], combinations: ArticleCombination[] = []) => {
    state.items = items;
    state.combinations = combinations;
    state.isEmpty = items.length === 0 && combinations.length === 0;
    state.totalItems = calculateTotalItems(items) + combinations.length;
    state.totalUniqueItems = calculateUniqueItems(items) + combinations.length;
    
    // Utiliser la fonction calculateGrandTotal avec la devise actuelle
    state.total = calculateGrandTotal(items, combinations, state.currency.code);
    state.subTotal = state.total; // Peut être modifié si besoin de calculs différents
};

const cart = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItemsWithQuantity: (state, action: PayloadAction<ArticleDepartment[]>) => {
            const items = [...state.items, ...action.payload];
            updateCartState(state, items, state.combinations);
        },
        
        addItemWithQuantity: (state, action: PayloadAction<{ item: ArticleDepartment; quantity: number }>) => {
            const items = addItemWithQuantityUtil(
                state.items,
                action.payload.item,
                action.payload.quantity
            );
            updateCartState(state, items, state.combinations);
        },

        addItemByScan: (state, action: PayloadAction<{ barcode?: string; articles: ArticleDepartment[] }>) => {
            const items = addItemByScanUtil(
                action.payload.articles,
                state.items,
                action.payload.barcode
            );
            updateCartState(state, items, state.combinations);
        },

        removeItemOrQuantity: (state, action: PayloadAction<{ id: number | string; quantity?: number }>) => {
            const items = removeItemOrQuantityUtil(
                state.items,
                action.payload.id,
                action.payload.quantity ?? 1
            );
            updateCartState(state, items, state.combinations);
        },

        removeItem: (state, action: PayloadAction<string | number>) => {
            const items = removeItemUtil(state.items, action.payload);
            updateCartState(state, items, state.combinations);
        },

        addCombination: (state, action: PayloadAction<ArticleCombination>) => {
            const combinations = addCombinationUtil(
                state.combinations,
                action.payload
            );
            updateCartState(state, state.items, combinations);
        },

        removeCombination: (state, action: PayloadAction<string | number>) => {
            const combinations = removeCombinationUtil(
                state.combinations,
                action.payload
            );
            updateCartState(state, state.items, combinations);
        },

        updateCartCurrency: (state, action: PayloadAction<Currency>) => {
            state.currency = action.payload;
            // Recalculer les totaux avec le nouveau taux de change
            state.total = calculateGrandTotal(state.items, state.combinations, action.payload.code);
            state.subTotal = state.total;
        },

        updateCartLanguage: (state, action: PayloadAction<string>) => {
            state.language = action.payload;
        },

        updateCartMeta: (state, action: PayloadAction<Record<string, unknown>>) => {
            state.meta = { ...state.meta, ...action.payload };
        },

        selectTable: (state, action: PayloadAction<string | undefined>) => {
            state.meta = { 
                ...state.meta, 
                table: action.payload 
            };
        },

        loadSavedCart: (state, action: PayloadAction<{ items: ArticleDepartment[], combinations: ArticleCombination[] }>) => {
            updateCartState(state, action.payload.items, action.payload.combinations);
        },

        resetCart: () => initialState,

        updateCartTotal: (state, action: PayloadAction<number>) => {
            state.total = action.payload;
            state.subTotal = action.payload; // Mettre à jour également le sous-total si nécessaire
        },
    },
});

// Selectors
export const selectCart = (state: { cart: CartState }) => state.cart;
export const selectCartItems = (state: { cart: CartState }) => state.cart?.items || [];
export const selectCartCombinations = (state: { cart: CartState }) => state.cart?.combinations || [];
export const selectCartTotal = (state: { cart: CartState }) => state.cart?.total || 0;
export const selectCartSubTotal = (state: { cart: CartState }) => state.cart?.subTotal || 0;
export const selectCartItemsCount = (state: { cart: CartState }) => state.cart?.totalItems || 0;
export const selectIsCartEmpty = (state: { cart: CartState }) => !state.cart || state.cart.isEmpty;
export const selectCartCurrency = (state: { cart: CartState }) => state.cart?.currency || initalCurrency;
export const selectCartTable = (state: { cart: CartState }) => state.cart?.meta?.table as string | undefined;

export const {
    addItemsWithQuantity,
    addItemWithQuantity,
    addItemByScan,
    removeItemOrQuantity,
    removeItem,
    addCombination,
    removeCombination,
    updateCartCurrency,
    updateCartLanguage,
    updateCartMeta,
    selectTable,
    loadSavedCart,
    resetCart,
    updateCartTotal,
} = cart.actions;

export default cart.reducer;
