'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { Input, Switch, Title, Text } from 'rizzui';
import cn from '@core/utils/class-names';
import { useTranslations } from 'next-intl';
import FormGroup from '@shared/form-group'
import { DatePicker } from '@core/ui/datepicker'

interface CardSettingsProps {
  className?: string;
}

export default function CardSettings({ className }: CardSettingsProps) {
  const t = useTranslations('card');
  const { control, register, formState: { errors } } = useFormContext();

  return (
    <div className={cn('grid gap-7 md:grid-cols-2 lg:gap-10', className)}>
      <div className="space-y-6">
        <Title as="h4" className="mb-3 font-medium">
          {t('settings.title')}
        </Title>
        <Text className="mb-6 text-sm leading-[1.8] text-gray-500">
          {t('settings.description')}
        </Text>
        
        <FormGroup
          title={t('settings.activationDate')}
          className="pt-3"
        >
          <Controller
            name="activationDate"
            control={control}
            render={({ field: { value, onChange } }) => (
              <DatePicker
                placeholder={t('settings.activationDatePlaceholder')}
                value={value}
                onChange={onChange}
                error={errors.activationDate?.message as string}
              />
            )}
          />
        </FormGroup>

        <FormGroup
          title={t('settings.expiryDate')}
          className="pt-3"
        >
          <Controller
            name="expiryDate"
            control={control}
            render={({ field: { value, onChange } }) => (
              <DatePicker
                placeholder={t('settings.expiryDatePlaceholder')}
                value={value}
                onChange={onChange}
                error={errors.expiryDate?.message as string}
              />
            )}
          />
        </FormGroup>

        <FormGroup
          title={t('settings.maxUsageCount')}
          className="pt-3"
        >
          <Input
            type="number"
            placeholder={t('settings.maxUsageCountPlaceholder')}
            {...register('maxUsageCount')}
            error={errors.maxUsageCount?.message as string}
          />
        </FormGroup>
      </div>

      <div className="space-y-6">
        <FormGroup
          title={t('settings.isBlocked')}
          className="pt-3"
        >
          <Controller
            name="isBlocked"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Switch
                label={value ? t('settings.blocked') : t('settings.notBlocked')}
                checked={value}
                onChange={onChange}
              />
            )}
          />
        </FormGroup>

        <FormGroup
          title={t('settings.isLost')}
          className="pt-3"
        >
          <Controller
            name="isLost"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Switch
                label={value ? t('settings.lost') : t('settings.notLost')}
                checked={value}
                onChange={onChange}
              />
            )}
          />
        </FormGroup>

        <FormGroup
          title={t('settings.isStolen')}
          className="pt-3"
        >
          <Controller
            name="isStolen"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Switch
                label={value ? t('settings.stolen') : t('settings.notStolen')}
                checked={value}
                onChange={onChange}
              />
            )}
          />
        </FormGroup>

        <FormGroup
          title={t('settings.isExpired')}
          className="pt-3"
        >
          <Controller
            name="isExpired"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Switch
                label={value ? t('settings.expired') : t('settings.notExpired')}
                checked={value}
                onChange={onChange}
              />
            )}
          />
        </FormGroup>
      </div>
    </div>
  );
}