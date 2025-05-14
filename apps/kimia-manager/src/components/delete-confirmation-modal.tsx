'use client';

import { useState } from 'react';
import { Button, Text } from 'rizzui';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { toast } from 'react-hot-toast';
import { 
  useDeleteDepartmentActionMutation,
  useActivateDepartmentActionMutation,
  useDeactivateDepartmentActionMutation
} from '@core/services/departmentActionQuery';

export default function DeleteConfirmationModal({ 
  title, 
  description, 
  entityId, 
  entityType 
}) {
  const { closeModal } = useModal();
  const [isLoading, setIsLoading] = useState(false);
  
  // Department Action mutations
  const [deleteDepartmentAction] = useDeleteDepartmentActionMutation();
  const [activateDepartmentAction] = useActivateDepartmentActionMutation();
  const [deactivateDepartmentAction] = useDeactivateDepartmentActionMutation();

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      switch (entityType) {
        case 'departmentAction':
          await deleteDepartmentAction(entityId).unwrap();
          toast.success('Action départementale supprimée avec succès');
          break;
        case 'activateDepartmentAction':
          await activateDepartmentAction(entityId).unwrap();
          toast.success('Action départementale activée avec succès');
          break;
        case 'deactivateDepartmentAction':
          await deactivateDepartmentAction(entityId).unwrap();
          toast.success('Action départementale désactivée avec succès');
          break;
        default:
          throw new Error('Type d\'entité non pris en charge');
      }
      closeModal();
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.data?.message || 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 text-center">
      <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>
      <Text className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        {description}
      </Text>
      <div className="flex justify-center gap-3">
        <Button
          variant="outline"
          onClick={closeModal}
          className="w-full sm:w-auto"
          disabled={isLoading}
        >
          Annuler
        </Button>
        <Button
          variant="solid"
          color="danger"
          onClick={handleConfirm}
          isLoading={isLoading}
          className="w-full sm:w-auto"
        >
          Confirmer
        </Button>
      </div>
    </div>
  );
}