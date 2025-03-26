'use client';

import React from 'react';
import {TProduct as ArticleDepartment, Currency} from '@/types';
import {EmptyProductBoxIcon, Button, Title, Text} from 'rizzui';
import toast from 'react-hot-toast';
import {useCart} from '@/store/quick-cart/cart.context';
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import {calculateCartDetailsWithMultiCategory} from '@/utils/functions';
import {useGetCategoriesQuery} from '@/services/categoriesQuery';
import {useAmountResolver} from '@core/hooks/use-amount-resolver';
import {useCreateOrderMutation} from '@/services/orderQuery';
import PosOrderGroupedProducts from '../atoms/pos-order-grouped-products';
import {PriceCalculation} from './pos-drawer-view';
import OrderModalView from '../modals/order-modal';
import {PaymentGateway} from "@/utils/enums.ts";
import {useModal} from "@shared//modal-views/use-modal.ts";

type PosSidebarProps = {
    simpleBarClassName?: string;
    orderedItems: ArticleDepartment[];
    removeItemFromCart: (id: number) => void;
    clearItemFromCart: (id: number) => void;
};

function PostSidebar(
    {
        orderedItems,
    }: PosSidebarProps
) {
    const {data: cats} = useGetCategoriesQuery({})
    const {items, resetCart} = useCart();
    const {openModal, closeModal} = useModal();
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);
    const {convertAmount, convertAmountCurrency} = useAmountResolver()

    const cartTotal = calculateCartDetailsWithMultiCategory(items.map(p => ({
        ...p,
        amount: convertAmount(p.amount, p.currency.min)
    })), cats ?? [], convertAmountCurrency, convertAmount, currency.min)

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
            }

            toast.success(<Text as="b">Commande enregistrée avec succès</Text>);
        } catch (error) {
            // Gérer l'erreur (par exemple, afficher un message d'erreur)
            toast.error(<Text as="b">Erreur lors de l&apos;enregistrement de la commande</Text>);
            console.error('Erreur lors de la création de la commande:', error);
        }
    }

    return (
        <>
            <div className="flex items-center justify-between gap-3 px-5 py-3 lg:px-7">
                <Title as="h5" className="font-semibold">
                    Articles sélectionnés
                </Title>
                {orderedItems?.length > 0 && (
                    <Button variant="text" onClick={resetCart} className="pe-0">
                        Effacer tout
                    </Button>
                )}
            </div>
            <div className="px-5">
                {!!orderedItems?.length && (
                    <PosOrderGroupedProducts
                        cartTotal={cartTotal}
                    />
                    // <POSOrderProductsTwo
                    //   orderedItems={orderedItems}
                    //   removeItemFromCart={removeItemFromCart}
                    //   clearItemFromCart={clearItemFromCart}
                    //   simpleBarClassName={simpleBarClassName}
                    //   showControls
                    // />
                )}
            </div>
            {!orderedItems?.length && (
                <div className="flex h-full flex-col justify-center">
                    <span/>
                    <div>
                        <EmptyProductBoxIcon className="mx-auto h-auto w-52 text-gray-400"/>
                        <Title as="h5" className="mt-6 text-center">
                            Pas d&apos;articles trouvés
                        </Title>
                        <Text className="mt-1 text-center">Remplir</Text>
                    </div>
                </div>
            )}
            {!!orderedItems?.length && (
                <div className="border-t border-gray-300 p-5 pb-0 lg:p-7">
                    <PriceCalculation
                        categories={cats}
                    />
                    <div className="flex gap-4">
                        <Button
                            className="h-11 w-1/2"
                            isLoading={isLoading}
                            hidden={isLoading}
                            onClick={handleOrder}
                            color={"secondary"}
                        >
                            Commander
                        </Button>
                        <Button
                            hidden={isLoading}
                            className="h-11 w-1/2"
                            onClick={() => openModal({
                                    view: (
                                        <OrderModalView
                                            total={cartTotal.cartTotal}
                                            items={items}
                                            resetCart={resetCart}
                                            closeMobileSidebar={closeModal}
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
        </>
    );
}

export default PostSidebar;
