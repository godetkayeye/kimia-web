import {useCreateOrderMutation} from "@/services/orderQuery";
import {AppDispatch, RootState} from "@/store";
import Image from "next/image";
import {useCallback, useEffect, useMemo, useState} from "react";
import toast from "react-hot-toast";
import {useDispatch, useSelector} from "react-redux";
import {Alert, Button, Select, Text} from "rizzui";
import {extractIds} from "@/utils/functions";
import {select} from "@/store/invoices";
import {CartTotal, Currency, PaymentCard} from "@/utils/types";
import {PaymentGateway} from "@/utils/enums";
import PhysicalCard from "@/components/atoms/physical-card";
import loadingAnimation from '@public/animations/Loading.gif'
import errorAnimation from '@public/animations/error.gif'
import nfcAnimation from '@public/animations/nfc.gif'
import invalidPaymentImage from '@public/invalid-card.png'
import dynamic from "next/dynamic";
import {selectCurrency} from "@/store/currencies";
import {useGetCardQuery} from "@/services/cardQuery.ts";

export default function NfcPaymentMethod(
    {
        resetCart,
        closeModal,
        total,
        groupedItems
    }: {
        resetCart: () => void;
        closeModal: () => void;
        total: number
        groupedItems: CartTotal
    }) {
    const [cardInfos, setCardInfos] = useState<PaymentCard>();
    const [loadingCardInfos, setLoadingCardInfos] = useState(false);
    const [token, setToken] = useState<string | undefined>();
    const [invalidCard, setInvalidCard] = useState(false);
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const {current, currencies}: {
        current: Currency,
        currencies: Currency[]
    } = useSelector((state: RootState) => state.currencies);
    const cartState = useSelector((state: RootState) => state.cartReducer.cart);
    const [availlable, setAvaillable] = useState<boolean>(true)
    const dispatch: AppDispatch = useDispatch()
    const [cardToken, setCardToken] = useState<string | null>(null);
    const {data: cardData, error, isLoading: isLoadingCardToken} = useGetCardQuery(cardToken, {skip: !cardToken});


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
        () => loadingCardInfos || !cardInfos || isLoading || cardErrorMessage != null,
        [loadingCardInfos, cardInfos, isLoading, cardErrorMessage]
    );

    const handleScannerReset = () => {
        setToken(undefined);
        setCardInfos(undefined)
        setInvalidCard(false)
    };

    const saveOrder = useCallback(async (data: PaymentCard) => {
        if (!data || cardErrorMessage || isDisabled) return;

        const body = {
            method: PaymentGateway.CARD,
            currency: current?.min?.toString(),
            sourceAccount: data.cardNumber,
            departmentReservation: cartState?.table,
            ...extractIds(groupedItems)
        };

        try {
            const result = await createOrder(body).unwrap();
            if (result) {
                dispatch(select(result.invoicePdf));
                resetCart();
                closeModal();
                toast.success(<Text as="b">Commande enregistrée avec succès</Text>);
            }
        } catch (error) {
            console.error("Erreur lors de la création de la commande :", error);
            toast.error(<Text as="b">Oups! Une erreur inconnue s&apos;est produite!</Text>);
        }
    }, [cartState, cardErrorMessage, createOrder, current, isDisabled, resetCart, closeModal, groupedItems, dispatch]);

    useEffect(() => {
        if (cardData) {
            setCardInfos(cardData);
            saveOrder(cardData);
        } else if (error) {
            console.error("Erreur lors du chargement des infos carte :", error);
            setInvalidCard(true);
        }
    }, [cardData, error, saveOrder]);

    const loadCardInfos = useCallback((token: string) => {
        const exportedToken = token; // exportCardToken(token) si nécessaire
        if (!exportedToken) {
            setInvalidCard(true);
            return;
        }

        setInvalidCard(false);
        setCardToken(exportedToken); // Déclenche la requête via useGetCardQuery
    }, []);

    const scan = useCallback(async () => {
        if ('NDEFReader' in window) {
            (window as any).flutter_inappwebview?.callHandler('nfcPermissionHandler')
                .then((response: any) => {
                    console.log(response);
                });
            try {
                const ndef = new (window.NDEFReader as any)();
                await ndef.scan();

                console.log("Scan started successfully.");
                ndef.onreadingerror = () => {
                    console.log("Cannot read data from the NFC tag. Try another one?");
                };


                ndef.onreading = (event: any) => {
                    console.log("NDEF message read.");
                    onReading(event);
                };

            } catch (error) {
                console.log(`Error! Scan failed to start: ${error}.`);
            }
            ;
        } else {
            console.log('NDEFReader feature not availlable')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const checkAvaillability = () => {
        if (!('NDEFReader' in window)) {
            setAvaillable(false)
        }
    }

    const bindNfcListner = useCallback(() => {
        (window as any).onNfcCardScanned = function (token: string) {
            console.log('NFC Card Scanned', token)
            setToken(token);
            loadCardInfos(token);
        }
    }, [loadCardInfos])

    useEffect(() => {
        checkAvaillability()
        bindNfcListner()
    }, [bindNfcListner])

    const onReading = ({message}: { message: any, serialNumber: any }) => {
        for (const record of message.records) {
            switch (record.recordType) {
                case "text":
                    const textDecoder = new TextDecoder(record.encoding);
                    const decodedToken = textDecoder.decode(record.data);
                    setToken(decodedToken);
                    loadCardInfos(decodedToken); // Call loadCardInfos with the decoded token
                    break;
                case "url":
                    break;
                default:
            }
        }
    };


    useEffect(() => {
        scan();
    }, [scan]);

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
            <div className="flex object-center obje flex-col gap-5 mx-auto">
                <PhysicalCard
                    card={cardInfos}
                    wallet={wallet}
                    hideSolde={true}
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
                    cardErrorMessage && (
                        <Alert color="danger">
                            {cardErrorMessage}
                        </Alert>
                    )
                }
            </div>
        );
    };

    if (!availlable) {
        return (
            <div className="w-full flex flex-col mt-5 items-center justify-center">
                <Image
                    src={errorAnimation}
                    alt="Error animation"
                    width={200}
                    height={200}
                />
                <p>
                    Fonctionnalité non suportée
                </p>
            </div>
        )
    }

    // if (needsPermission) {
    //   return (
    //     <div className="w-full flex flex-col mt-5 items-center justify-center">
    //       <Button onClick={scan}>
    //         Scanner
    //       </Button>
    //     </div>
    //   )
    // }

    return (
        <div className="w-full flex flex-col mt-5 items-center justify-center">
            {token ? (
                <div className="w-full gap-5 min-h-[210px] flex flex-col items-center justify-between h-full">
                    {renderContent()}
                    <div className="w-full flex items-center justify-end gap-5">
                        <Button variant="outline" onClick={handleScannerReset}>
                            Scanner à nouveau
                        </Button>
                        <Button isLoading={isLoading} variant="solid" disabled={isDisabled} onClick={() => {
                            if (cardInfos) {
                                saveOrder(cardInfos)
                            }
                        }}>
                            Confirmer le paiement
                        </Button>
                    </div>
                </div>
            ) : (
                <>
                    <Image
                        unoptimized
                        src={nfcAnimation}
                        alt="NFC animation"
                        width={250}
                        height={250}
                        className="mx-auto"
                    />
                    <p>
                        Approchez votre carte pour scanner
                    </p>
                </>
            )}
        </div>
    )
}
