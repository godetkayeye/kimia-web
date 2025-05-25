import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    addItemWithQuantity,
    removeItemOrQuantity,
    removeItem,
    addCombination,
    removeCombination,
    resetCart,
    selectTable,
    selectCart,
    selectCartItems,
    selectCartCombinations,
    selectCartTotal,
    selectCartSubTotal,
    selectIsCartEmpty,
    selectCartItemsCount,
    selectCartTable,
} from '@/store/cart';
import { getItem, inStock, getCombination } from '@core/utils/cart-utils';
import { ArticleDepartment } from "@core/types/article-department";
import { ArticleCombination } from "@core/types/article";

export const useCart = () => {
    const dispatch = useDispatch();
    const cart = useSelector(selectCart);
    const items = useSelector(selectCartItems);
    const combinations = useSelector(selectCartCombinations);
    const total = useSelector(selectCartTotal);
    const subTotal = useSelector(selectCartSubTotal);
    const isEmpty = useSelector(selectIsCartEmpty);
    const itemsCount = useSelector(selectCartItemsCount);
    const table = useSelector(selectCartTable);

    // Fonctions pour les articles individuels
    const addItemToCart = useCallback((item: ArticleDepartment, quantity: number) => {
        dispatch(addItemWithQuantity({ item, quantity }));
    }, [dispatch]);

    const removeItemFromCart = useCallback((id: number | string, quantity?: number) => {
        dispatch(removeItemOrQuantity({ id, quantity }));
    }, [dispatch]);

    const clearItemFromCart = useCallback((id: string | number) => {
        dispatch(removeItem(id));
    }, [dispatch]);

    const isInCart = useCallback((id: string | number) => {
        return !!getItem(items, id);
    }, [items]);

    const isInStock = useCallback((id: string | number) => {
        return inStock(items, id);
    }, [items]);

    const getItemFromCart = useCallback((id: string | number) => {
        return getItem(items, id);
    }, [items]);

    // Fonctions pour les combinaisons
    const addCombinationToCart = useCallback((combination: ArticleCombination) => {
        dispatch(addCombination(combination));
    }, [dispatch]);

    const removeCombinationFromCart = useCallback((id: string | number) => {
        dispatch(removeCombination(id));
    }, [dispatch]);

    const getCombinationFromCart = useCallback((id: string | number) => {
        return getCombination(combinations, id);
    }, [combinations]);

    // Autres fonctions
    const clearCart = useCallback(() => {
        dispatch(resetCart());
    }, [dispatch]);

    const setTable = useCallback((tableId: string | undefined) => {
        dispatch(selectTable(tableId));
    }, [dispatch]);

    return {
        cart,
        totalItems: items.length + combinations.length,
        items,
        combinations,
        total,
        subTotal,
        isEmpty,
        itemsCount,
        table,
        addItemToCart,
        removeItemFromCart,
        clearItemFromCart,
        isInCart,
        isInStock,
        getItemFromCart,
        addCombinationToCart,
        removeCombinationFromCart,
        getCombinationFromCart,
        resetCart: clearCart,
        setTable,
    };
};