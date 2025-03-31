// context/CartContext.tsx
'use client';

import React, {
  useMemo,
  useEffect,
  useContext,
  useCallback,
  createContext,
  ReactNode,
} from 'react';
import { useAtom } from 'jotai';
import { useDispatch, useSelector } from 'react-redux';
import {
  addItemsWithQuantity,
  addItemWithQuantity,
  removeItemOrQuantity,
  removeItem,
  resetCart as reset,
  initialState
} from './cartSlice';
import { useLocalStorage } from './../../hooks/use-local-storage';
import { getItem, inStock } from './cart.utils';
import { verifiedResponseAtom } from './../checkout';
import { CART_KEY } from './../../config/constants';
import { TProduct as Item } from './../../types';
import { useAmountResolver } from "./../../hooks/use-amount-resolver.ts";
import { RootState } from '../index.ts';

interface CartProviderState {
  items: Item[];
  isEmpty: boolean;
  totalItems: number;
  totalUniqueItems: number;
  total: number;
  addItemsToCart: (items: Item[]) => void;
  addItemToCart: (item: Item, quantity: number) => void;
  removeItemFromCart: (id: Item['id']) => void;
  clearItemFromCart: (id: Item['id']) => void;
  getItemFromCart: (id: Item['id']) => Item | undefined;
  isInCart: (id: Item['id']) => boolean;
  isInStock: (id: Item['id']) => boolean;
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

export const CartProvider: React.FC<CartProviderProps> = ({ cartKey, children }) => {
  const [savedCart, saveCart] = useLocalStorage(cartKey ?? CART_KEY, JSON.stringify(initialState));
  const dispatch = useDispatch();
  const cartState = useSelector((state: RootState) => state.cartReducer.cart);
  const [, emptyVerifiedResponse] = useAtom(verifiedResponseAtom);
  const { convertAmount } = useAmountResolver();

  useEffect(() => {
    emptyVerifiedResponse(null);
  }, [emptyVerifiedResponse, cartState]);

  useEffect(() => {
    saveCart(JSON.stringify(cartState));
  }, [cartState, saveCart]);

  const addItemsToCart = (items: Item[]) => dispatch(addItemsWithQuantity(items));
  const addItemToCart = (item: Item, quantity: number) => dispatch(addItemWithQuantity({ item, quantity }));
  const removeItemFromCart = (id: Item['id']) => dispatch(removeItemOrQuantity({ id }));
  const clearItemFromCart = (id: Item['id']) => dispatch(removeItem(id));
  const isInCart = useCallback((id: Item['id']) => !!getItem(cartState?.items, id), [cartState?.items]);
  const getItemFromCart = useCallback((id: Item['id']) => getItem(cartState.items, id), [cartState?.items]);
  const isInStock = useCallback((id: Item['id']) => inStock(cartState.items, id), [cartState?.items]);
  const updateCartLanguage: any = (language: string) => dispatch(updateCartLanguage(language));
  const resetCart = () => dispatch(reset());

  const subTotal = cartState.items.reduce(
    (acc: number, item: Item) => acc + (convertAmount(item.amount, item.currency.min)) * (item.quantity ?? 1), 0
  );
  //const tax = subTotal * (TAX_PERCENTAGE / 100);
  //const total = subTotal + tax;
  const total = subTotal;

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
  }), [cartState, getItemFromCart, isInCart, isInStock]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};