import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input, Select, Button } from 'rizzui'
import { useTranslations } from 'next-intl'
import { AddressTypeEnum } from '@core/types/address'
import { createAddressSchema } from '@core/validators/create-address.schema'

export default function AddressForm({ 
  initialData = {}, 
  onSubmit, 
  isLoading = false,
  onCancel
}: { 
  initialData?: any, 
  onSubmit: (data: any) => void,
  isLoading?: boolean,
  onCancel?: () => void
}) {
  const t = useTranslations()
  
  const methods = useForm({
    resolver: zodResolver(createAddressSchema),
    defaultValues: {
      street: initialData?.street || '',
      city: initialData?.city || '',
      postalCode: initialData?.postalCode || '',
      country: initialData?.country || 'CD',
      district: initialData?.district || '',
      commune: initialData?.commune || '',
      contactName: initialData?.contactName || '',
      contactPhone: initialData?.contactPhone || '',
      isDefault: initialData?.isDefault || false,
      type: initialData?.type || AddressTypeEnum.OTHER,
      number: initialData?.number || '',
    }
  })
  
  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = methods
  
  const addressTypeOptions = Object.values(AddressTypeEnum).map(type => ({
    value: type,
    label: t(`address.types.${type}`)
  }))
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4">
      <Input
        label={t('address.fields.number')}
        placeholder={t('address.placeholders.number')}
        {...register('number')}
        error={errors.number?.message as string}
      />
      
      <Input
        label={t('address.fields.street')}
        placeholder={t('address.placeholders.street')}
        {...register('street')}
        error={errors.street?.message as string}
        className="col-span-2"
      />
      
      <Input
        label={t('address.fields.postalCode')}
        placeholder={t('address.placeholders.postalCode')}
        {...register('postalCode')}
        error={errors.postalCode?.message as string}
      />
      
      <Input
        label={t('address.fields.city')}
        placeholder={t('address.placeholders.city')}
        {...register('city')}
        error={errors.city?.message as string}
      />
      
      <Input
        label={t('address.fields.district')}
        placeholder={t('address.placeholders.district')}
        {...register('district')}
        error={errors.district?.message as string}
      />
      
      <Input
        label={t('address.fields.commune')}
        placeholder={t('address.placeholders.commune')}
        {...register('commune')}
        error={errors.commune?.message as string}
      />
      
      <Input
        label={t('address.fields.country')}
        placeholder={t('address.placeholders.country')}
        {...register('country')}
        error={errors.country?.message as string}
      />
      
      <Controller
        name="type"
        control={control}
        render={({ field: { value, onChange } }) => (
          <Select
            label={t('address.fields.type')}
            placeholder={t('address.placeholders.type')}
            options={addressTypeOptions}
            value={addressTypeOptions.find(option => option.value === value) || null}
            onChange={(selectedOption: any) => onChange(selectedOption?.value)}
            error={errors.type?.message as string}
          />
        )}
      />
      
      <Input
        label={t('address.fields.contactName')}
        placeholder={t('address.placeholders.contactName')}
        {...register('contactName')}
        error={errors.contactName?.message as string}
      />
      
      <Input
        label={t('address.fields.contactPhone')}
        placeholder={t('address.placeholders.contactPhone')}
        {...register('contactPhone')}
        error={errors.contactPhone?.message as string}
      />
      
      <div className="col-span-2 flex justify-end gap-4 mt-4">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            {t('common.actions.cancel')}
          </Button>
        )}
        <Button
          type="submit"
          isLoading={isLoading}
        >
          {t('common.actions.save')}
        </Button>
      </div>
    </form>
  )
}