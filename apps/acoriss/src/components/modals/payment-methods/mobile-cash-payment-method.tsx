"use client"

import {useCreateOrderMutation} from "@/services/orderQuery"
import {AppDispatch, RootState} from "@/store"
import {select} from "@/store/invoices"
import {CartTotal, Currency} from "@/utils/types"
import {extractIds} from "@/utils/functions"
import {mobileCashFormSchema, MobileCashFormSchema} from "@/validators/mobile-cash.schema"
import {useMemo, useState} from "react"
import {SubmitHandler} from "react-hook-form"
import toast from "react-hot-toast"
import {useDispatch, useSelector} from "react-redux"
import {Button, Input, Select, Text, Title} from "rizzui"
import {mobileCashOperators} from "@/utils/data"
import {PaymentGateway} from "@/utils/enums"
import {Form} from "@core/ui/form.tsx";

const initialState: MobileCashFormSchema = {
    operator: mobileCashOperators[0].id.toString(),
    currency: '',
}

export default function MobileCashPaymentMethod(
    {
        resetCart,
        closeModal,
        groupedItems
    }: {
        resetCart: () => void
        closeModal: () => void
        groupedItems: CartTotal
    }) {
    const {currencies}: { currencies: Currency[] } = useSelector((state: RootState) => state.currencies)
    const [selectedOperator, setSelectedOperator] = useState<unknown>()
    const cartState = useSelector((state: RootState) => state.cartReducer.cart);
    const [createOrder, {isLoading}] = useCreateOrderMutation();
    const [currency, setCurrency] = useState<Currency>()
    const dispatch: AppDispatch = useDispatch()

    const isDisabled = useMemo(() => {
        return isLoading || !currency || !selectedOperator
    }, [isLoading, currency, selectedOperator])

    const onSubmit: SubmitHandler<MobileCashFormSchema> = async (data) => {
        const body = {
            method: PaymentGateway.COM,
            currency: data.currency,
            mobileOperator: data.operator,
            mobileRef: data.reference,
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

            toast.success(<Text as="b">Commande enregistrée avec succès</Text>);
        } catch {
            toast.error(<Text as="b">Erreur lors de l&apos;enregistrement de la commande</Text>);
        }
    };

    return (
        <div className="w-full flex flex-col gap-3 mt-5">
            <Title as="h3" className="text-sm">
                Veillez entrer la référence de la transaction
            </Title>
            <Form<MobileCashFormSchema>
                validationSchema={mobileCashFormSchema}
                resetValues={null}
                onSubmit={onSubmit}
                useFormProps={{
                    mode: "onChange",
                    defaultValues: initialState,
                }}
                className="w-full"
            >
                {({register, formState: {errors}, setValue}) => (
                    <div className="space-y-5 w-full">
                        <div className="w-full grid grid-cols-2 gap-2">
                            <Select
                                size="lg"
                                className={'w-full'}
                                placement="bottom-end"
                                options={[...mobileCashOperators].map(o => ({value: o.id, label: o.name}))}
                                value={selectedOperator}
                                onChange={(o) => {
                                    setSelectedOperator(o)
                                    setValue('operator', (o as any).value)
                                }}
                                placeholder="Sélectionner"
                                label="Opérateur"
                            />
                            <Select
                                size="lg"
                                className={'w-full'}
                                placement="bottom-end"
                                options={[...currencies].map(o => ({value: o.min, label: o.name ?? ''}))}
                                value={currency}
                                onChange={(o) => {
                                    setCurrency(o as any)
                                    setValue('currency', (o as any).value)
                                }}
                                placeholder="Sélectionner"
                                label="Dévise"
                            />
                        </div>
                        <Input
                            type="text"
                            size="lg"
                            label="Référence"
                            placeholder="Entrer la référence de la transaction"
                            className="[&>label>span]:font-medium w-full"
                            inputClassName="text-sm"
                            {...register("reference")}
                            error={errors.reference?.message}
                        />
                        <Button
                            className="w-full"
                            disabled={isDisabled}
                            isLoading={isLoading}
                            type="submit"
                        >
                            Confirmer le paiement
                        </Button>
                    </div>
                )}
            </Form>
        </div>
    )
}
