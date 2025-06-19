'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@/config/routes';
import { 
  Button, 
  Input, 
  Select, 
  Textarea, 
  DatePicker, 
  RadioGroup, 
  Radio,
  WidgetCard
} from 'rizzui';
import { Controller, useForm } from 'react-hook-form';
import { useGetCardQuery, useCreateCardMutation, useUpdateCardMutation } from '@/services/cardQuery';
import { useGetCardTypesQuery } from '@/services/cardTypeQuery';
import { useGetCardDesignsQuery } from '@/services/cardDesignQuery';
import toast from 'react-hot-toast';

interface CardFormProps {
  id?: string;
}

export default function CardForm({ id }: CardFormProps) {
  const router = useRouter();
  const isEditMode = !!id;
  
  // Queries
  const { data: card, isLoading: isCardLoading } = useGetCardQuery(id as string, { skip: !isEditMode });
  const { data: cardTypes, isLoading: isTypesLoading } = useGetCardTypesQuery({});
  const { data: cardDesigns, isLoading: isDesignsLoading } = useGetCardDesignsQuery({});
  
  // Mutations
  const [createCard, { isLoading: isCreating }] = useCreateCardMutation();
  const [updateCard, { isLoading: isUpdating }] = useUpdateCardMutation();
  
  // Form
  const { 
    register, 
    handleSubmit, 
    control, 
    reset, 
    formState: { errors } 
  } = useForm();
  
  // Initialize form with card data when editing
  useEffect(() => {
    if (isEditMode && card) {
      reset({
        name: card.name,
        number: card.number,
        description: card.description,
        type: card.type?.['@id'] || '',
        design: card.design?.['@id'] || '',
        status: card.status || 'ACTIVE',
        expiryDate: card.expiryDate ? new Date(card.expiryDate) : null,
        // Add other fields as needed
      });
    }
  }, [isEditMode, card, reset]);
  
  const onSubmit = async (data: any) => {
    try {
      if (isEditMode) {
        await updateCard({
          id: id as string,
          ...data
        }).unwrap();
        toast.success('Carte mise à jour avec succès');
      } else {
        const result = await createCard(data).unwrap();
        toast.success('Carte créée avec succès');
        // Navigate to the card details page
        router.push(routes.cards.details(result.id));
      }
    } catch (error) {
      toast.error(isEditMode ? 'Erreur lors de la mise à jour de la carte' : 'Erreur lors de la création de la carte');
      console.error('Error saving card:', error);
    }
  };
  
  const isLoading = isCardLoading || isTypesLoading || isDesignsLoading || isCreating || isUpdating;
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <WidgetCard
          title="Informations générales"
          description="Informations de base de la carte"
          className="lg:col-span-2"
        >
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="col-span-full">
              <Input
                label="Nom de la carte"
                placeholder="Entrez le nom de la carte"
                {...register('name', { required: 'Le nom est requis' })}
                error={errors.name?.message as string}
              />
            </div>
            
            <div>
              <Input
                label="Numéro de la carte"
                placeholder="Entrez le numéro de la carte"
                {...register('number', { required: 'Le numéro est requis' })}
                error={errors.number?.message as string}
              />
            </div>
            
            <div>
              <Controller
                name="expiryDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    label="Date d'expiration"
                    placeholder="Sélectionnez une date"
                    value={field.value}
                    onChange={field.onChange}
                    error={errors.expiryDate?.message as string}
                  />
                )}
              />
            </div>
            
            <div className="col-span-full">
              <Textarea
                label="Description"
                placeholder="Entrez une description pour cette carte"
                {...register('description')}
                error={errors.description?.message as string}
                rows={4}
              />
            </div>
          </div>
        </WidgetCard>
        
        <WidgetCard
          title="Paramètres"
          description="Type, design et statut de la carte"
          className="lg:col-span-1"
        >
          <div className="mt-6 space-y-6">
            <div>
              <Controller
                name="type"
                control={control}
                rules={{ required: 'Le type est requis' }}
                render={({ field }) => (
                  <Select
                    label="Type de carte"
                    placeholder="Sélectionnez un type"
                    options={cardTypes?.map(type => ({
                      label: type.name,
                      value: type['@id']
                    })) || []}
                    value={field.value}
                    onChange={(option: any) => field.onChange(option.value)}
                    error={errors.type?.message as string}
                    disabled={isTypesLoading}
                  />
                )}
              />
            </div>
            
            <div>
              <Controller
                name="design"
                control={control}
                rules={{ required: 'Le design est requis' }}
                render={({ field }) => (
                  <Select
                    label="Design de carte"
                    placeholder="Sélectionnez un design"
                    options={cardDesigns?.map(design => ({
                      label: design.name,
                      value: design['@id']
                    })) || []}
                    value={field.value}
                    onChange={(option: any) => field.onChange(option.value)}
                    error={errors.design?.message as string}
                    disabled={isDesignsLoading}
                  />
                )}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Statut</label>
              <Controller
                name="status"
                control={control}
                defaultValue="ACTIVE"
                render={({ field }) => (
                  <RadioGroup
                    value={field.value}
                    onChange={field.onChange}
                    className="flex flex-col gap-3"
                  >
                    <Radio label="Active" value="ACTIVE" />
                    <Radio label="Inactive" value="INACTIVE" />
                    <Radio label="Bloquée" value="BLOCKED" />
                    <Radio label="Expirée" value="EXPIRED" />
                  </RadioGroup>
                )}
              />
            </div>
          </div>
        </WidgetCard>
      </div>
      
      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => router.push(isEditMode ? routes.cards.details(id as string) : routes.cards.root)}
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