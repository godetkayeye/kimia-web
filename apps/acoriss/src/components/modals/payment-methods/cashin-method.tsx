"use client"

import {FormEvent, useMemo, useState} from "react";
import {Button, Input, Select, Text, Title, Tooltip} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import {CartTotal, Currency} from "@/types";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "@/store";
import {useAmountResolver} from "@core/hooks/use-amount-resolver";
import {useCreateOrderMutation} from "@/services/orderQuery";
import toast from "react-hot-toast";
import cn from "@/utils/class-names";
import {extractIds} from "@/utils/functions";
import {select} from "@/store/invoices";
import {PaymentGateway} from "@/utils/enums";
import TrashIcon from "@/components/atoms/trash";
import {generateUniqueString} from "@/utils/generate-unique-string.ts";

type CashBillet = {
    currency?: Currency
    amount?: number
    id: string
}

export default function CashInPaymentMethod(
    {
        closeModal,
        total,
        resetCart,
        groupedItems,
    }: {
        closeModal?: () => any
        className?: string
        setLoading?: (v: boolean) => any
        total: number
        resetCart: () => any
        groupedItems: CartTotal
    }) {
    const {currencies, current} = useSelector((state: RootState) => state.currencies)
    const [billets, setBillets] = useState<CashBillet[]>([{
        id: generateUniqueString(),
        currency: current,
        amount: Number(total.toFixed(2))
    }])
    const {convertAmount, convertAmountCurrency} = useAmountResolver()
    const cartState = useSelector((state: RootState) => state.cartReducer.cart);
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const dispatch: AppDispatch = useDispatch()

    const addBillet = (billet: { number: number; id: string }) => {
        setBillets(prev => [...prev, billet])
    }

    const removeBillet = (id: string) => {
        setBillets((prev) => prev.filter(b => b.id != id))
    }

    const updateBillet = (billet: CashBillet) => {
        setBillets(prev => prev.map((b) => {
            if (b.id != billet.id) return b
            else return {...billet}
        }))
    }

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const body = {
            method: PaymentGateway.CASH,
            currency: current?.min?.toString(),
            payouts: billets.map((billet: any) => ({
                amount: billet.amount,
                currency: billet.currency?.min,
            })),
            departmentReservation: cartState?.table,
            ...extractIds(groupedItems)
        }
        try {
            const result = await createOrder(body).unwrap();

            if (result) {
                dispatch(select(result.invoicePdf))
                resetCart()
                closeModal?.()
            }

            toast.success(<Text as="b">
                Commande enregistrée avec succès!
            </Text>);
        } catch (e) {
            console.error(e)
            toast.error(<Text as="b">
                Erreur lors de l&apos;enregistrement de la commande
            </Text>);
        }
    };

    const customerTotal = useMemo(() => {
        const total = billets.filter(b => b.amount && b.currency).reduce((acc, curr) => acc + (convertAmount(curr.amount!, curr.currency!.min)), 0)
        return total
    }, [billets, convertAmount])

    const isDisabled = useMemo(() => {
        return (customerTotal < total) || !billets.length || billets.some(b => !b.amount || !b.currency?.id) || isLoading
    }, [customerTotal, total, billets, isLoading])

    const isAddButtonDisabled = useMemo(() => {
        return customerTotal >= total || !current || isLoading
    }, [customerTotal, current, total, isLoading])

    const toReturn = useMemo(() => customerTotal > total ? customerTotal - total : undefined, [total, customerTotal])

    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-3 pt-3">
            <div className={"flex justify-between items-center"}>
                <Title as="h3" className="font-bold text-sm">
                    Entrez les billets du client
                </Title>
                <Button
                    type="button"
                    className="w-fit flex items-center gap-2 ml-auto"
                    onClick={() => addBillet({id: generateUniqueString(), number: 1})}
                    variant={'outline'}
                    disabled={isAddButtonDisabled}
                >
                    <PiPlusBold/>
                    <span>Ajouter</span>
                </Button>
            </div>
            <div className="flex flex-col gap-1">
                {
                    billets.map((billet, index) => {
                        return (
                            <div className="w-full grid grid-cols-7 gap-2" key={index.valueOf()}>
                                <Input
                                    placeholder="Billet"
                                    type="number"
                                    value={billet?.amount}
                                    onChange={(e) => updateBillet({...billet, amount: parseInt(e.target.value)})}
                                    className="col-span-4"
                                    required
                                    suffix={billet.currency?.symbol ?? billet.currency?.min ?? ""}
                                />
                                <Select
                                    placeholder="Dévise"
                                    options={(currencies ?? []).map((c: any) => ({label: c.name, value: c.id}))}
                                    onChange={(b) => {
                                        const currency = (currencies ?? []).find((c: any) => c.id == (b as any).value)
                                        updateBillet({...billet, currency})
                                    }}
                                    value={billet.currency ? {
                                        label: billet.currency.name,
                                        value: billet.currency.id
                                    } : undefined}
                                    className={cn(billets.length > 1 ? "col-span-2" : "col-span-3")}
                                />
                                {billets.length > 1 &&
                                    <Tooltip content={"Supprimer"} placement="right">
                                        <Button
                                            type="button"
                                            className="my-auto flex items-center justify-center text-sm p-2 shrink-0"
                                            onClick={() => removeBillet(billet.id)}
                                            variant="outline"
                                        >
                                            <TrashIcon className="h-4 w-4"/>
                                        </Button>
                                    </Tooltip>
                                }
                            </div>
                        )
                    })
                }
            </div>
            <div className="mb-3">
                <Title
                    as="h4"
                    className="text-sm w-fit ml-auto"
                >
                    Le client a donné : <span className="text-2xl text-green-600">
            {convertAmountCurrency(customerTotal, current?.min)}
          </span>
                </Title>
                {
                    toReturn && (
                        <Title as="h4" className="text-sm w-fit ml-auto">
                            Différence : <span className="text-2xl text-yellow-500">
                {convertAmountCurrency(toReturn, current?.min)}
              </span>
                        </Title>
                    )
                }
            </div>
            <div className="w-full flex items-center justify-end gap-3">
                <Button type="button" variant='outline' onClick={closeModal}>
                    Annuler
                </Button>
                <Button isLoading={isLoading} disabled={isDisabled} type='submit'>
                    Confirmer la commande
                </Button>
            </div>
        </form>
    )
}
