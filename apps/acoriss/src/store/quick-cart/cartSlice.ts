import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {TProduct as ArticleDepartment} from '@/types';
import {
    UpdateItemInput,
    addItemWithQuantity as addItemWithQuantityUtil,
    removeItemOrQuantity as removeItemOrQuantityUtil,
    addItem as addItemUtil,
    updateItem as updateItemUtil,
    removeItem as removeItemUtil,
    calculateUniqueItems as calculateUniqueItemsUtil,
    calculateTotalItems as calculateTotalItemsUtil,
    calculateTotal as calculateTotalUtil,
    addItemByScan as addItemByScanUtil,
} from '@/store/quick-cart/cart.utils';

interface Metadata {
    [key: string]: any;
}

export interface CartState {
    items: ArticleDepartment[];
    isEmpty: boolean;
    totalItems: number;
    totalUniqueItems: number;
    total: number;
    meta?: Metadata | null;
    language: string;
    table?: number
}

export const initialState: CartState = {
    items: [],
    isEmpty: true,
    totalItems: 0,
    totalUniqueItems: 0,
    total: 0,
    meta: null,
    language: 'en',
    table: undefined
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItemsWithQuantity(state, action: PayloadAction<ArticleDepartment[]>) {
            const items = [...state.items, ...action.payload];
            // Met à jour directement l'état sans retourner un nouvel objet
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        addItemWithQuantity(state, action: PayloadAction<{ item: ArticleDepartment; quantity: number }>) {
            const items = addItemWithQuantityUtil(state.items, action.payload.item, action.payload.quantity);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        removeItemOrQuantity(state, action: PayloadAction<{ id: ArticleDepartment['id']; quantity?: number }>) {
            const items = removeItemOrQuantityUtil(state.items, action.payload.id, action.payload.quantity ?? 1);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        addItem(state, action: PayloadAction<ArticleDepartment>) {
            const items = addItemUtil(state.items, action.payload);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        addItemByScan(state, action: PayloadAction<{ shortcode?: string; articles: ArticleDepartment[] }>) {
            const items = addItemByScanUtil(action.payload.articles, state.items, action.payload.shortcode);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        removeItem(state, action: PayloadAction<ArticleDepartment['id']>) {
            const items = removeItemUtil(state.items, action.payload);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        updateItem(state, action: PayloadAction<{ id: ArticleDepartment['id']; item: UpdateItemInput }>) {
            const items = updateItemUtil(state.items, action.payload.id, action.payload.item);
            state.items = items;
            state.isEmpty = items.length === 0;
            state.totalItems = calculateTotalItemsUtil(items);
            state.totalUniqueItems = calculateUniqueItemsUtil(items);
            state.total = calculateTotalUtil(items);
        },
        resetCart() {
            return initialState;
        },
        updateCartLanguage(state, action: PayloadAction<string>) {
            state.language = action.payload;
        },
        loadSavedCart: (state, action: PayloadAction<ArticleDepartment[]>) => {
            state.items = action.payload;
        },
        selectTable: (state, {payload}: { payload?: string }) => {
            state.table = payload ? Number(payload) : undefined
            return state
        }
    },
});

// Exportez les actions
export const {
    addItemsWithQuantity,
    addItemWithQuantity,
    removeItemOrQuantity,
    addItem,
    addItemByScan,
    removeItem,
    updateItem,
    resetCart,
    updateCartLanguage,
    loadSavedCart,
    selectTable
} = cartSlice.actions;

// Exportez le reducer
export default cartSlice.reducer;