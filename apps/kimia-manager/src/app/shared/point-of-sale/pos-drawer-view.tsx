'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Button, EmptyProductBoxIcon, Title, Text } from 'rizzui';
import cn from '@core/utils/class-names';
import POSOrderProducts from '@/app/shared/point-of-sale/pos-order-products';
import DrawerHeader from '@/app/shared/drawer-header';
import { useAmountResolver } from "@/hooks/use-amount-resolver";
import { useTranslations } from "next-intl";
import { useSelector } from "react-redux";
import { useCreateOrderMutation } from "@core/services/orderQuery";
import OrderModalView from "@shared/point-of-sale/modal/order-modal";
import { useModal } from "@shared/modal-views/use-modal";
import { PaymentGateway } from "@core/config/enums";
import {ArticleDepartment} from "@core/types/article-department";
import { useCart } from '@/store/quick-cart/cart.context'
import {RootState} from "@/store";
import {Currency} from "@core/types/currency";
import useOrganization from "@/hooks/use-organization";

type POSOrderTypes = {
  className?: string;
  simpleBarClassName?: string;
  orderedItems: ArticleDepartment[];
  onOrderSuccess?: () => void;
};

export default function POSDrawerView(
  {
    className,
    simpleBarClassName,
    orderedItems,
    onOrderSuccess,
  }: POSOrderTypes) {
  const t = useTranslations('');
  const {
    total, items, resetCart,
  } = useCart();
  const { openModal } = useModal();
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const currency: Currency = useSelector((state: RootState) => state.currenciesReducer.current);

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    try {
      const orderData = {
        items: items.map((item: ArticleDepartment) => ({
          article: `${item.id}`,
          quantity: item.quantity
        })),
        method: PaymentGateway.COD,
        currency: `${currency.code}`
      }
      const result = await createOrder(orderData).unwrap();

      if (result) {
        resetCart()
        onOrderSuccess?.()
      }

      toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
    } catch (error) {
      // Gérer l'erreur (par exemple, afficher un message d'erreur)
      toast.error(<Text as="b">{t("pos.order.message.error")}</Text>);
      console.error('Erreur lors de la création de la commande:', error);
    }
  }

  return (
    <div
      className={cn(
        'sticky top-3 flex h-[calc(100vh-120px)] flex-col justify-between rounded-lg border border-muted pb-7 xl:top-24',
        className ?? ""
      )}
    >
      <DrawerHeader
        heading={t("pos.order.title")}
        onClose={() => (onOrderSuccess ? onOrderSuccess() : () => null)}
      />
      <div className="px-5 pb-0 pe-3 lg:px-7 lg:pb-0">
        {!!orderedItems?.length && (
          <POSOrderProducts
            orderedItems={orderedItems}
            itemClassName="pe-4"
            simpleBarClassName={simpleBarClassName}
            showControls
          />
        )}
      </div>
      {!orderedItems?.length && (
        <div className="flex h-full flex-col justify-between">
          <span />
          <div>
            <EmptyProductBoxIcon className="mx-auto h-auto w-52 text-gray-400" />
            <Title as="h5" className="mt-6 text-center">
              {t("pos.order.empty")}
            </Title>
            <Text className="mt-1 text-center">{t("pos.order.start")}</Text>
          </div>
          <div className="px-4">
            <Button
              className="w-full"
              variant="flat"
              onClick={() => (onOrderSuccess ? onOrderSuccess() : () => null)}
            >
              {t("pos.order.back")}
            </Button>
          </div>
        </div>
      )}
      {!!orderedItems?.length && (
        <div className="border-t border-gray-300 p-5 pb-0 lg:p-7">
          <PriceCalculation />
          <div className="flex gap-2">
            <Button
              className="h-11 w-1/2"
              isLoading={isLoading}
              onClick={handleOrder}
              color={"secondary"}
            >
              {t("pos.order.btn_memo")}
            </Button>
            <Button
              disabled={isLoading}
              className="h-11 w-1/2"
              onClick={() => openModal({
                view: <OrderModalView
                  resetCart={resetCart}
                  total={total}
                  items={items}
                  closeMobileSidebar={onOrderSuccess}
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
    </div>
  );
}

export function PriceCalculation() {
  {
    const t = useTranslations("");
    const { convertAmountCurrency } = useAmountResolver();
    const {currentCurrency} = useOrganization();

    const { subTotal, total } = useCart();

    return (
      <div className="mb-7 space-y-3.5">
        <p className="flex items-center justify-between">
          <span className="text-gray-500">{t("pos.order.subtotal")}</span>
          <span className="font-medium text-gray-900">{convertAmountCurrency(subTotal, currentCurrency?.code)}</span>
        </p>
        {/*<p className="flex items-center justify-between">
        <span className="text-gray-500">{t("pos.order.tax")}</span>
        <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
      </p>*/}
        <p className="flex items-center justify-between border-t border-gray-300 pt-3.5 text-base font-semibold">
          <span className="text-gray-900">{t("pos.order.total_with_currency", { currency: 'USD' })}:</span>
          <span className="text-gray-900">{convertAmountCurrency(total, currentCurrency?.code, "USD")}</span>
        </p>
        <p className="flex items-center justify-between border-gray-300 text-base font-semibold">
          <span className="text-gray-900">{t("pos.order.total_with_currency", { currency: 'CDF' })}:</span>
          <span className="text-gray-900">{convertAmountCurrency(total, currentCurrency?.code, "CDF")}</span>
        </p>
      </div>
    );

  }
}
