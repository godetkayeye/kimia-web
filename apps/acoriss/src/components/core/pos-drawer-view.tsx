'use client';

import React from 'react';
import type {TProduct, Currency, Category} from '@/types';
import toast from 'react-hot-toast';
import {Button, EmptyProductBoxIcon, Title, Text} from 'rizzui';
import cn from '@core/utils/class-names';
import {useCart} from '@/store/quick-cart/cart.context';
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import {useGetCategoriesQuery} from '@/services/categoriesQuery';
import {useCreateOrderMutation} from '@/services/orderQuery';
import DrawerHeader from '../atoms/drawer-header';
import PosOrderGroupedProducts from '../atoms/pos-order-grouped-products';
import {useAmountResolver} from "@core/hooks/use-amount-resolver.ts";
import {PaymentGateway} from "@/utils/enums.ts";
import {useModal} from "@shared//modal-views/use-modal.ts";
import {calculateCartDetailsWithMultiCategory} from "@/utils/functions.ts";
import OrderModalView from "@/components/modals/order-modal.tsx";

type POSOrderTypes = {
    className?: string;
    simpleBarClassName?: string;
    orderedItems: TProduct[];
    onOrderSuccess?: () => void;
    removeItemFromCart: (id: number) => void;
    clearItemFromCart: (id: number) => void;
};

export default function POSDrawerView(
    {
        className,
        orderedItems,
        onOrderSuccess,
    }: POSOrderTypes) {
    const {openModal} = useModal();
    const {data: cats} = useGetCategoriesQuery({})
    const {items, resetCart} = useCart();
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);
    const {convertAmount, convertAmountCurrency} = useAmountResolver()

    async function handleOrder(e: React.FormEvent) {
        e.preventDefault();
        try {
            const orderData = {
                items: items.map((item) => ({
                    article: `${item.id}`,
                    quantity: item.quantity
                })),
                method: PaymentGateway.COD,
                currency: `${currency.min}`
            }
            const result = await createOrder(orderData).unwrap();

            if (result) {
                resetCart()
                onOrderSuccess?.()
            }

            toast.success(<Text as="b">
                Commande enregistrée avec succès
            </Text>);
        } catch (error) {
            // Gérer l'erreur (par exemple, afficher un message d'erreur)
            toast.error(<Text as="b">
                Oups! Une erreur s&apos;est produite lors de l&apos;enregistrement de la commande
            </Text>);
            console.error('Erreur lors de la création de la commande:', error);
        }
    }

    const cartTotal = calculateCartDetailsWithMultiCategory(items.map(p => ({
        ...p,
        amount: convertAmount(p.amount, p.currency.min)
    })), cats ?? [], convertAmountCurrency, convertAmount, currency.min)

    return (
        <div
            className={cn(
                'sticky top-3 flex h-[calc(100vh-120px)] flex-col justify-between rounded-lg border border-muted p-0 xl:top-24',
                className ?? ""
            )}
        >
            <DrawerHeader
                heading={"Confirmer la commande"}
                onClose={() => (onOrderSuccess ? onOrderSuccess() : () => null)}
            />
            <div className="px-5 pb-0 overflow-scroll pe-3 lg:px-7 lg:pb-0">
                {!!orderedItems?.length && (
                    <PosOrderGroupedProducts
                        cartTotal={cartTotal}
                    />
                    // <POSOrderProducts
                    //   orderedItems={orderedItems}
                    //   removeItemFromCart={removeItemFromCart}
                    //   clearItemFromCart={clearItemFromCart}
                    //   itemClassName="pe-4"
                    //   simpleBarClassName={simpleBarClassName}
                    //   showControls
                    // />
                )}
            </div>
            {!orderedItems?.length && (
                <div className="flex h-full flex-col justify-between">
                    <span/>
                    <div>
                        <EmptyProductBoxIcon className="mx-auto h-auto w-52 text-gray-400"/>
                        <Title as="h5" className="mt-6 text-center">
                            Le panier est vide!
                        </Title>
                        <Text className="mt-1 text-center">
                            Remplir
                        </Text>
                    </div>
                    <div className="px-4">
                        <Button
                            className="w-full"
                            variant="flat"
                            onClick={() => (onOrderSuccess ? onOrderSuccess() : () => null)}
                        >
                            Retour
                        </Button>
                    </div>
                </div>
            )}
            {!!orderedItems?.length && (
                <div className="border-t gap-3 flex flex-col border-gray-300 p-3">
                    <PriceCalculation
                        categories={cats}
                    />
                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            className=""
                            isLoading={isLoading}
                            onClick={handleOrder}
                            color={"secondary"}
                        >
                            Commander
                        </Button>
                        <Button
                            disabled={isLoading}
                            className=""
                            onClick={() => openModal({
                                    view: (
                                        <OrderModalView
                                            resetCart={resetCart}
                                            total={cartTotal.cartTotal}
                                            items={items}
                                            closeMobileSidebar={onOrderSuccess}
                                            categories={cats}
                                        />
                                    ),
                                    customSize: '700px'
                                }
                            )}
                        >
                            Payer
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export function PriceCalculation({categories}: { categories: Category[] }) {
    {
        const {convertAmountCurrency, convertAmount, formatCurrency} = useAmountResolver();
        const currency: Currency = useSelector((state: RootState) => state.currencies.current);

        const {items} = useCart();

        const usdTotal = calculateCartDetailsWithMultiCategory(items.map(p => ({
            ...p,
            amount: convertAmount(p.amount, p.currency.min)
        })), categories ?? [], convertAmountCurrency, convertAmount, currency.min, 'USD')

        const cdfTotal = calculateCartDetailsWithMultiCategory(items.map(p => ({
            ...p,
            amount: convertAmount(p.amount, p.currency.min)
        })), categories ?? [], convertAmountCurrency, convertAmount, currency.min, 'CDF')

        return (
            <div className="">
                <p className="flex items-center justify-between text-base">
                    <span className="text-gray-900">Total USD:</span>
                    <span
                        className="text-gray-900 font-semibold">{formatCurrency(usdTotal.cartTotal, 'USD', false)}</span>
                </p>
                <p className="flex items-center justify-between border-gray-300 text-base">
                    <span className="text-gray-900">Total CDF:</span>
                    <span
                        className="text-gray-900 font-semibold">{formatCurrency(cdfTotal.cartTotal, 'CDF', false)}</span>
                </p>
            </div>
        );

    }
}
