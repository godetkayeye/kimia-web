'use client';

import React, {
    useMemo,
    useEffect,
    useContext,
    useCallback,
    createContext,
    ReactNode,
} from 'react';
import {useAtom} from 'jotai';
import {useDispatch, useSelector} from 'react-redux';
import {
    addItemsWithQuantity,
    addItemWithQuantity,
    removeItemOrQuantity,
    removeItem,
    resetCart as reset,
    initialState,
    loadSavedCart,
} from './cartSlice';
import {getItem, inStock} from './cart.utils';
import {TProduct as ArticleDepartment, Currency} from '@/types';
import {RootState} from '@/store';
import {CART_KEY} from '@core/config/constants';
import {verifiedResponseAtom} from '../checkout';
import {useLocalStorage} from "@core/hooks/use-local-storage.ts";
import {useAmountResolver} from "@core/hooks/use-amount-resolver.ts";

interface CartProviderState {
    items: ArticleDepartment[];
    isEmpty: boolean;
    totalItems: number;
    totalUniqueItems: number;
    total: number;
    subTotal: number;
    tax: number;
    addItemsToCart: (items: ArticleDepartment[]) => void;
    addItemToCart: (item: ArticleDepartment, quantity: number) => void;
    removeItemFromCart: (id: ArticleDepartment['id']) => void;
    clearItemFromCart: (id: ArticleDepartment['id']) => void;
    getItemFromCart: (id: ArticleDepartment['id']) => ArticleDepartment | undefined;
    isInCart: (id: ArticleDepartment['id']) => boolean;
    isInStock: (id: ArticleDepartment['id']) => boolean;
    resetCart: () => void;
    updateCartLanguage: (language: string) => void;
}

export const CartContext = createContext<CartProviderState | undefined>(undefined);

CartContext.displayName = 'CartContext';

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error(`useCart must be used within a CartProvider`);
    }
    return useMemo(() => context, [context]);
};

interface CartProviderProps {
    cartKey?: string;
    children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({cartKey, children}) => {
    const [savedCart, saveCart] = useLocalStorage(cartKey ?? CART_KEY, JSON.stringify(initialState));
    const dispatch = useDispatch();
    const cartState = useSelector((state: RootState) => state.cartReducer.cart);
    const [, emptyVerifiedResponse] = useAtom(verifiedResponseAtom);
    const {convertAmount} = useAmountResolver();
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);

    useEffect(() => {
        emptyVerifiedResponse(null);
    }, [emptyVerifiedResponse, cartState]);

    useEffect(() => {
        // Charger le panier sauvegardé dans Redux au démarrage
        const parsedCart = JSON.parse(savedCart ?? "");
        if (parsedCart.items.length > 0) {
            dispatch(loadSavedCart(parsedCart.items)); // Assurez-vous d'avoir cette action dans le slice
        }
    }, [dispatch, savedCart]);

    useEffect(() => {
        saveCart(JSON.stringify(cartState)); // Sauvegarder le panier dans le localStorage
    }, [cartState, saveCart]);

    const addItemsToCart = (items: ArticleDepartment[]) => dispatch(addItemsWithQuantity(items));
    const addItemToCart = (item: ArticleDepartment, quantity: number) => dispatch(addItemWithQuantity({
        item,
        quantity
    }));
    const removeItemFromCart = (id: ArticleDepartment['id']) => dispatch(removeItemOrQuantity({id}));
    const clearItemFromCart = (id: ArticleDepartment['id']) => dispatch(removeItem(id));
    const isInCart = useCallback((id: ArticleDepartment['id']) => !!getItem(cartState?.items, id), [cartState?.items]);
    const getItemFromCart = useCallback((id: ArticleDepartment['id']) => getItem(cartState.items, id), [cartState?.items]);
    const isInStock = useCallback((id: ArticleDepartment['id']) => inStock(cartState.items, id), [cartState?.items]);
    const updateCartLanguage: (l: string) => any = (language: string) => dispatch(updateCartLanguage(language));
    const resetCart = () => dispatch(reset());

    const subTotal = cartState.items.reduce(
        (acc: number, item: ArticleDepartment) => acc + (convertAmount(item.amount, item.currency.min)) * (item?.quantity ?? 1), 0
    );

    const total = subTotal; // Vous pouvez calculer la taxe et le total ici si nécessaire

    const value = useMemo(() => ({
        ...cartState,
        subTotal,
        total,
        addItemsToCart,
        addItemToCart,
        removeItemFromCart,
        clearItemFromCart,
        getItemFromCart,
        isInCart,
        isInStock,
        resetCart,
        updateCartLanguage,
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }), [cartState, getItemFromCart, isInCart, isInStock, currency]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};