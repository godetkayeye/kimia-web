import { useFormContext, Controller } from "react-hook-form";
import { Input, Select, Textarea, Switch } from "rizzui";
import FormGroup from '@shared/form-group.tsx';
import { useGetCurrenciesQuery } from "@core/services/currencyQuery.ts";
import { BoxType } from "@/config/enums";
import { useEffect, useState } from "react";
import cn from "@core/utils/class-names";


  export const boxTypeOptions = [
    { label: "Mobile Money", value: BoxType.MOBILE },
    { label: "Banque", value: BoxType.BANK },
    { label: "Caisse", value: BoxType.CASHIER },
  ];

export default function FormGeneralInfo({className}) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const { data: currencies = [], isLoading: currenciesIsLoading } = useGetCurrenciesQuery({});
  const [currencyOptions, setCurrencyOptions] = useState<any>([]);

  useEffect(() => {
    if (currencies && currencies.length > 0) {
      console.log(currencies)
      setCurrencyOptions(currencies.map((currency: any) => ({
            value: `api/currencies/${currency.id}`,
            label: currency.name,
        })));
    }
}, [currencies, currenciesIsLoading]);

  return (
    <FormGroup
      title="Informations générales"
      description="Veuillez fournir les informations générales sur la caisse."
      className={cn(className)}
    > 
      <Input
        label="Nom"
        placeholder="Nom de la caisse"
        className="col-span-full"
        labelClassName="font-medium text-gray-900"
        {...register("name")}
        error={errors.name?.message as string}
      />
      <Textarea
        label="Description"
        placeholder="Description de la caisse..."
        className="col-span-full"
        labelClassName="font-medium text-gray-900"
        {...register("description")}
        error={errors.description?.message as string}
      />
      <Controller
        name="type"
        control={control}
        render={({field: {value, onChange}}) => (
          <Select
            label="Type"
            className="col-span-full"
            labelClassName="font-medium text-gray-900"
            options={boxTypeOptions}
            value={boxTypeOptions.find(option => option.value === value) || null}
            onChange={(selectedOption) => onChange(selectedOption)}
            error={errors.type?.message as string}
            getOptionValue={(option: any) => option.value}
          />
        )}
      />
      <Controller
          control={control}
          name="currency"
          render={({field: {value, onChange}}) => (
              <Select
                  options={currencyOptions}
                  value={currencyOptions.find(option => option.value === value) || null}
                  onChange={(selectedOption) => onChange(selectedOption)}
                  label="Devise"
                  error={errors.currency?.message as string}
                  className="col-span-full"
                  getOptionValue={(option: any) => option.value}
              />
          )}
      />
      <Controller
        name="isActive"
        control={control}
        render={({ field: { value, onChange } }) => (
          <Switch
            label="État"
            className="col-span-full"
            labelClassName="font-medium text-gray-900"
            checked={value}
            onChange={onChange}
          />
        )}
      />
    </FormGroup>
  );
}
