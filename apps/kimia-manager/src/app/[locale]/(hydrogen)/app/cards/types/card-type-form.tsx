'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@/config/routes';
import { Button, Input, Textarea, WidgetCard, Switch } from 'rizzui';
import { useForm } from 'react-hook-form';
import { useGetCardTypeQuery, useCreateCardTypeMutation, useUpdateCardTypeMutation } from '@/services/cardTypeQuery';
import toast from 'react-hot-toast';

interface CardTypeFormProps {
  id?: string;
}

export default function CardTypeForm({ id }: CardTypeFormProps) {
  const router = useRouter();
  const isEditMode = !!id;
  
  // Queries
  const { data: cardType, isLoading: isCardTypeLoading } = useGetCardTypeQuery(id as string, { skip: !isEditMode });
  
  // Mutations
  const [createCardType, { isLoading: isCreating }] = useCreateCardTypeMutation();
  const [updateCardType, { isLoading: isUpdating }] = useUpdateCardTypeMutation();
  
  // Form
  const { 
    register, 
    handleSubmit, 
    reset, 
    setValue,
    formState: { errors } 
  } = useForm();
  
  // Initialize form with card type data when editing
  useEffect(() => {
    if (isEditMode && cardType) {
      reset({
        name: cardType.name,
        description: cardType.description,
        isDefault: cardType.isDefault || false,
        // Add other fields as needed
      });
    }
  }, [isEditMode, cardType, reset]);
  
  const onSubmit = async (data: any) => {
    try {
      if (isEditMode) {
        await updateCardType({
          id: id as string,
          ...data
        }).unwrap();
        toast.success('Type de carte mis à jour avec succès');
        router.push(routes.cards.types.root);
      } else {
        await createCardType(data).unwrap();
        toast.success('Type de carte créé avec succès');
        router.push(routes.cards.types.root);
      }
    } catch (error) {
      toast.error(isEditMode ? 'Erreur lors de la mise à jour du type de carte' : 'Erreur lors de la création du type de carte');
      console.error('Error saving card type:', error);
    }
  };
  
  const isLoading = isCardTypeLoading || isCreating || isUpdating;
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <WidgetCard
        title="Informations du type de carte"
        description="Définissez les propriétés du type de carte"
        className="mb-6"
      >
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="col-span-full">
            <Input
              label="Nom du type"
              placeholder="Entrez le nom du type de carte"
              {...register('name', { required: 'Le nom est requis' })}
              error={errors.name?.message as string}
            />
          </div>
          
          <div className="col-span-full">
            <Textarea
              label="Description"
              placeholder="Entrez une description pour ce type de carte"
              {...register('description')}
              error={errors.description?.message as string}
              rows={4}
            />
          </div>
          
          <div className="col-span-full">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium mb-1">Type par défaut</label>
                <p className="text-xs text-gray-500">Ce type sera utilisé par défaut lors de la création de nouvelles cartes</p>
              </div>
              <Switch 
                {...register('isDefault')}
                onChange={(checked) => setValue('isDefault', checked)}
              />
            </div>
          </div>
        </div>
      </WidgetCard>
      
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => router.push(routes.cards.types.root)}
        >
          Annuler
        </Button>
        <Button
          type="submit"
          variant="solid"
          disabled={isLoading}
        >
          {isLoading ? 'Chargement...' : isEditMode ? 'Mettre à jour' : 'Créer'}
        </Button>
      </div>
    </form>
  );
}