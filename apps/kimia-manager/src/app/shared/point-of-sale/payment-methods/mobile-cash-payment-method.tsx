"use client"

import { PaymentGateway } from "@core/config/enums"
import { useCreateOrderMutation } from "@core/services/orderQuery"
import { Currency } from "@core/types/currency"
import { Form } from "@core/ui/form"
import { useTranslations } from "next-intl"
import { useMemo, useState } from "react"
import { SubmitHandler } from "react-hook-form"
import toast from "react-hot-toast"
import { useSelector } from "react-redux"
import { Button, Input, Select, Text, Title } from "rizzui"
import {ArticleDepartment} from "@core/types/article-department";
import {RootState} from "@/store";
import { useCart } from '@/store/quick-cart/cart.context'
import {useModal} from "@shared/modal-views/use-modal";
import {mobileCashFormSchema, MobileCashFormSchema} from "@/validators/mobile-cash-form.schema";
import useOrganization from "@/hooks/use-organization";
import {useGetCurrenciesQuery} from "@core/services/currencyQuery";

export const mobileCashOperators = [
  {
    id: 'M-pesa',
    name: "M-Pesa"
  },
  {
    id: 'Orange Money',
    name: "Orange money"
  },
  {
    id: "Airtel Money",
    name: "Airtel money"
  },
  {
    id: 'Afrimoney',
    name: "Afrimoney"
  },
]

const initialState: MobileCashFormSchema = {
  operator: mobileCashOperators[0].id.toString(),
  currency: '',
}

export default function MobileCashPaymentMethod() {
  //const {currentCurrency} = useOrganization();
  const {data: currencies = []} = useGetCurrenciesQuery();

  const [selectedOperator, setSelectedOperator] = useState<unknown>()
  const cartState = useSelector((state: RootState) => state.cart);
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [currency, setCurrency] = useState<Currency>()
  const {resetCart} = useCart()
  const { closeModal } = useModal()
  const t = useTranslations()

  const isDisabled = useMemo(() => {
    return isLoading || !currency || !selectedOperator
  }, [isLoading, currency, selectedOperator])

  const onSubmit: SubmitHandler<MobileCashFormSchema> = async (data) => {
    const items = (cartState.items as ArticleDepartment[]).map((product) => ({
      article: product.id.toString(),
      quantity: product.quantity ?? 1,
    }))
    const body = {
      items,
      method: PaymentGateway.COM,
      currency: data.currency,
      mobileOperator: data.operator,
      mobileRef: data.reference,
      department: cartState?.table
    }
    try {
      const result = await createOrder(body).unwrap();

      if (result) {
        resetCart()
        closeModal?.()
      }

      toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
    } catch (e) {
      toast.error(<Text as="b">{t("pos.order.message.error")}</Text>);
    }
  };

  return (
    <div className="w-full flex flex-col gap-3 mt-5">
      <Title as="h3" className="text-sm">
        {t("mobile-cash.description")}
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
        {({ register, formState: { errors }, setValue }) => (
          <div className="space-y-5 w-full">
            <div className="w-full grid grid-cols-2 gap-2">
              <Select
                size="lg"
                className={'w-full'}
                placement="bottom-end"
                options={[...mobileCashOperators].map(o => ({ value: o.id, label: o.name }))}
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
                options={[...currencies].map(o => ({ value: o.code, label: o.name ?? '' }))}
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
