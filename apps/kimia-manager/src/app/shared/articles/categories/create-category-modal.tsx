'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ActionIcon, Button, Input, Switch, Textarea, Title } from 'rizzui';
import { Form } from '@core/ui/form';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { useCreateArticleCategoryMutation } from '@core/services/articleCategoryQuery';
import toast from 'react-hot-toast';
import { PiXBold } from 'react-icons/pi';
import { Controller, SubmitHandler } from 'react-hook-form';
import { z } from 'zod';

const createCategorySchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional(),
  isVisible: z.boolean().default(true),
  isActive: z.boolean().default(true),
  displayOrder: z.number().default(0),
});

type CreateCategoryInput = z.infer<typeof createCategorySchema>;

export default function CreateCategoryModal({ onSuccess }: { onSuccess?: () => void }) {
  const t = useTranslations('common');
  const { closeModal } = useModal();
  const [reset, setReset] = useState({});
  const [createCategory, { isLoading }] = useCreateArticleCategoryMutation();

  const onSubmit: SubmitHandler<CreateCategoryInput> = async (data) => {
    try {
      await createCategory(data).unwrap();
      toast.success('Catégorie créée avec succès');
      setReset({
        name: '',
        description: '',
        isVisible: true,
        isActive: true,
        displayOrder: 0,
      });
      closeModal();
      onSuccess?.();
    } catch (error) {
      console.error('Erreur lors de la création:', error);
      toast.error('Une erreur est survenue lors de la création');
    }
  };

  return (
    <div className="m-auto p-4 md:p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <Title as="h3" className="text-lg font-semibold">
          Créer une catégorie d'articles
        </Title>
        <ActionIcon
          size="sm"
          variant="text"
          onClick={() => closeModal()}
          className="p-0 text-gray-500 hover:!text-gray-900"
        >
          <PiXBold className="h-[18px] w-[18px]" />
        </ActionIcon>
      </div>

      <Form<CreateCategoryInput>
        validationSchema={createCategorySchema}
        resetValues={reset}
        onSubmit={onSubmit}
        useFormProps={{
          defaultValues: {
            name: '',
            description: '',
            isVisible: true,
            isActive: true,
            displayOrder: 0,
          },
        }}
        className="grid grid-cols-1 gap-5 @container [&_label]:font-medium"
      >
        {({ register, control, formState: { errors } }) => (
          <>
            <Input
              label="Nom"
              placeholder="Nom de la catégorie"
              className="col-span-full"
              labelClassName="font-medium text-gray-900"
              {...register('name')}
              error={errors.name?.message}
            />
            
            <Textarea
              label="Description"
              placeholder="Description de la catégorie"
              className="col-span-full"
              labelClassName="font-medium text-gray-900"
              {...register('description')}
              error={errors.description?.message}
            />
            
            <Input
              type="number"
              label="Ordre d'affichage"
              placeholder="0"
              className="col-span-full"
              labelClassName="font-medium text-gray-900"
              {...register('displayOrder', { valueAsNumber: true })}
              error={errors.displayOrder?.message}
            />
            
            <div className="col-span-full grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Controller
                name="isVisible"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Switch
                    label="Visible"
                    checked={value}
                    onChange={onChange}
                    labelClassName="font-medium text-gray-900"
                  />
                )}
              />
              
              <Controller
                name="isActive"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Switch
                    label="Actif"
                    checked={value}
                    onChange={onChange}
                    labelClassName="font-medium text-gray-900"
                  />
                )}
              />
            </div>
            
            <div className="col-span-full flex items-center justify-end gap-4 pt-2">
              <Button
                variant="outline"
                onClick={() => closeModal()}
                className="w-full @xl:w-auto"
              >
                {t('button-cancel')}
              </Button>
              <Button
                type="submit"
                isLoading={isLoading}
                className="w-full @xl:w-auto"
              >
                {t('button-save')}
              </Button>
            </div>
          </>
        )}
      </Form>
    </div>
  );
}