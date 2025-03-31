'use client';

import React, { useState } from 'react';
import { TProduct as CartItem } from '@/types';
import { EmptyProductBoxIcon, Button, Title, Text } from 'rizzui';
import toast from 'react-hot-toast';
import { PriceCalculation } from '@/app/shared/point-of-sale/pos-drawer-view';
import POSOrderProductsTwo from '@/app/shared/point-of-sale/pos-order-products-two';
import { useCart } from '@/store/quick-cart/cart.context';
import { useTranslations } from "next-intl";
import { useModal } from "@shared//modal-views/use-modal.ts";
import OrderModalView from "@shared//point-of-sale/modal/order-modal.tsx";

type PosSidebarProps = {
  simpleBarClassName?: string;
  orderedItems: CartItem[];
  removeItemFromCart: (id: number) => void;
  clearItemFromCart: (id: number) => void;
};

function PostSidebar({
  simpleBarClassName,
  orderedItems,
  removeItemFromCart,
  clearItemFromCart,
}: PosSidebarProps) {
  const t = useTranslations("");
  const [loading, setLoading] = useState(false);
  const { total, items, resetCart } = useCart();
  const { openModal } = useModal();

  function handleOrder() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log('createOrder data ->', orderedItems);
      toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
    }, 600);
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
            removeItemFromCart={removeItemFromCart}
            clearItemFromCart={clearItemFromCart}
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
              className="h-11 w-1/3"
              isLoading={loading}
              onClick={handleOrder}
              color={"secondary"}
            >
              {t("pos.order.btn_memo")}
            </Button>
            <Button
              className="h-11 w-2/3"
              onClick={() => openModal({
                view: <OrderModalView total={total} items={items} />,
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
