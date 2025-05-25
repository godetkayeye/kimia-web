'use client';

import { useRouter } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { routes } from '@core/config/routes';
import { useGetArticleCategoryQuery, useDeleteArticleCategoryMutation } from '@core/services/articleCategoryQuery';
import { Button, Badge, Text, Title } from 'rizzui';
import toast from 'react-hot-toast';
import cn from '@core/utils/class-names';
import {LoadingSpinner} from "@/layouts/loading-spinner";
import dayjs from 'dayjs';
import { PiPencilBold, PiTrashBold } from 'react-icons/pi';
import DeletePopover from '@shared/delete-popover';

interface CategoryDetailsProps {
  id: string;
}

export default function CategoryDetails({ id }: CategoryDetailsProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const { data: category, isLoading } = useGetArticleCategoryQuery(id);
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteArticleCategoryMutation();

  const handleDelete = async () => {
    try {
      await deleteCategory(id).unwrap();
      toast.success('Catégorie supprimée avec succès');
      router.push(routes.articles.categories.list);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      toast.error('Une erreur est survenue lors de la suppression');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <Title as="h4" className="mb-2 text-center">
          Catégorie non trouvée
        </Title>
        <Text className="mb-6 text-center">
          La catégorie que vous recherchez n'existe pas ou a été supprimée.
        </Text>
        <Button onClick={() => router.push(routes.articles.categories.list)}>
          Retour à la liste
        </Button>
      </div>
    );
  }

  return (
    <div className={cn('mx-auto w-full max-w-[1120px]')}>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Title as="h4">{category.name}</Title>
          {category.description && (
            <Text className="mt-1 text-gray-500">{category.description}</Text>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(routes.articles.categories.edit(id))}
          >
            <PiPencilBold className="me-1.5 h-4 w-4" />
            {t('button-edit')}
          </Button>
          <DeletePopover
            title={`Supprimer ${category.name}`}
            description="Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action est irréversible."
            onDelete={handleDelete}
          >
            <Button variant="outline" color="danger" isLoading={isDeleting}>
              <PiTrashBold className="me-1.5 h-4 w-4" />
              {t('button-delete')}
            </Button>
          </DeletePopover>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-5">
          <Text className="mb-2 font-medium text-gray-700">Informations générales</Text>
          <div className="space-y-3">
            <div>
              <Text className="text-xs text-gray-500">ID</Text>
              <Text className="font-medium">{category.id}</Text>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Nom</Text>
              <Text className="font-medium">{category.name}</Text>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Description</Text>
              <Text className="font-medium">{category.description || '-'}</Text>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Ordre d'affichage</Text>
              <Text className="font-medium">{category.displayOrder || 0}</Text>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-5">
          <Text className="mb-2 font-medium text-gray-700">Statut</Text>
          <div className="space-y-3">
            <div>
              <Text className="text-xs text-gray-500">Visible</Text>
              <Badge
                variant="flat"
                color={category.isVisible ? 'success' : 'danger'}
                className="mt-1"
              >
                {category.isVisible ? 'Oui' : 'Non'}
              </Badge>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Actif</Text>
              <Badge
                variant="flat"
                color={category.isActive ? 'success' : 'danger'}
                className="mt-1"
              >
                {category.isActive ? 'Oui' : 'Non'}
              </Badge>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Articles associés</Text>
              <Badge
                variant="flat"
                color="info"
                className="mt-1"
              >
                {category.articlesCount || 0}
              </Badge>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-5">
          <Text className="mb-2 font-medium text-gray-700">Dates</Text>
          <div className="space-y-3">
            <div>
              <Text className="text-xs text-gray-500">Date de création</Text>
              <Text className="font-medium">
                {dayjs(category.createdAt).format('DD/MM/YYYY HH:mm')}
              </Text>
            </div>
            <div>
              <Text className="text-xs text-gray-500">Dernière modification</Text>
              <Text className="font-medium">
                {dayjs(category.updatedAt).format('DD/MM/YYYY HH:mm')}
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}