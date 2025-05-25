'use client';

import { useState, useEffect } from 'react';
import { useRouter } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { routes } from '@core/config/routes';
import { 
  useCreateArticleCategoryMutation, 
  useUpdateArticleCategoryMutation,
  useGetArticleCategoryQuery
} from '@core/services/articleCategoryQuery';
import { FormProvider, useForm } from 'react-hook-form';
import { Button, Input, Switch, Textarea } from 'rizzui';
import toast from 'react-hot-toast';
import cn from '@core/utils/class-names';
import FormGroup from "@shared/form-group";
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {LoadingSpinner} from "@/layouts/loading-spinner";

const categorySchema = z.object({
  name: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional(),
  isVisible: z.boolean().default(true),
  isActive: z.boolean().default(true),
  displayOrder: z.number().default(0),
});

type CategoryInput = z.infer<typeof categorySchema>;

interface CreateEditCategoryFormProps {
  id?: string;
}

export default function CreateEditCategoryForm({ id }: CreateEditCategoryFormProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [createCategory] = useCreateArticleCategoryMutation();
  const [updateCategory] = useUpdateArticleCategoryMutation();
  const { data: category, isLoading: isLoadingCategory } = useGetArticleCategoryQuery(
    id ?? '', 
    { skip: !id }
  );
  
  const isEditing = !!id;

  const methods = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      description: '',
      isVisible: true,
      isActive: true,
      displayOrder: 0,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  // Mettre à jour le formulaire lorsque les données de la catégorie sont chargées
  useEffect(() => {
    if (isEditing && category) {
      reset({
        name: category.name,
        description: category.description || '',
        isVisible: category.isVisible,
        isActive: category.isActive,
        displayOrder: category.displayOrder || 0,
      });
    }
  }, [category, isEditing, reset]);

  async function onSubmit(data: CategoryInput) {
    setIsLoading(true);
    try {
      if (isEditing && id) {
        console.log('data', {
          ...data,
          id
        });
        await updateCategory({
          ...data,
          id
        }).unwrap();
        toast.success('Catégorie modifiée avec succès');
      } else {
        await createCategory(data).unwrap();
        toast.success('Catégorie créée avec succès');
      }
      router.push(routes.articles.categories.list);
    } catch (error) {
      console.error('Erreur lors de l\'opération:', error);
      toast.error(`Une erreur est survenue lors de la ${isEditing ? 'modification' : 'création'}`);
    } finally {
      setIsLoading(false);
    }
  }

  if (isEditing && isLoadingCategory) {
    return (
      <div className="flex h-full w-full items-center justify-center min-h-[200px]">
        <LoadingSpinner size={60} />
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={cn(
          'mx-auto flex w-full flex-grow flex-col gap-6 @container md:gap-8'
        )}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <FormGroup
            title="Informations générales"
            description="Informations de base de la catégorie"
            className="col-span-full"
          >
            <Input
              label="Nom"
              placeholder="Nom de la catégorie"
              className="col-span-full"
              labelClassName="font-medium text-gray-900"
              {...register('name')}
              error={errors.name?.message as string}
            />
            <Textarea
              label="Description"
              placeholder="Description de la catégorie"
              className="col-span-full"
              labelClassName="font-medium text-gray-900"
              {...register('description')}
              error={errors.description?.message as string}
            />
            <Input
              type="number"
              label="Ordre d'affichage"
              placeholder="0"
              className="col-span-full md:col-span-1"
              labelClassName="font-medium text-gray-900"
              {...register('displayOrder', { valueAsNumber: true })}
              error={errors.displayOrder?.message as string}
            />
          </FormGroup>

          <FormGroup
            title="Paramètres"
            description="Configuration de la catégorie"
            className="col-span-full"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Switch
                label="Visible"
                className="col-span-1"
                labelClassName="font-medium text-gray-900"
                {...register('isVisible')}
              />
              <Switch
                label="Actif"
                className="col-span-1"
                labelClassName="font-medium text-gray-900"
                {...register('isActive')}
              />
            </div>
          </FormGroup>
        </div>

        <div className="sticky bottom-0 z-40 flex items-center justify-end gap-3 border-t bg-white py-4">
          <Button
            variant="outline"
            onClick={() => router.push(routes.articles.categories.list)}
            className="w-full @xl:w-auto"
          >
            {t('button-cancel')}
          </Button>
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full @xl:w-auto"
          >
            {isEditing ? t('button-update') : t('button-save')}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}