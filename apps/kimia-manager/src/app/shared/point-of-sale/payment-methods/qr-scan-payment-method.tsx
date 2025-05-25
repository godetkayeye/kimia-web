"use client";

import QrCodeScanner from "@core/components/scanner/qr-code-scanner";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Button, Checkbox, Text } from "rizzui";
import { exportCardToken } from "@core/utils/card-utils";
import invalidPaymentImage from "@public/img/invalid-card.png";
import Image from "next/image";
import { useSelector } from "react-redux";
import { useCreateOrderMutation } from "@core/services/orderQuery";
import { useGetCardQuery } from "@core/services/cardQuery";
import { PaymentGateway } from "@core/config/enums";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { generateReference } from "@core/utils/generate-unique-string";
import { skipToken } from "@reduxjs/toolkit/query";
import useOrganization from "@/hooks/use-organization";
import {CreateOrderDto, OrderStatusEnum} from "@core/types/order";
import {current} from "@reduxjs/toolkit";
import { useCurrency } from "@core/hooks/use-currency";
import {ArticleDepartment} from "@core/types/article-department";
import {RootState} from "@/store";
import {LoadingSpinner} from "@/layouts/loading-spinner";
import { useModal } from "@/app/shared/modal-views/use-modal";
import {useCart} from "@/hooks/use-cart";
import PhysicalCard from "@/components/cards/physical-card";

interface QrScanPaymentMethodProps {
  total: number;
}

export default function QrScanPaymentMethod({ total }: QrScanPaymentMethodProps) {
  // States
  const [showScanner, setShowScanner] = useState(true);
  const [token, setToken] = useState<string | undefined>();
  const [showSolde, setShowSolde] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 3;
  const { organization } = useOrganization();
  const { currentCurrency } = useCurrency();
  const { resetCart } = useCart();
  const { closeModal } = useModal();

  // Hooks
  const cartState = useSelector((state: RootState) => state.cartReducer.cart);
  const [createOrder, { isLoading: isCreatingOrder }] = useCreateOrderMutation();
  const processedToken = token ? exportCardToken(token) : undefined;
  const { 
    data: cardInfos, 
    isLoading: isLoadingCard,
    error: cardError,
    refetch: refetchCard
  } = useGetCardQuery(processedToken ?? skipToken);
  const t = useTranslations();

  // Memoized values
  const wallet = useMemo(() => {
    if (!currentCurrency?.code || !cardInfos?.wallets) return undefined;
    return cardInfos.wallets.find(
      (w: any) => w.currency.toLowerCase() === currentCurrency.code
    );
  }, [currentCurrency, cardInfos]);

  const cardErrorMessage = useMemo(() => {
    if (!cardInfos) return null;
    if (!cardInfos.isActive || !wallet?.isActive) 
      return t("payment.card.inactive");
    if (new Date(cardInfos.expiryAt).getTime() < Date.now()) 
      return t("payment.card.expired");
    if ((wallet?.balance ?? 0) < total) 
      return t("payment.card.insufficient_balance");
    return null;
  }, [wallet, total, cardInfos, t]);

  const isDisabled = useMemo(
    () => isLoadingCard || !cardInfos || isCreatingOrder || cardErrorMessage != null,
    [isLoadingCard, cardInfos, isCreatingOrder, cardErrorMessage]
  );

  // Handlers
  const handleScannerReset = useCallback(() => {
    setToken(undefined);
    setShowScanner(true);
    setRetryCount(0);
  }, []);

  const saveOrder = useCallback(async () => {
    if (!processedToken || isDisabled) return;

    const orderDto: CreateOrderDto = {
      items: cartState.items.map((article: ArticleDepartment) => ({
        article: article.id.toString(),
        quantity: article.quantity ?? 1,
        amount: article.price ?? 0
      })),
      combinations: [],
      name: "", 
      phone: "",
      method: PaymentGateway.SCAN_QR,
      currency: currentCurrency?.code,
      sourceAccount: processedToken,
      department: cartState?.table,
      reference: generateReference('QR'),
      isDeliverable: false,
      status: OrderStatusEnum.WAITING
    };

    try {
      const result = await createOrder(orderDto).unwrap();
      if (result) {
        resetCart();
        closeModal();
        toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
      }
    } catch (error) {
      toast.error(<Text as="b">{t("pos.order.message.error")}</Text>);
      console.error('Order creation failed:', error);
    }
  }, [processedToken, isDisabled, cartState, current, createOrder, resetCart, closeModal, t]);

  // Effect for auto-retry on error
  useEffect(() => {
    if (cardError && retryCount < MAX_RETRIES) {
      const timer = setTimeout(() => {
        setRetryCount(prev => prev + 1);
        refetchCard();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cardError, retryCount, refetchCard]);

  // Effect for auto-save when not checking balance
  useEffect(() => {
    if (cardInfos && !showSolde && !cardErrorMessage) {
      saveOrder();
    }
  }, [cardInfos, showSolde, cardErrorMessage, saveOrder]);

  const renderContent = useCallback(() => {
    if (isLoadingCard) {
      return (
        <LoadingSpinner />
      );
    }

    if (cardError || (!isLoadingCard && !cardInfos)) {
      return (
        <div className="w-full flex flex-col gap-2 items-center">
          <Image
            unoptimized
            src={invalidPaymentImage}
            alt={t("payment.card.invalid")}
            width={80}
            height={80}
            className="mx-auto"
          />
          <Alert color="danger">
            {t("payment.card.invalid_message")}
          </Alert>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-5 mx-auto">
        <PhysicalCard
          card={cardInfos}
          wallet={wallet}
          hideSolde={!showSolde}
        />
        {cardErrorMessage && (
          <Alert color="danger">
            {cardErrorMessage}
          </Alert>
        )}
      </div>
    );
  }, [isLoadingCard, cardError, cardInfos, wallet, showSolde, cardErrorMessage, t]);

  return (
    <div className="w-full min-h-[210px] flex flex-col gap-5 p-3 mt-5 items-center">
      {showScanner && (
        <div className="w-fit flex flex-col gap-5">
          <div className="w-full flex items-center gap-2">
            <Checkbox
              name="showSolde"
              id="showSolde"
              checked={showSolde}
              onChange={(e) => setShowSolde(e.target.checked)}
              size="sm"
            />
            <label className="cursor-pointer text-sm" htmlFor="showSolde">
              {t("payment.check_balance")}
            </label>
          </div>
          <QrCodeScanner
            onClose={() => setShowScanner(false)}
            onScanSuccess={setToken}
            closeAfterScan
          />
        </div>
      )}
      {token && (
        <div className="w-full gap-5 min-h-[210px] flex flex-col items-center justify-between h-full">
          {renderContent()}
          <div className="w-full flex items-center justify-end gap-5">
            <Button 
              variant="outline" 
              onClick={handleScannerReset}
              disabled={isCreatingOrder}
            >
              {t("payment.scan_again")}
            </Button>
            <Button 
              variant="solid" 
              disabled={isDisabled} 
              isLoading={isCreatingOrder} 
              onClick={saveOrder}
            >
              {t("payment.confirm")}
            </Button>
          </div>
        </div>
      )}
      {!token && !showScanner && (
        <p>
          {t("payment.scan_instruction", { organization: organization?.name ?? "" })}
        </p>
      )}
    </div>
  );
}