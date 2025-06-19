'use client';

import { useState } from 'react';
import { useGetCardDesignsQuery, useDeleteCardDesignMutation } from '@/services/cardDesignQuery';
import { routes } from '@core/config/routes';
import { Button, ActionIcon, Text } from 'rizzui';
import { PiPencilSimpleBold, PiTrashBold, PiEyeBold } from 'react-icons/pi';
import Link from 'next/link';
import WidgetCard from '@core/components/cards/widget-card';
import { DataTable } from '@/components/data-table';
import { getColumns } from '@/components/get-columns';
import { useModal } from '@/hooks/use-modal';
import DeletePopover from '@/components/delete-popover';
import toast from 'react-hot-toast';
import Image from 'next/image';

export default function CardDesignList() {
  const { data: cardDesigns, isLoading, refetch } = useGetCardDesignsQuery({});
  const [deleteCardDesign] = useDeleteCardDesignMutation();
  const [designToDelete, setDesignToDelete] = useState<any | null>(null);
  const [previewDesign, setPreviewDesign] = useState<any | null>(null);
  const deleteModal = useModal();
  const previewModal = useModal();

  const handleDelete = async () => {
    if (!designToDelete) return;
    
    try {
      await deleteCardDesign(designToDelete.id).unwrap();
      toast.success('Design de carte supprimé avec succès');
      refetch();
      deleteModal.closeModal();
    } catch (error) {
      toast.error('Erreur lors de la suppression du design de carte');
      console.error('Error deleting card design:', error);
    }
  };

  const columns = [
    {
      header: 'Aperçu',
      cell: (info: any) => (
        <div 
          className="relative w-16 h-10 rounded overflow-hidden cursor-pointer"
          onClick={() => {
            setPreviewDesign(info.row.original);
            previewModal.openModal();
          }}
        >
          {info.row.original.previewUrl ? (
            <Image
              src={info.row.original.previewUrl}
              alt={info.row.original.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <span className="text-xs text-gray-500">Aucun aperçu</span>
            </div>
          )}
        </div>
      ),
    },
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
          <ActionIcon 
            variant="outline" 
            size="sm" 
            title="Aperçu"
            onClick={() => {
              setPreviewDesign(info.row.original);
              previewModal.openModal();
            }}
          >
            <PiEyeBold className="h-4 w-4" />
          </ActionIcon>
          <Link href={routes.cards.designs.edit(info.row.original.id)}>
            <ActionIcon variant="outline" size="sm" title="Modifier">
              <PiPencilSimpleBold className="h-4 w-4" />
            </ActionIcon>
          </Link>
          <DeletePopover
            title="Supprimer le design"
            description="Êtes-vous sûr de vouloir supprimer ce design de carte ? Cette action est irréversible."
            onDelete={() => {
              setDesignToDelete(info.row.original);
              deleteModal.openModal();
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <WidgetCard
        title="Liste des designs de cartes"
        description={`${cardDesigns?.length || 0} designs trouvés`}
        descriptionClassName="text-gray-500 mt-1.5"
        headerClassName="mb-3"
        className="mb-6"
      >
        <DataTable
          data={cardDesigns || []}
          columns={getColumns(columns)}
          loading={isLoading}
          paginationClassName="mt-4"
          noDataText="Aucun design de carte trouvé"
        />
      </WidgetCard>
      
      {/* Modal de suppression */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-lg font-medium mb-4">Confirmer la suppression</h3>
            <p className="mb-6">Êtes-vous sûr de vouloir supprimer ce design de carte ? Cette action est irréversible.</p>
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
      
      {/* Modal d'aperçu */}
      {previewModal.isOpen && previewDesign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full">
            <h3 className="text-lg font-medium mb-4">{previewDesign.name}</h3>
            
            <div className="flex flex-col items-center mb-6">
                {previewDesign.previewUrl ? (
                    <div className="relative w-full max-w-md aspect-[85/54] rounded-lg overflow-hidden shadow-sm border">
                        <Image
                            src={previewDesign.previewUrl}
                            alt={previewDesign.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                ) : (
                    <div className="w-full max-w-md aspect-[85/54] rounded-lg bg-gray-100 flex items-center justify-center border">
                        <p className="text-gray-500">Aperçu non disponible</p>
                    </div>
                )}

                <div className="mt-4 text-sm text-gray-500">
                    {previewDesign.description || 'Aucune description'}
                </div>
            </div>

              <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={previewModal.closeModal}>
                      Fermer
                  </Button>
                  <Link href={routes.cards.designs.edit(previewDesign.id)}>
                      <Button variant="solid">
                          Modifier
                      </Button>
                  </Link>
              </div>
          </div>
        </div>
      )}
    </>
  );
}