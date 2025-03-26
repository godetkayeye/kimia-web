"use client";

import {useEffect, useMemo, useState} from "react";
import {Alert, Button, Password, Select, Text} from "rizzui";
import {exportCardToken} from "@/utils/card-utils";
import Image from "next/image";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "@/store";
import {useCreateOrderMutation} from "@/services/orderQuery";
import {CartTotal, Currency, PaymentCard} from "@/utils/types";
import toast from "react-hot-toast";
import {extractIds} from "@/utils/functions";
import {select} from "@/store/invoices";
import {PaymentGateway} from "@/utils/enums";
import PhysicalCard from "@/components/atoms/physical-card";
import QrCodeScanner from "@/components/atoms/qr-code-scanner";
import invalidPaymentImage from '@public/invalid-card.png'
import loadingAnimation from '@public/animations/Loading.gif'
import {selectCurrency} from "@/store/currencies";
import {useGetCardQuery} from "@/services/cardQuery.ts";


export default function QrScanPaymentMethod(
    {
        resetCart,
        closeModal,
        total,
        groupedItems,
    }: {
        resetCart: () => void;
        closeModal: () => void;
        total: number
        groupedItems: CartTotal
    }) {
    const [showScanner, setShowScanner] = useState(true);
    const [token, setToken] = useState<string | undefined>();
    const [loadingCardInfos, setLoadingCardInfos] = useState(false);
    const [invalidCard, setInvalidCard] = useState(false);
    const [cardInfos, setCardInfos] = useState<PaymentCard>();
    const cartState = useSelector((state: RootState) => state.cartReducer.cart);
    const {current, currencies}: {
        current?: Currency,
        currencies: Currency[]
    } = useSelector((state: RootState) => state.currencies);
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const [pin, setPin] = useState<string>('')
    const dispatch: AppDispatch = useDispatch()
    const [cardToken, setCardToken] = useState<string | null>(null);
    const {data: cardData, error, isLoading: isLoadingCardToken} = useGetCardQuery(cardToken, {skip: !cardToken});

    useEffect(() => {
        if (cardData) {
            setCardInfos(cardData);
            if (!cardData.passwordRequired) {
                saveOrder();
            }
        }
    }, [cardData])

    useEffect(() => {
        if (token) {
            loadCardInfos(token);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    const saveOrder = async () => {
        if (!token) return;
        if (isDisabled) return
        if (cardInfos?.passwordRequired && !pin) return;

        const body = {
            // items,
            method: PaymentGateway.SCAN_QR,
            currency: current?.min?.toString(),
            sourceAccount: exportCardToken(token),
            departmentReservation: cartState?.table,
            ...extractIds(groupedItems),
            ...(cardInfos?.passwordRequired && pin && {password: pin})
        };

        try {
            const result = await createOrder(body).unwrap();
            if (result) {
                dispatch(select(result.invoicePdf))
                resetCart();
                closeModal();
                toast.success(<Text as="b">Commande enregistrée avec succès</Text>);
            }
        } catch {
            toast.error(<Text as="b">Erreur lors de l&apos;enregistrerment de la commande</Text>);
        }
    }

    const loadCardInfos = (token: string) => {
        const exportedToken = exportCardToken(token);
        if (!exportedToken) {
            setInvalidCard(true);
            return;
        }

        setInvalidCard(false);
        setCardToken(exportedToken);
    }

    const wallet = useMemo(() => {
        if (!current || !cardInfos) return undefined
        return cardInfos.wallets.find((w) => w.currency.toLowerCase() == current.min.toLowerCase())
    }, [current, cardInfos])

    const cardErrorMessage = useMemo(() => {
        if (!cardInfos) return null
        if (!cardInfos.isActive || !wallet?.isActive) return "La carte n'est pas active"
        const date = new Date(cardInfos.expiryAt)
        if (date.getTime() < new Date().getTime()) return "La carte a expiré"
        if ((wallet?.balance ?? 0) < total) return "Solde insuffisant"
        return null
    }, [wallet, total, cardInfos])

    const isDisabled = useMemo(
        () => loadingCardInfos || !cardInfos || isLoading || cardErrorMessage != null || (cardInfos.passwordRequired && !pin),
        [loadingCardInfos, cardInfos, isLoading, cardErrorMessage, pin]
    );

    const handleScannerReset = () => {
        setToken(undefined);
        setCardInfos(undefined)
        setInvalidCard(false)
        setShowScanner(true);
    };

    const renderContent = () => {
        if (loadingCardInfos) {
            return (
                <Image
                    unoptimized
                    src={loadingAnimation}
                    alt="Loading animation"
                    width={80}
                    height={80}
                    className="mx-auto"
                />
            );
        }

        if (invalidCard) {
            return (
                <div className="w-full flex flex-col gap-2 items-center">
                    <Image
                        unoptimized
                        src={invalidPaymentImage}
                        alt="Invalid card"
                        width={80}
                        height={80}
                        className="mx-auto"
                    />
                    <Alert color="danger">
                        La carte que vous avez scanné est invalide.
                    </Alert>
                </div>
            );
        }

        return (
            <div className="flex flex-col gap-5 mx-auto">
                <PhysicalCard
                    card={cardInfos}
                    wallet={wallet}
                    hideSolde
                />
                <div className="w-full flex flex-col gap-1">
                    <label htmlFor="currency">
                        Dévise
                    </label>
                    <Select
                        options={currencies.map((c) => ({value: c.id, label: c.name ?? ''}))}
                        value={current ? ({label: current.name, value: current.id}) : undefined}
                        onChange={(e) => {
                            const v = currencies.find(c => c.id == (e as any).value)
                            dispatch(selectCurrency(v))
                        }}
                    />
                </div>
                {
                    cardErrorMessage ? (
                        <Alert color="danger">
                            {cardErrorMessage}
                        </Alert>
                    ) : cardInfos?.passwordRequired ? (
                        <div className="w-full flex flex-col gap-2">
                            <Password
                                name="pin"
                                id="pin"
                                className="w-full focus:outline-none rounded-md border-primary outline-none"
                                placeholder="0000"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                autoFocus
                                label="Code Pin"
                            />
                        </div>
                    ) : null
                }
            </div>
        );
    };

    return (
        <div className="w-full min-h-[210px] flex flex-col gap-5 p-3 mt-5 items-center">
            {showScanner && (
                <div className="w-fit flex flex-col gap-5">
                    <QrCodeScanner
                        onClose={() => setShowScanner(false)}
                        onScanSuccess={setToken}
                        closeAfterScan
                    />
                </div>
            )}
            {token ? (
                <div className="w-full gap-5 min-h-[210px] flex flex-col items-center justify-between h-full">
                    {renderContent()}
                    <div className="w-full flex items-center justify-end gap-5">
                        <Button variant="outline" onClick={handleScannerReset}>
                            Scanner à nouveau
                        </Button>
                        <Button isLoading={isLoading} variant="solid" disabled={isDisabled} onClick={saveOrder}>
                            Confirmer le paiement
                        </Button>
                    </div>
                </div>
            ) : (
                <p>
                    Scannez le QR code de votre carte pour
                    effectuer le paiement.
                </p>
            )}
        </div>
    );
}
