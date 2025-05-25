'use client';

import React, { useState } from 'react';
import { EmptyProductBoxIcon, Button, Title, Text } from 'rizzui';
import toast from 'react-hot-toast';
import { PriceCalculation } from '@/app/shared/point-of-sale/pos-drawer-view';
import POSOrderProductsTwo from '@/app/shared/point-of-sale/pos-order-products-two';
import { useTranslations } from "next-intl";
import OrderModalView from "@shared/point-of-sale/modal/order-modal";
import { useCreateOrderMutation } from "@core/services/orderQuery";
import { PaymentGateway } from "@core/config/enums";
import { useSelector } from "react-redux";
import {ArticleDepartment} from "@core/types/article-department";
import {useCart} from "@/hooks/use-cart";
import {useModal} from "@shared/modal-views/use-modal";
import {RootState} from "@/store";
import {Currency} from "@core/types/currency";

type PosSidebarProps = {
  simpleBarClassName?: string;
  orderedItems: ArticleDepartment[];
  removeItemFromCart: (id: number) => void;
  clearItemFromCart: (id: number) => void;
};

function PostSidebar(
  {
    simpleBarClassName,
    orderedItems,
    removeItemFromCart,
    clearItemFromCart,
  }: PosSidebarProps
) {
  const t = useTranslations("");
  const { total, items, resetCart } = useCart();
  const { openModal, closeModal } = useModal();
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const currency: Currency = useSelector((state: RootState) => state.currenciesReducer.current);

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    try {
      const orderData = {
        items: items.map((item) => ({
          article: `${item.id}`,
          quantity: item.quantity
        })),
        method: PaymentGateway.COD,
        currency: `${currency.code}`
      }
      const result = await createOrder(orderData).unwrap();

      if (result) {
        resetCart()
      }

      toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
    } catch (error) {
      // Gérer l'erreur (par exemple, afficher un message d'erreur)
      toast.error(<Text as="b">{t("pos.order.message.error")}</Text>);
      console.error('Erreur lors de la création de la commande:', error);
    }
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3 px-5 py-3 lg:px-7">
        <Title as="h5" className="font-semibold">
          {t("pos.order.custom")}
        </Title>
        {orderedItems?.length > 0 && (
          <Button variant="text" onClick={resetCart} className="pe-0">
            {t("pos.order.clear")}
          </Button>
        )}
      </div>
      <div className="ps-5 lg:ps-7">
        {!!orderedItems?.length && (
          <POSOrderProductsTwo
            orderedItems={orderedItems}
            simpleBarClassName={simpleBarClassName}
            showControls
          />
        )}
      </div>
      {!orderedItems?.length && (
        <div className="flex h-full flex-col justify-center">
          <span />
          <div>
            <EmptyProductBoxIcon className="mx-auto h-auto w-52 text-gray-400" />
            <Title as="h5" className="mt-6 text-center">
              {t("pos.order.emptry")}
            </Title>
            <Text className="mt-1 text-center">{t("pos.order.start")}</Text>
          </div>
        </div>
      )}
      {!!orderedItems?.length && (
        <div className="border-t border-gray-300 p-5 pb-0 lg:p-7">
          <PriceCalculation />
          <div className="flex gap-4">
            <Button
              className="h-11 w-1/2"
              isLoading={isLoading}
              hidden={isLoading}
              onClick={handleOrder}
              color={"secondary"}
            >
              {t("pos.order.btn_memo")}
            </Button>
            <Button
              hidden={isLoading}
              className="h-11 w-1/2"
              onClick={() => openModal({
                view: <OrderModalView
                  total={total}
                  items={items}
                  resetCart={resetCart}
                  closeMobileSidebar={closeModal}
                />,
                customSize: '700px'
              }
              )}
            >
              {t("pos.order.btn_buy")}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

export default PostSidebar;
