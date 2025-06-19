'use client';

import { Department, DepartmentTypeCode } from '@core/types/department';
import { Text, Title, Badge, Button, Modal } from 'rizzui'
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { routes } from '@core/config/routes';
import { PiPencil, PiTrash, PiArrowLeft, PiUsers, PiBuildings, PiFolder, PiWarningCircle } from 'react-icons/pi'
import { useDeleteDepartmentMutation } from '@core/services/departmentQuery';
import { toast } from 'react-hot-toast';
import cn from '@core/utils/class-names';
import dayjs from 'dayjs';
import SubDepartmentsList from './sub-departments';
import MembersList from './members-list';
import { useState } from 'react';

interface DepartmentDetailsProps {
  id: string;
  department: Department;
}

export default function DepartmentDetails({ id, department }: DepartmentDetailsProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const [deleteDepartment, { isLoading: isDeleting }] = useDeleteDepartmentMutation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeTab, setActiveTab] = useState('info');

  const handleDelete = async () => {
    try {
      await deleteDepartment(id).unwrap();
      toast.success('Département supprimé avec succès');
      router.push(routes.departments.list);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      toast.error('Une erreur est survenue lors de la suppression');
    }
  };

  const tabs = [
    { id: 'info', label: 'Informations', icon: <PiFolder className="h-5 w-5" /> },
    { id: 'subdepartments', label: 'Sous-départements', icon: <PiBuildings className="h-5 w-5" /> },
    { id: 'members', label: 'Membres', icon: <PiUsers className="h-5 w-5" /> },
  ];

  return (
    <div className="mx-auto w-full max-w-[1120px]">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Title as="h4">{department.name}</Title>
          {department.description && (
            <Text className="mt-1 text-gray-500">{department.description}</Text>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            onClick={() => router.push(routes.departments.list)}
          >
            <PiArrowLeft className="me-1.5 h-4 w-4" />
            Retour
          </Button>
          <Button 
            variant="outline" 
            onClick={() => router.push(routes.departments.edit(id))}
          >
            <PiPencil className="me-1.5 h-4 w-4" />
            Modifier
          </Button>
          <Button 
            variant="outline" 
            color="danger" 
            onClick={() => setShowDeleteModal(true)}
            disabled={isDeleting}
          >
            <PiTrash className="me-1.5 h-4 w-4" />
            Supprimer
          </Button>
        </div>
      </div>

      <div className="mb-6 flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={cn(
              'flex items-center gap-2 px-4 py-3 text-sm font-medium',
              activeTab === tab.id
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-500 hover:text-gray-900'
            )}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'info' && (
        <div className="mb-8 overflow-hidden">
          <div className="p-6">
            <Title as="h5" className="mb-4">
              Informations générales
            </Title>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">ID</Text>
                <Text className="text-sm text-gray-500">{department.id}</Text>
              </div>
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Nom</Text>
                <Text className="text-sm text-gray-900">{department.name}</Text>
              </div>
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Type</Text>
                <Text className="text-sm text-gray-900">
                  {department.departmentType?.name || 'Non défini'}
                </Text>
              </div>
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Statut</Text>
                <Badge 
                  variant="flat" 
                  color={department.isActive ? 'success' : 'danger'}
                  className="mt-1"
                >
                  {department.isActive ? 'Actif' : 'Inactif'}
                </Badge>
              </div>
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Département parent</Text>
                <Text className="text-sm text-gray-900">
                  {department.parent ? department.parent.name : 'Aucun (département racine)'}
                </Text>
              </div>
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Réservable</Text>
                <Badge 
                  variant="flat" 
                  color={department.isBookable ? 'success' : 'secondary'}
                  className="mt-1"
                >
                  {department.isBookable ? 'Oui' : 'Non'}
                </Badge>
              </div>
              {department.isBookable && (
                <div>
                  <Text className="mb-1.5 text-sm font-medium text-gray-700">Statut de réservation</Text>
                  <Badge 
                    variant="flat" 
                    color={department.isBooked ? 'danger' : 'success'}
                    className="mt-1"
                  >
                    {department.isBooked ? 'Réservé' : 'Disponible'}
                  </Badge>
                </div>
              )}
              {department.isBooked && department.bookedBy && (
                <div>
                  <Text className="mb-1.5 text-sm font-medium text-gray-700">Réservé par</Text>
                  <Text className="text-sm text-gray-900">
                    {department.bookedBy.firstname} {department.bookedBy.lastname}
                  </Text>
                </div>
              )}
            </div>
          </div>

          {department.description && (
            <div className="border-t border-gray-200 p-6">
              <Title as="h5" className="mb-4">
                Description
              </Title>
              <Text className="text-sm text-gray-700">{department.description}</Text>
            </div>
          )}

          <div className="border-t border-gray-200 p-6">
            <Title as="h5" className="mb-4">
              Informations système
            </Title>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <Text className="mb-1.5 text-sm font-medium text-gray-700">Créé le</Text>
                <Text className="text-sm text-gray-500">
                  {dayjs(department.createdAt).format('DD/MM/YYYY HH:mm')}
                </Text>
              </div>
              {department.updatedAt && (
                <div>
                  <Text className="mb-1.5 text-sm font-medium text-gray-700">Dernière modification</Text>
                  <Text className="text-sm text-gray-500">
                    {dayjs(department.updatedAt).format('DD/MM/YYYY HH:mm')}
                  </Text>
                </div>
              )}
              {department.createdBy && (
                <div>
                  <Text className="mb-1.5 text-sm font-medium text-gray-700">Créé par</Text>
                  <Text className="text-sm text-gray-500">
                    {department.createdBy.firstname} {department.createdBy.lastname}
                  </Text>
                </div>
              )}
              {department.updatedBy && (
                <div>
                  <Text className="mb-1.5 text-sm font-medium text-gray-700">Modifié par</Text>
                  <Text className="text-sm text-gray-500">
                    {department.updatedBy.firstname} {department.updatedBy.lastname}
                  </Text>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'subdepartments' && (
        <SubDepartmentsList parentId={id} />
      )}

      {activeTab === 'members' && (
        <MembersList departmentId={id} />
      )}

      <SimpleConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}

function SimpleConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  isLoading 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onConfirm: () => void; 
  isLoading?: boolean; 
}) {
  if (!isOpen) return null;
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
    >
      <div className="p-6 text-center">
        <PiWarningCircle className="mx-auto mb-4 h-14 w-14 text-red-500" />
        <Title as="h3" className="mb-2 text-lg font-medium text-gray-900">
          Supprimer le département
        </Title>
        <Text className="mb-6 text-sm text-gray-500">
          Êtes-vous sûr de vouloir supprimer ce département ? Cette action est irréversible.
        </Text>
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Annuler
          </Button>
          <Button
            variant="solid"
            color="danger"
            onClick={onConfirm}
            isLoading={isLoading}
          >
            Supprimer
          </Button>
        </div>
      </div>
    </Modal>
  );
}
