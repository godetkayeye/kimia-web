'use client';

import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input, Button, Title, Text } from 'rizzui';
import cn from '@core/utils/class-names';
import { useTranslations } from 'next-intl';
import { PiPlusBold, PiTrashBold } from 'react-icons/pi';
import FormGroup from '@shared/form-group'

interface CardIdentifiersProps {
  className?: string;
}

export default function CardIdentifiers({ className }: CardIdentifiersProps) {
  const t = useTranslations('card');
  const { register, control, formState: { errors } } = useFormContext();
  
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'customFields',
  });

  return (
    <div className={cn('grid gap-7 md:grid-cols-2 lg:gap-10', className)}>
      <div className="space-y-6">
        <Title as="h4" className="mb-3 font-medium">
          {t('identifiers.title')}
        </Title>
        <Text className="mb-6 text-sm leading-[1.8] text-gray-500">
          {t('identifiers.description')}
        </Text>
        
        <FormGroup
          title={t('identifiers.uid')}
          className="pt-3"
        >
          <Input
            placeholder={t('identifiers.uidPlaceholder')}
            {...register('uid')}
            error={errors.uid?.message as string}
          />
        </FormGroup>

        <FormGroup
          title={t('identifiers.nfcId')}
          className="pt-3"
        >
          <Input
            placeholder={t('identifiers.nfcIdPlaceholder')}
            {...register('nfcId')}
            error={errors.nfcId?.message as string}
          />
        </FormGroup>

        <FormGroup
          title={t('identifiers.barcode')}
          className="pt-3"
        >
          <Input
            placeholder={t('identifiers.barcodePlaceholder')}
            {...register('barcode')}
            error={errors.barcode?.message as string}
          />
        </FormGroup>

        <FormGroup
          title={t('identifiers.qrCode')}
          className="pt-3"
        >
          <Input
            placeholder={t('identifiers.qrCodePlaceholder')}
            {...register('qrCode')}
            error={errors.qrCode?.message as string}
          />
        </FormGroup>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Title as="h4" className="font-medium">
            {t('identifiers.customFields')}
          </Title>
          <Button
            type="button"
            variant="outline"
            className="mt-1"
            onClick={() => append({ key: '', value: '' })}
          >
            <PiPlusBold className="me-1.5 h-4 w-4" />
            {t('identifiers.addField')}
          </Button>
        </div>
        
        <Text className="mb-6 text-sm leading-[1.8] text-gray-500">
          {t('identifiers.customFieldsDescription')}
        </Text>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-3">
              <Input
                placeholder={t('identifiers.keyPlaceholder')}
                className="flex-1"
                {...register(`customFields.${index}.key`)}
                error={errors.customFields?.[index]?.key?.message as string}
              />
              <Input
                placeholder={t('identifiers.valuePlaceholder')}
                className="flex-1"
                {...register(`customFields.${index}.value`)}
                error={errors.customFields?.[index]?.value?.message as string}
              />
              <Button
                type="button"
                variant="text"
                color="danger"
                onClick={() => remove(index)}
                className="mt-1"
              >
                <PiTrashBold className="h-5 w-5" />
              </Button>
            </div>
          ))}

          {fields.length === 0 && (
            <Text className="text-sm text-gray-500 italic">
              {t('identifiers.noCustomFields')}
            </Text>
          )}
        </div>
      </div>
    </div>
  );
}