import React, { useState } from "react";
import {
  PiBank,
  PiCaretLeftBold,
  PiCaretRightBold, PiCashRegister, PiPlusBold
} from "react-icons/pi";
import { Controller, SubmitHandler, useFieldArray, useFormContext } from "react-hook-form";
import {
  Text,
  Title,
  Input,
  Button,
  Switch,
  ActionIcon,
  Select,
} from "rizzui";
import { useModal } from "@/app/shared/modal-views/use-modal";
import { Form } from "@/ui/form";
import { useTranslations } from "next-intl";
import { useAmountResolver } from "@/hooks/use-amount-resolver";
import type { Currency } from "@/types";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useScrollableSlider } from "@/hooks/use-scrollable-slider.ts";
import cn from "@/utils/class-names.ts";
import { IoCashOutline } from "react-icons/io5";
import { LuSmartphoneNfc } from "react-icons/lu";
import TrashIcon from "../../../../../../../packages/isomorphic-core/src/components/icons/trash.tsx";
import FormGroup from "@shared//form-group.tsx";
import { RiQrScan2Line } from "react-icons/ri";
import OrderMethod, { MethodType } from "./order-method.tsx";


const METHOD_CASH = 'cash';
const METHOD_NFC = 'card-nfc';
const METHOD_QR_CODE = 'scan-qr-code';
const METHOD_MOBILE_CASH = 'mobile-cash';

const payMethods: MethodType[] = [
  {
    key: METHOD_QR_CODE,
    name: 'Scan Qr',
    icon: RiQrScan2Line,
    iconWrapperFill: '#d263b8',
  },
  {
    key: METHOD_CASH,
    name: 'Cash IN',
    icon: IoCashOutline,
    iconWrapperFill: '#d28463',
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

export default function OrderModalView({ total, items }: { total: any, items: any }) {
  const { closeModal } = useModal();
  const t = useTranslations("");
  const [isLoading, setLoading] = useState(false);
  const { convertAmountCurrency } = useAmountResolver();
  const currency: Currency = useSelector((state: RootState) => state.currenciesReducer.current);
  const {
    sliderEl,
    sliderPrevBtn,
    sliderNextBtn,
    scrollToTheRight,
    scrollToTheLeft,
  } = useScrollableSlider();
  const [method, setMethod] = useState(payMethods[0])

  return (
    <div className="m-auto p-6">
      <div className="flex justify-between">
        <Title
          as="h3"
          className="text-lg"
        >
          {t("pos.order.buy_modal.title")}
        </Title>
        <Title
          as="h3"
          className="text-2xl"
        >
          {convertAmountCurrency(total, currency.min)}
        </Title>
      </div>
      <Text
        as="span"
        className="mt-5 flex items-center gap-1 text-sm text-gray-500"
      >
        Méthode de paiement
      </Text>
      <div
        className={cn(
          'relative flex w-auto items-center overflow-hidden mt-2',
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
          <PiCaretLeftBold className="h-5 w-5" />
        </Button>
        <div className="w-full overflow-hidden">
          <div
            ref={sliderEl}
            className="custom-scrollbar-x grid grid-flow-col gap-4 overflow-x-auto scroll-smooth 2xl:gap-6 3xl:gap-8 [&::-webkit-scrollbar]:h-0"
          >
            {payMethods.map(
              (m, i) => <OrderMethod
                key={i} method={m} setMethod={setMethod} selected={m.key == method.key}
                className={m.key === method.key ? `border-2 border-gray-900` : "border-2 border-gray-200"}
              />)}
          </div>
        </div>
        <Button
          title="Next"
          variant="text"
          ref={sliderNextBtn}
          onClick={() => scrollToTheRight()}
          className="dark: !absolute -right-2 top-0 z-10 !h-full w-20 !justify-end rounded-none bg-gradient-to-l from-gray-0 via-gray-0/70 to-transparent px-0 pe-2 text-gray-500 hover:text-gray-900 dark:from-gray-50 dark:via-gray-50/70 3xl:hidden"
        >
          <PiCaretRightBold className="h-5 w-5" />
        </Button>
      </div>
      {method.key == METHOD_CASH && (
        <FormCash
          setLoading={setLoading}
          closeModal={closeModal}
        />
      )}
    </div>
  );
}

function FormCash(
  {
    className,
    setLoading,
    closeModal
  }: {
    className?: string,
    setLoading: (v: boolean) => any,
    closeModal: any
  }) {

  const t = useTranslations("");
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  const [reset, setReset] = useState({});

  // TODO: Fix this
  const payouts: any[] = []

  const { append, remove } = useFieldArray({
    control,
    name: 'payouts',
  });

  const onSubmit = (data: any) => {
    // set timeout ony required to display loading state of the create product button
    setLoading(true);
    closeModal();
    setTimeout(() => {
      setLoading(false);
      setReset({
        cardHolder: "",
      });
    }, 600);
  };

  return (
    <Form
      resetValues={reset}
      onSubmit={onSubmit}
    >

      {({ register, formState: { errors } }) => (
        <>
          <FormGroup
            title="Clientn"
            description="Ajouter le code client ici"
            className={cn(className)}
          >
            <Controller
              name="client"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Switch
                  label="Le client a un compte"
                  className="col-span-full"
                  value={value}
                  checked={value}
                  onChange={onChange}
                />
              )}
            />

            <Input
              label="Shipping Price"
              placeholder="150.00"
              {...register('clientCode')}
              error={errors.clientCode?.message as string}
              type="number"
            />
            <Controller
              name="locationBasedShipping"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Switch
                  label="Location Based Shipping"
                  className="col-span-full"
                  value={value}
                  checked={value}
                  onChange={onChange}
                />
              )}
            />

            {payouts.map((item, index) => (
              <div key={item.id} className="col-span-full flex gap-4 xl:gap-7">
                <Input
                  label="Montant"
                  placeholder="Le montant que le client paie"
                  className="flex-grow"
                  {...register(`payouts.${index}.amount`)}
                />
                <Controller
                  name={`payouts.${index}.currency`}
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Select
                      // TODO: Fix this
                      options={[]}
                      value={value}
                      onChange={onChange}
                      label="Variant Name"
                      className="w-full @2xl:w-auto @2xl:flex-grow"
                    // getOptionValue={(option) => option.value}
                    />
                  )}
                />
                {payouts.length > 1 && (
                  <ActionIcon
                    onClick={() => remove(index)}
                    variant="flat"
                    className="mt-7 shrink-0"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </ActionIcon>
                )}
              </div>
            ))}
            <Button
              // TODO: Fix this
              // onClick={addCustomField}
              variant="outline"
              className="col-span-full ml-auto w-auto"
            >
              <PiPlusBold className="me-2 h-4 w-4" strokeWidth={2} /> Add Item
            </Button>
          </FormGroup>


          <div className="mt-8 flex justify-end gap-3">
            <Button
              className="w-auto"
              variant="outline"
              onClick={() => closeModal()}
            >
              {t("form.form-cancel")}
            </Button>
            <Button
              type="submit"
              className="w-auto dark:bg-gray-100 dark:text-white"
            >
              {t("pos.order.btn_memo")}
            </Button>
          </div>
        </>
      )}
    </Form>
  )
}