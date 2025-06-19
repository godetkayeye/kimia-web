import React, { useEffect, useState } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Input, Select, Checkbox, Button, MultiSelect, Switch } from 'rizzui'
import { useTranslations } from 'next-intl'
import FormGroup from '@shared/form-group'
import { PiPlusBold, PiTrashBold } from 'react-icons/pi'
import { useGetDeliveryZonesQuery } from '@core/services/zoneQuery'
import { ShippingFeeMethodEnum } from '@core/types/department'

export default function DeliverySettings() {
    const t = useTranslations()
    const { control, watch, register, formState: { errors } } = useFormContext()
    const isBookable = watch('isBookable')
    const deliveryFeeMethod = watch('deliveryFeeMethod')
    const hasCustomDeliveryFees = watch('hasCustomDeliveryFees')
    
    const { data: deliveryZones, isLoading: isLoadingZones } = useGetDeliveryZonesQuery({})
    const [zoneOptions, setZoneOptions] = useState([])
    
    const { fields: zoneFields, append: appendZone, remove: removeZone } = useFieldArray({
        control,
        name: 'deliveryConfig.zones'
    })

    useEffect(() => {
        if (deliveryZones && !isLoadingZones) {
            setZoneOptions(
                deliveryZones.map((zone: any) => ({
                    value: zone.id,
                    label: zone.name
                }))
            )
        }
    }, [deliveryZones, isLoadingZones])

    // Options pour le select de méthode de frais de livraison
    const deliveryFeeMethodOptions = [
        { value: ShippingFeeMethodEnum.FREE, label: t('department.deliveryMethods.free') },
        { value: ShippingFeeMethodEnum.TIME_BASED, label: t('department.deliveryMethods.timeBased') },
        { value: ShippingFeeMethodEnum.FLAT_RATE, label: t('department.deliveryMethods.flatRate') },
        { value: ShippingFeeMethodEnum.WEIGHT_BASED, label: t('department.deliveryMethods.weightBased') },
        { value: ShippingFeeMethodEnum.DISTANCE_BASED, label: t('department.deliveryMethods.distanceBased') }
    ]

    // Si le département n'est pas réservable, ne pas afficher les paramètres de livraison
    if (!isBookable) {
        return (
            <FormGroup
                title={t('department.sections.deliverySettings')}
                description={t('department.sections.deliverySettingsDesc')}
            >
                <div className="col-span-full text-gray-500 italic">
                    {t('department.deliverySettings.notBookable')}
                </div>
            </FormGroup>
        )
    }

    return (
        <FormGroup
            title={t('department.sections.deliverySettings')}
            description={t('department.sections.deliverySettingsDesc')}
        >
            <Controller
                name="hasCustomDeliveryFees"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Switch
                        label={t('department.fields.hasCustomDeliveryFees')}
                        checked={value}
                        onChange={onChange}
                        helperText={t('department.helpers.hasCustomDeliveryFees')}
                        className="col-span-full"
                    />
                )}
            />

            {hasCustomDeliveryFees && (
                <>
                    <Controller
                        name="deliveryFeeMethod"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                            <Select
                                label={t('department.fields.deliveryFeeMethod')}
                                placeholder={t('department.placeholders.deliveryFeeMethod')}
                                options={deliveryFeeMethodOptions}
                                value={deliveryFeeMethodOptions.find(option => option.value === value) || null}
                                onChange={(selectedOption) => onChange(selectedOption?.value)}
                                className="col-span-full md:col-span-2"
                                error={errors.deliveryFeeMethod?.message as string}
                            />
                        )}
                    />

                    {deliveryFeeMethod === ShippingFeeMethodEnum.FLAT_RATE && (
                        <Input
                            type="number"
                            label={t('department.fields.flatRate')}
                            placeholder={t('department.placeholders.flatRate')}
                            {...register('deliveryConfig.flatRate', { valueAsNumber: true })}
                            error={errors.deliveryConfig?.flatRate?.message as string}
                            className="col-span-full md:col-span-2"
                        />
                    )}

                    {deliveryFeeMethod === ShippingFeeMethodEnum.WEIGHT_BASED && (
                        <>
                            <Input
                                type="number"
                                label={t('department.fields.baseRate')}
                                placeholder={t('department.placeholders.baseRate')}
                                {...register('deliveryConfig.baseRate', { valueAsNumber: true })}
                                error={errors.deliveryConfig?.baseRate?.message as string}
                                className="col-span-full md:col-span-2"
                            />
                            <Input
                                type="number"
                                label={t('department.fields.ratePerKg')}
                                placeholder={t('department.placeholders.ratePerKg')}
                                {...register('deliveryConfig.ratePerKg', { valueAsNumber: true })}
                                error={errors.deliveryConfig?.ratePerKg?.message as string}
                                className="col-span-full md:col-span-2"
                            />
                            <Input
                                type="number"
                                label={t('department.fields.freeDeliveryThreshold')}
                                placeholder={t('department.placeholders.freeDeliveryThreshold')}
                                {...register('deliveryConfig.freeDeliveryThreshold', { valueAsNumber: true })}
                                error={errors.deliveryConfig?.freeDeliveryThreshold?.message as string}
                                className="col-span-full md:col-span-2"
                            />
                        </>
                    )}

                    {deliveryFeeMethod === ShippingFeeMethodEnum.DISTANCE_BASED && (
                        <>
                            <Input
                                type="number"
                                label={t('department.fields.baseRate')}
                                placeholder={t('department.placeholders.baseRate')}
                                {...register('deliveryConfig.baseRate', { valueAsNumber: true })}
                                error={errors.deliveryConfig?.baseRate?.message as string}
                                className="col-span-full md:col-span-2"
                            />
                            <Input
                                type="number"
                                label={t('department.fields.ratePerKm')}
                                placeholder={t('department.placeholders.ratePerKm')}
                                {...register('deliveryConfig.ratePerKm', { valueAsNumber: true })}
                                error={errors.deliveryConfig?.ratePerKm?.message as string}
                                className="col-span-full md:col-span-2"
                            />
                        </>
                    )}

                    {deliveryFeeMethod === ShippingFeeMethodEnum.TIME_BASED && (
                        <Input
                            type="number"
                            label={t('department.fields.timeBased')}
                            placeholder={t('department.placeholders.timeBased')}
                            {...register('deliveryConfig.timeBased', { valueAsNumber: true })}
                            error={errors.deliveryConfig?.timeBased?.message as string}
                            className="col-span-full md:col-span-2"
                        />
                    )}

                    <Controller
                        name="deliveryZones"
                        control={control}
                        render={({ field }) => (
                            <MultiSelect
                                label={t('department.fields.deliveryZones')}
                                placeholder={t('department.placeholders.deliveryZones')}
                                options={zoneOptions}
                                value={field.value}
                                onChange={field.onChange}
                                error={errors.deliveryZones?.message as string}
                                className="col-span-full"
                            />
                        )}
                    />

                    <div className="col-span-full">
                        <div className="mb-4 flex items-center justify-between">
                            <h4 className="text-sm font-medium">{t('department.fields.customZones')}</h4>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => appendZone({ pattern: '', fee: 0 })}
                            >
                                <PiPlusBold className="me-1.5 h-3.5 w-3.5" />
                                {t('department.actions.addZone')}
                            </Button>
                        </div>

                        {zoneFields.map((field, index) => (
                            <div key={field.id} className="mb-4 grid grid-cols-1 gap-4 rounded-lg border p-4 md:grid-cols-2">
                                <Input
                                    label={t('department.fields.zonePattern')}
                                    placeholder={t('department.placeholders.zonePattern')}
                                    {...register(`deliveryConfig.zones.${index}.pattern`)}
                                    error={errors.deliveryConfig?.zones?.[index]?.pattern?.message as string}
                                />
                                <Input
                                    type="number"
                                    label={t('department.fields.zoneFee')}
                                    placeholder={t('department.placeholders.zoneFee')}
                                    {...register(`deliveryConfig.zones.${index}.fee`, { valueAsNumber: true })}
                                    error={errors.deliveryConfig?.zones?.[index]?.fee?.message as string}
                                />
                                <Button
                                    variant="text"
                                    color="danger"
                                    onClick={() => removeZone(index)}
                                    className="col-span-full -mx-2 -mb-1 ms-auto mt-2 h-auto px-2 py-1 font-semibold"
                                >
                                    <PiTrashBold className="me-1 h-[18px] w-[18px]" /> {t('common.remove')}
                                </Button>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {!hasCustomDeliveryFees && (
                <Input
                    type="number"
                    label={t('department.fields.baseDeliveryFee')}
                    placeholder={t('department.placeholders.baseDeliveryFee')}
                    {...register('baseDeliveryFee', { valueAsNumber: true })}
                    error={errors.baseDeliveryFee?.message as string}
                    className="col-span-full md:col-span-2"
                />
            )}
        </FormGroup>
    )
}