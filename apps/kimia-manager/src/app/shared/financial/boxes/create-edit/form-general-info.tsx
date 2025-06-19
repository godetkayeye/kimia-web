import { useFormContext, Controller } from 'react-hook-form'
import { Input, Select, Switch, MultiSelect } from 'rizzui'
import { useGetCurrenciesQuery } from '@core/services/currencyQuery'
import { useEffect, useState } from 'react'
import cn from '@core/utils/class-names'
import FormGroup from '@shared/form-group'
import { BoxType } from '@core/types/box'
import { useTranslations } from 'next-intl'
import UploadZone from '@core/ui/file-upload/upload-zone'
import dynamic from 'next/dynamic'
import { Currency } from '@core/types/currency'

const QuillEditor = dynamic(() => import('@core/ui/quill-editor'), {
  ssr: false,
})

export default function FormGeneralInfo({ className }: { className?: string }) {
    const t = useTranslations('box')
    const {
        register,
        control,
        setValue,
        getValues,
        watch,
        formState: { errors }
    } = useFormContext()

    const { data: currencies = [], isLoading: currenciesIsLoading } = useGetCurrenciesQuery()
    const [currencyOptions, setCurrencyOptions] = useState([])

    // Surveiller les devises autorisées pour mettre à jour les balances initiales
    const allowedCurrencies = watch('allowedCurrencies')

    useEffect(() => {
        if (currencies && currencies.length > 0) {
            const options = currencies.map((currency: Currency) => ({
                value: currency.id,
                label: `${currency.name} (${currency.code})`,
                currencyCode: `${currency.name} (${currency.code})`,
                symbol: currency.symbol || ''
            }))
            setCurrencyOptions(options)
        }
    }, [currencies, currenciesIsLoading])

    // Mettre à jour les balances initiales lorsque les devises autorisées changent
    useEffect(() => {
        if (allowedCurrencies && allowedCurrencies.length > 0) {
            const currentBalances = getValues('initialBalances') || []
            const newBalances = allowedCurrencies.map((currencyId: string) => {
                // Trouver la devise correspondante
                const currency = currencyOptions.find((opt: any) => opt.value === currencyId)
                // Vérifier si une balance existe déjà pour cette devise
                const existingBalance = currentBalances.find((b: any) => b.currency === currencyId)

                return {
                    currency: currencyId,
                    currencyCode: currency?.currencyCode || '',
                    symbol: currency?.symbol || '',
                    amount: existingBalance?.amount || 0
                }
            })

            setValue('initialBalances', newBalances)
        }
    }, [allowedCurrencies, currencyOptions, setValue, getValues])

    const boxTypeOptions = [
        { label: t('types.mobile'), value: BoxType.MOBILE },
        { label: t('types.bank'), value: BoxType.BANK },
        { label: t('types.cashier'), value: BoxType.CASHIER }
    ]

    return (
        <FormGroup
            title={t('sections.generalInfo')}
            description={t('sections.generalInfoDesc')}
            className={cn(className)}
        >
            <Input
                label={t('form.fields.name')}
                placeholder={t('form.placeholders.name')}
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('name')}
                error={errors.name?.message as string}
            />

            <Controller
                name="description"
                control={control}
                render={({ field: { onChange, value } }) => (
                    <QuillEditor
                        label={t('form.fields.description')}
                        placeholder={t('form.placeholders.description')}
                        value={value}
                        onChange={onChange}
                        className="col-span-full [&>.ql-container_.ql-editor]:min-h-[100px]"
                        labelClassName="font-medium text-gray-900"
                        error={errors.description?.message as string}
                    />
                )}
            />

            <Controller
                name="type"
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Select
                        label={t('form.fields.type')}
                        className="col-span-full md:col-span-6"
                        labelClassName="font-medium text-gray-900"
                        options={boxTypeOptions}
                        value={boxTypeOptions.find(option => option.value === value) || null}
                        onChange={onChange}
                        error={errors.type?.message as string}
                    />
                )}
            />

            <Controller
                name="isActive"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Switch
                        label={t('form.fields.isActive')}
                        className="col-span-full md:col-span-6"
                        labelClassName="font-medium text-gray-900"
                        description={t('form.helpers.isActive')}
                        error={errors.isActive?.message as string}
                        helperText={t('form.helpers.isActive')}
                        checked={value}
                        onChange={onChange}
                    />
                )}
            />

            <Controller
                name="allowedCurrencies"
                control={control}
                render={({ field }) => (
                    <MultiSelect
                        label={t('form.fields.allowedCurrencies')}
                        className="col-span-full"
                        labelClassName="font-medium text-gray-900"
                        options={currencyOptions}
                        value={field.value}
                        onChange={(selectedOptions) => {
                            // Si selectedOptions est un tableau d'objets, extraire les valeurs
                            if (Array.isArray(selectedOptions) && selectedOptions.length > 0 && typeof selectedOptions[0] === 'object') {
                                const selectedValues = selectedOptions.map((option: any) => option.value);
                                field.onChange(selectedValues);
                            } else {
                                // Sinon, utiliser directement la valeur
                                field.onChange(selectedOptions);
                            }
                        }}
                        error={errors.allowedCurrencies?.message as string}
                    />
                )}
            />

            <div className="col-span-full">
                <Controller
                    control={control}
                    name="logo"
                    render={({ field: { value, onChange } }) => (
                        <UploadZone
                            label={t('form.fields.logo')}
                            name="logo"
                            value={value || []} // Fournir un tableau vide si value est null
                            onChange={(files) => {
                                // S'assurer que nous passons toujours un tableau valide
                                onChange(Array.isArray(files) ? files : files ? [files] : []);
                            }}
                            error={errors.logo?.message as string}
                            getValues={getValues}
                            setValue={setValue}
                        />
                    )}
                />
            </div>
        </FormGroup>
    )
}
