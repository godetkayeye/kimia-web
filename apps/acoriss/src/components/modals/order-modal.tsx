import React, {useMemo, useState} from "react";
import {
    PiCaretLeftBold,
    PiCaretRightBold, PiCashRegister
} from "react-icons/pi";
import {
    Title,
    Button,
} from "rizzui";
import type {Category, Currency} from "@/utils/types";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import {useScrollableSlider} from "@core/hooks/use-scrollable-slider";
import cn from "@/utils/class-names";
import {IoCashOutline} from "react-icons/io5";
import {LuSmartphoneNfc} from "react-icons/lu";
import {RiQrScan2Line} from "react-icons/ri";
import {calculateCartDetailsWithMultiCategory} from "@/utils/functions";
import OrderMethod, {MethodType} from "../atoms/order-method";
import CashInPaymentMethod from "./payment-methods/cashin-method";
import QrScanPaymentMethod from "./payment-methods/qr-scan-payment-method";
import NfcPaymentMethod from "./payment-methods/nfc-payment-method";
import MobileCashPaymentMethod from "./payment-methods/mobile-cash-payment-method";
import {useAmountResolver} from "@core/hooks/use-amount-resolver.ts";
import {useModal} from "@shared//modal-views/use-modal.ts";

const METHOD_CASH = 'cash';
const METHOD_NFC = 'card-nfc';
const METHOD_QR_CODE = 'scan-qr-code';
const METHOD_MOBILE_CASH = 'mobile-cash';

const payMethods: MethodType[] = [
    {
        key: METHOD_CASH,
        name: 'Cash IN',
        icon: IoCashOutline,
        iconWrapperFill: '#d28463',
    },
    {
        key: METHOD_QR_CODE,
        name: 'Scan Qr',
        icon: RiQrScan2Line,
        iconWrapperFill: '#d263b8',
    },
    {
        key: METHOD_NFC,
        name: 'Scanner Carte',
        icon: LuSmartphoneNfc,
        iconWrapperFill: '#63d2be',
    },
    {
        key: METHOD_MOBILE_CASH,
        name: 'Mobile Cash',
        icon: PiCashRegister,
        iconWrapperFill: '#63abd2',
    },
];

export default function OrderModalView(
    {
        items,
        resetCart,
        closeMobileSidebar,
        categories
    }: {
        total: any,
        items: any,
        resetCart: () => any,
        closeMobileSidebar?: () => void
        categories: Category[]
    }) {
    const {closeModal: closeOrderModal} = useModal();
    const {convertAmountCurrency, convertAmount} = useAmountResolver();
    const currency: Currency = useSelector((state: RootState) => state.currencies.current);
    const {
        sliderEl,
        sliderPrevBtn,
        sliderNextBtn,
        scrollToTheRight,
        scrollToTheLeft,
    } = useScrollableSlider();
    const [method, setMethod] = useState(payMethods[0])

    const closeModal = () => {
        closeOrderModal()
        closeMobileSidebar?.()
    }

    const cartTotal = useMemo(() => {
        return calculateCartDetailsWithMultiCategory(items.map((p: any) => ({
            ...p,
            amount: convertAmount(p.amount, p.currency.min)
        })), categories ?? [], convertAmountCurrency, convertAmount, currency.min)
    }, [categories, convertAmount, convertAmountCurrency, currency, items])

    return (
        <div className="m-auto p-6">
            <div className="flex justify-between">
                <Title
                    as="h3"
                    className="text-lg"
                >
                    Payer la commande
                </Title>
                <Title
                    as="h3"
                    className="text-sm"
                >
                    Total NET : <span
                    className="text-2xl text-red">{convertAmountCurrency(cartTotal.cartTotal, currency.min)}</span>
                </Title>
            </div>
            <div
                className={cn(
                    'relative flex w-auto items-center overflow-hidden mt-3',
                )}
            >
                <Button
                    title="Prev"
                    variant="text"
                    ref={sliderPrevBtn}
                    onClick={() => scrollToTheLeft()}
                    className={cn("!absolute -left-1 top-0 z-10 !h-full w-20 !justify-start rounded-none bg-gradient-to-r",
                        "from-gray-0 via-gray-0/70 to-transparent px-0 ps-1 text-gray-500 hover:text-gray-900 dark:from-gray-50",
                        "dark:via-gray-50/70 3xl:hidden")}
                >
                    <PiCaretLeftBold className="h-5 w-5"/>
                </Button>
                <div className="w-full overflow-hidden">
                    <div
                        ref={sliderEl}
                        className="custom-scrollbar-x grid grid-flow-col gap-4 overflow-x-auto scroll-smooth 2xl:gap-6 3xl:gap-8 [&::-webkit-scrollbar]:h-0"
                    >
                        {payMethods.map(
                            (m, i) => <OrderMethod
                                key={i.valueOf()} method={m} setMethod={setMethod} selected={m.key == method.key}
                                className={m.key === method.key ? `border-2 cursor-pointer border-gray-900` : "border-2 border-gray-200 cursor-pointer"}
                            />
                        )}
                    </div>
                </div>
                <Button
                    title="Next"
                    variant="text"
                    ref={sliderNextBtn}
                    onClick={() => scrollToTheRight()}
                    className="dark: !absolute -right-2 top-0 z-10 !h-full w-20 !justify-end rounded-none bg-gradient-to-l from-gray-0 via-gray-0/70 to-transparent px-0 pe-2 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden"
                >
                    <PiCaretRightBold className="h-5 w-5"/>
                </Button>
            </div>
            {method.key == METHOD_CASH && (
                <CashInPaymentMethod
                    closeModal={closeModal}
                    total={cartTotal.cartTotal}
                    resetCart={resetCart}
                    groupedItems={cartTotal}
                />
            )}
            {
                method.key == METHOD_QR_CODE && (
                    <QrScanPaymentMethod
                        resetCart={resetCart}
                        closeModal={closeModal}
                        total={cartTotal.cartTotal}
                        groupedItems={cartTotal}
                    />
                )
            }
            {
                method.key == METHOD_NFC && (
                    <NfcPaymentMethod
                        resetCart={resetCart}
                        closeModal={closeModal}
                        total={cartTotal.cartTotal}
                        groupedItems={cartTotal}
                    />
                )
            }
            {
                method.key == METHOD_MOBILE_CASH && (
                    <MobileCashPaymentMethod
                        resetCart={resetCart}
                        closeModal={closeModal}
                        groupedItems={cartTotal}
                    />
                )
            }
        </div>
    );
}

