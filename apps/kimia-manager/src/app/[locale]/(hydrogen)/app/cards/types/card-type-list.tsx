'use client';

import { useState } from 'react';
import { useGetCardTypesQuery, useDeleteCardTypeMutation } from '@/services/cardTypeQuery';
import { routes } from '@/config/routes';
import { Button, ActionIcon, Text } from 'rizzui';
import { PiPencilSimpleBold, PiTrashBold } from 'react-icons/pi';
import Link from 'next/link';
import WidgetCard from '@core/components/cards/widget-card';
import { DataTable } from '@/components/data-table';
import { getColumns } from '@/components/get-columns';
import { useModal } from '@/hooks/use-modal';
import DeletePopover from '@/components/delete-popover';
import toast from 'react-hot-toast';

export default function CardTypeList() {
  const { data: cardTypes, isLoading, refetch } = useGetCardTypesQuery({});
  const [deleteCardType] = useDeleteCardTypeMutation();
  const [typeToDelete, setTypeToDelete] = useState<any | null>(null);
  const deleteModal = useModal();

  const handleDelete = async () => {
    if (!typeToDelete) return;
    
    try {
      await deleteCardType(typeToDelete.id).unwrap();
      toast.success('Type de carte supprimé avec succès');
      refetch();
      deleteModal.closeModal();
    } catch (error) {
      toast.error('Erreur lors de la suppression du type de carte');
      console.error('Error deleting card type:', error);
    }
  };

  const columns = [
    {
      header: 'Nom',
      accessorKey: 'name',
      cell: (info: any) => (
        <Text className="font-medium text-gray-900">
          {info.getValue()}
        </Text>
      ),
    },
    {
      header: 'Description',
      accessorKey: 'description',
      cell: (info: any) => (
        <Text className="text-gray-500 truncate max-w-xs">
          {info.getValue() || 'Aucune description'}
        </Text>
      ),
    },
    {
      header: 'Nombre de cartes',
      accessorKey: 'cardCount',
      cell: (info: any) => (
        <Text className="text-gray-900">
          {info.getValue() || 0}
        </Text>
      ),
    },
    {
      header: 'Actions',
      cell: (info: any) => (
        <div className="flex items-center gap-2">
          <Link href={routes.cards.types.edit(info.row.original.id)}>
            <ActionIcon variant="outline" size="sm" title="Modifier">
              <PiPencilSimpleBold className="h-4 w-4" />
            </ActionIcon>
          </Link>
          <DeletePopover
            title="Supprimer le type"
            description="Êtes-vous sûr de vouloir supprimer ce type de carte ? Cette action est irréversible."
            onDelete={() => {
              setTypeToDelete(info.row.original);
              deleteModal.openModal();
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <WidgetCard
      title="Liste des types de cartes"
      description={`${cardTypes?.length || 0} types trouvés`}
      descriptionClassName="text-gray-500 mt-1.5"
      headerClassName="mb-3"
      className="mb-6"
    >
      <DataTable
        data={cardTypes || []}
        columns={getColumns(columns)}
        loading={isLoading}
        paginationClassName="mt-4"
        noDataText="Aucun type de carte trouvé"
      />
      
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-lg font-medium mb-4">Confirmer la suppression</h3>
            <p className="mb-6">Êtes-vous sûr de vouloir supprimer ce type de carte ? Cette action est irréversible.</p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={deleteModal.closeModal}>
                Annuler
              </Button>
              <Button variant="solid" color="danger" onClick={handleDelete}>
                Supprimer
              </Button>
            </div>
          </div>
        </div>
      )}
    </WidgetCard>
  );
}