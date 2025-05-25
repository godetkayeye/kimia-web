'use client';

import dynamic from 'next/dynamic';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { Input, Button, ActionIcon } from 'rizzui';
import cn from '@core/utils/class-names';
import FormGroup from '@shared/form-group';
import { useCallback } from 'react';
import {
  articleVariants,
} from '@shared/articles/create-edit/form-utils';
import TrashIcon from '@core/components/icons/trash';
import SelectLoader from '@core/components/loader/select-loader';
import { PiPlusBold } from 'react-icons/pi';
import { ArticleVariantEnum } from "@core/types/article";
import {useTranslations} from "next-intl";
const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => <SelectLoader />,
});

export default function ArticleVariants({ className }: { className?: string }) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();
  const t = useTranslations();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variants',
  });

  const addVariant = useCallback(() => append([...articleVariants]), [append]);

  const variantOption = Object.values(ArticleVariantEnum).map((value) => ({
    label: t(`article.variant.${value}`),
    value,
    value: value,
  }));

  return (
    <FormGroup
      title="Variant Options"
      description="Add your article variants here"
      className={cn(className)}
    >
      {fields.map((item, index) => (
        <div key={item.id} className="col-span-full flex gap-4 xl:gap-7">
          <Controller
            name={`variants.${index}.name`}
            control={control}
            render={({ field: { onChange, value } }) => (
              <Select
                options={variantOption}
                value={value}
                onChange={onChange}
                label="Variant Name"
                className="w-full @2xl:w-auto @2xl:flex-grow"
                getOptionValue={(option) => option.value}
              />
            )}
          />
          <Input
            type="number"
            label="Variant Value"
            placeholder="150.00"
            className="flex-grow"
            prefix={'$'}
            {...register(`variants.${index}.value`)}
          />
          {fields.length > 1 && (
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
        onClick={addVariant}
        variant="outline"
        className="col-span-full ml-auto w-auto"
      >
        <PiPlusBold className="me-2 h-4 w-4" /> Ajouter un variant
      </Button>
    </FormGroup>
  );
}
