'use client';

import { useGetDepartmentsQuery } from '@core/services/departmentQuery';
import { Card, Text, Title, Badge, Button } from 'rizzui';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { routes } from '@core/config/routes';
import { PiPlus } from 'react-icons/pi';
import LoadingSpinner from '@/layouts/loading-spinner';
import Link from 'next/link';
import dayjs from 'dayjs';

interface SubDepartmentsListProps {
  parentId: string;
}

export default function SubDepartmentsList({ parentId }: SubDepartmentsListProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const { data = [], isLoading, error } = useGetDepartmentsQuery({
    filters: { parent: parentId, 'order[name]': 'asc' }
  });

  if (isLoading) {
    return (
      <div className="flex h-40 w-full items-center justify-center">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <Text className="text-center text-red-500">
          Une erreur est survenue lors du chargement des sous-départements
        </Text>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex flex-col items-center justify-center py-8">
          <Title as="h5" className="mb-2 text-center">
            Aucun sous-département
          </Title>
          <Text className="mb-6 text-center text-gray-500">
            Ce département ne contient pas encore de sous-départements.
          </Text>
          <Button 
            onClick={() => router.push(routes.departments.create)}
            className="mt-2"
          >
            <PiPlus className="me-1.5 h-4 w-4" />
            Créer un sous-département
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Title as="h5">Sous-départements ({data.length})</Title>
        <Button 
          variant="outline" 
          onClick={() => router.push(routes.departments.create)}
          size="sm"
        >
          <PiPlus className="me-1.5 h-4 w-4" />
          Ajouter
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((department) => (
          <Card key={department.id} className="overflow-hidden">
            <div className="p-5">
              <div className="mb-2 flex items-center justify-between">
                <Link 
                  href={routes.departments.details(department.id)}
                  className="text-lg font-semibold text-gray-900 hover:text-primary"
                >
                  {department.name}
                </Link>
                <Badge 
                  variant="flat" 
                  color={department.isActive ? 'success' : 'danger'}
                >
                  {department.isActive ? 'Actif' : 'Inactif'}
                </Badge>
              </div>
              {department.description && (
                <Text className="mb-3 line-clamp-2 text-sm text-gray-500">
                  {department.description}
                </Text>
              )}
              <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                <span>Créé le {dayjs(department.createdAt).format('DD/MM/YYYY')}</span>
                {department.departmentType && (
                  <span>{department.departmentType.name}</span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}