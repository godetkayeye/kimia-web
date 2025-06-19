import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Input, Select } from 'rizzui';
import { useTranslations } from 'next-intl';
import { ShippingZoneTypeEnum, ZoneTypeEnum } from '@core/types/zone';
import FormGroup from '@shared/form-group';

export default function DeliverySettings({ className }: { className?: string }) {
  const t = useTranslations();
  
  const {
    register,
    control,
    watch,
    formState: { errors }
  } = useFormContext();

  const zoneType = watch('type');
  const hasDeliveryType = [ZoneTypeEnum.DELIVERY].includes(zoneType);

  // Options pour les types de zones de livraison
  const deliveryZoneTypeOptions = Object.values(ShippingZoneTypeEnum).map(type => ({
    value: type,
    label: t(`zone.deliveryTypes.${type}`)
  }));

  if (!hasDeliveryType) {
    return (
      <FormGroup
        title={t('zone.sections.deliverySettings')}
        description={t('zone.sections.deliverySettingsDesc')}
        className={className}
      >
        <div className="col-span-full text-center py-4">
          <p className="text-gray-500">{t('zone.messages.deliverySettingsNotApplicable')}</p>
        </div>
      </FormGroup>
    );
  }

  return (
    <FormGroup
      title={t('zone.sections.deliverySettings')}
      description={t('zone.sections.deliverySettingsDesc')}
      className={className}
    >
      <Controller
        name="deliveryZoneType"
        control={control}
        render={({ field: { value, onChange } }) => (
          <Select
            label={t('zone.fields.deliveryZoneType')}
            placeholder={t('zone.placeholders.deliveryZoneType')}
            options={deliveryZoneTypeOptions}
            value={deliveryZoneTypeOptions.find(option => option.value === value) || null}
            onChange={(selectedOption) => onChange(selectedOption?.value)}
            error={errors.deliveryZoneType?.message as string}
            helperText={t('zone.helpers.deliveryZoneType')}
          />
        )}
      />

      <Input
        type="number"
        label={t('zone.fields.deliveryFeeMultiplier')}
        placeholder={t('zone.placeholders.deliveryFeeMultiplier')}
        {...register('deliveryFeeMultiplier', { valueAsNumber: true })}
        error={errors.deliveryFeeMultiplier?.message as string}
        helperText={t('zone.helpers.deliveryFeeMultiplier')}
      />
    </FormGroup>
  );
}