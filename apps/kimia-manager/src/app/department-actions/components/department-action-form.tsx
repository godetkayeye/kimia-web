'use client';

import { useState, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { 
  useCreateDepartmentActionMutation, 
  useUpdateDepartmentActionMutation 
} from '@core/services/departmentActionQuery';
import { Button, Input, Textarea, Switch, Select, Text } from 'rizzui';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { toast } from 'react-hot-toast';

const ENTITY_TYPES = [
  { label: 'Projet', value: 'project' },
  { label: 'Tâche', value: 'task' },
  { label: 'Membre', value: 'member' },
  { label: 'Client', value: 'client' },
  { label: 'Commande', value: 'order' },
  { label: 'Facture', value: 'invoice' },
  { label: 'Département', value: 'department' },
];

export default function DepartmentActionForm({ action = null }) {
  const { closeModal } = useModal();
  const [createAction, { isLoading: isCreating }] = useCreateDepartmentActionMutation();
  const [updateAction, { isLoading: isUpdating }] = useUpdateDepartmentActionMutation();
  const [selectedEntityTypes, setSelectedEntityTypes] = useState([]);

  const isLoading = isCreating || isUpdating;
  const isEditMode = !!action;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: action?.name || '',
      code: action?.code || '',
      description: action?.description || '',
      active: action?.active ?? true,
      applicableEntityTypes: action?.applicableEntityTypes || [],
      config: action?.config || {},
    },
  });

  useEffect(() => {
    if (action) {
      reset({
        name: action.name || '',
        code: action.code || '',
        description: action.description || '',
        active: action.active ?? true,
        applicableEntityTypes: action.applicableEntityTypes || [],
        config: action.config || {},
      });
      setSelectedEntityTypes(action.applicableEntityTypes || []);
    }
  }, [action, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEditMode) {
        await updateAction({
          id: action.id,
          ...data,
        }).unwrap();
        toast.success('Action départementale mise à jour avec succès');
      } else {
        await createAction(data).unwrap();
        toast.success('Action départementale créée avec succès');
      }
      closeModal();
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.data?.message || 'Une erreur est survenue');
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          {isEditMode ? 'Modifier une action départementale' : 'Créer une action départementale'}
        </h2>
        <Text className="text-sm text-gray-500 mt-1">
          {isEditMode 
            ? 'Modifiez les informations de cette action départementale' 
            : 'Créez une nouvelle action départementale pour les workflows'}
        </Text>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <Input
            label="Nom de l'action"
            placeholder="Saisir le nom de l'action"
            {...register('name', { required: 'Le nom est obligatoire' })}
            error={errors.name?.message}
          />
        </div>

        <div>
          <Input
            label="Code de l'action"
            placeholder="EXEMPLE_CODE_ACTION"
            {...register('code', { 
              required: 'Le code est obligatoire',
              pattern: {
                value: /^[A-Z0-9_]+$/,
                message: 'Le code doit contenir uniquement des lettres majuscules, des chiffres et des underscores'
              }
            })}
            error={errors.code?.message}
            disabled={isEditMode}
            helperText="Le code doit être unique et ne peut pas être modifié après la création"
          />
        </div>

        <div>
          <Textarea
            label="Description"
            placeholder="Description de l'action"
            {...register('description')}
            error={errors.description?.message}
            textareaClassName="h-20"
          />
        </div>

        <div>
          <Controller
            name="applicableEntityTypes"
            control={control}
            render={({ field }) => (
              <Select
                label="Types d'entités applicables"
                placeholder="Sélectionner les types d'entités"
                options={ENTITY_TYPES}
                value={selectedEntityTypes}
                onChange={(value) => {
                  setSelectedEntityTypes(value);
                  field.onChange(value);
                }}
                isMulti
                error={errors.applicableEntityTypes?.message}
              />
            )}
          />
        </div>

        <div>
          <Controller
            name="active"
            control={control}
            render={({ field: { onChange, value } }) => (
              <div className="flex items-center justify-between">
                <Text>Activer cette action</Text>
                <Switch checked={value} onChange={onChange} />
              </div>
            )}
          />
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <Button
            variant="outline"
            onClick={closeModal}
            className="w-full sm:w-auto"
            disabled={isLoading}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full sm:w-auto"
          >
            {isEditMode ? 'Mettre à jour' : 'Créer'}
          </Button>
        </div>
      </form>
    </div>
  );
}