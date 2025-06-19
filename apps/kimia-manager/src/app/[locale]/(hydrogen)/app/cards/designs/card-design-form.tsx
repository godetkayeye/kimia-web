'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { routes } from '@core/config/routes';
import { Button, Input, Textarea, Switch } from 'rizzui';
import { useForm, Controller } from 'react-hook-form';
import { useGetCardDesignQuery, useCreateCardDesignMutation, useUpdateCardDesignMutation } from '@/services/cardDesignQuery';
import toast from 'react-hot-toast';
import Image from 'next/image';
import WidgetCard from '@/components/cards/widget-card'
import UploadZone from '@core/ui/file-upload/upload-zone'

interface CardDesignFormProps {
  id?: string;
}

export default function CardDesignForm({ id }: CardDesignFormProps) {
  const router = useRouter();
  const isEditMode = !!id;
  
  // Queries
  const { data: cardDesign, isLoading: isCardDesignLoading } = useGetCardDesignQuery(id as string, { skip: !isEditMode });
  
  // Mutations
  const [createCardDesign, { isLoading: isCreating }] = useCreateCardDesignMutation();
  const [updateCardDesign, { isLoading: isUpdating }] = useUpdateCardDesignMutation();
  
  // State for file uploads
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [backPreview, setBackPreview] = useState<string | null>(null);
  
  // Form
  const { 
    register, 
    handleSubmit, 
    control,
    reset, 
    setValue,
    formState: { errors } 
  } = useForm();
  
  // Initialize form with card design data when editing
  useEffect(() => {
    if (isEditMode && cardDesign) {
      reset({
        name: cardDesign.name,
        description: cardDesign.description,
        isDefault: cardDesign.isDefault || false,
      });
      
      if (cardDesign.frontImageUrl) {
        setFrontPreview(cardDesign.frontImageUrl);
      }
      
      if (cardDesign.backImageUrl) {
        setBackPreview(cardDesign.backImageUrl);
      }
    }
  }, [isEditMode, cardDesign, reset]);
  
  const onSubmit = async (data: any) => {
    // Create FormData for file uploads
    const formData = new FormData();
    formData.append('name', data.name);
    
    if (data.description) {
      formData.append('description', data.description);
    }
    
    formData.append('isDefault', data.isDefault ? 'true' : 'false');
    
    if (data.frontImage && data.frontImage.length > 0) {
      formData.append('frontImage', data.frontImage[0]);
    }
    
    if (data.backImage && data.backImage.length > 0) {
      formData.append('backImage', data.backImage[0]);
    }
    
    try {
      if (isEditMode) {
        await updateCardDesign({
          id: id as string,
          formData
        }).unwrap();
        toast.success('Design de carte mis à jour avec succès');
        router.push(routes.cards.designs.root);
      } else {
        await createCardDesign(formData).unwrap();
        toast.success('Design de carte créé avec succès');
        router.push(routes.cards.designs.root);
      }
    } catch (error) {
      toast.error(isEditMode ? 'Erreur lors de la mise à jour du design de carte' : 'Erreur lors de la création du design de carte');
      console.error('Error saving card design:', error);
    }
  };
  
  const handleFrontImageChange = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFrontPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleBackImageChange = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const isLoading = isCardDesignLoading || isCreating || isUpdating;
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <WidgetCard
          title="Informations du design"
          description="Définissez les propriétés du design de carte"
          className="lg:col-span-1"
        >
          <div className="mt-6 space-y-6">
            <div>
              <Input
                label="Nom du design"
                placeholder="Entrez le nom du design de carte"
                {...register('name', { required: 'Le nom est requis' })}
                error={errors.name?.message as string}
              />
            </div>
            
            <div>
              <Textarea
                label="Description"
                placeholder="Entrez une description pour ce design de carte"
                {...register('description')}
                error={errors.description?.message as string}
                rows={4}
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium mb-1">Design par défaut</label>
                  <p className="text-xs text-gray-500">Ce design sera utilisé par défaut lors de la création de nouvelles cartes</p>
                </div>
                <Switch 
                  {...register('isDefault')}
                  onChange={(checked) => setValue('isDefault', checked)}
                />
              </div>
            </div>
          </div>
        </WidgetCard>
        
        <WidgetCard
          title="Images du design"
          description="Téléchargez les images recto et verso de la carte"
          className="lg:col-span-2"
        >
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Image recto</label>
              <Controller
                name="frontImage"
                control={control}
                render={({ field }) => (
                  <UploadZone
                    accept="image/png, image/jpeg"
                    multiple={false}
                    onChange={(files: File[]) => {
                      field.onChange(files);
                      handleFrontImageChange(files);
                    }}
                  />
                )}
              />
              
              {frontPreview && (
                <div className="mt-4 relative aspect-[85/54] rounded-lg overflow-hidden border">
                  <Image
                    src={frontPreview}
                    alt="Aperçu recto"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Image verso</label>
              <Controller
                name="backImage"
                control={control}
                render={({ field }) => (
                  <UploadZone
                    accept={['image/png', 'image/jpeg']}
                    multiple={false}
                    getValues={() => field.value}
                    setValue={(_: any, value: any) => {
                      // Si value est un tableau, prendre le premier élément
                      const fileToSet = Array.isArray(value) ? value[0] : value
                      field.onChange(fileToSet)

                      handleBackImageChange(files);
                      setValue('photo', fileToSet, {
                        shouldValidate: true,
                        shouldDirty: true
                      })
                      clearErrors('photo')
                    }}
                    error={errors?.photo?.message as string}
                  />
                )}
              />
              
              {backPreview && (
                <div className="mt-4 relative aspect-[85/54] rounded-lg overflow-hidden border">
                  <Image
                    src={backPreview}
                    alt="Aperçu verso"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </WidgetCard>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => router.push(routes.cards.designs.root)}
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