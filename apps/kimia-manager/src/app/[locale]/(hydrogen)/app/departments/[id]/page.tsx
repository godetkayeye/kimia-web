'use client';

import { useGetDepartmentQuery } from "@core/services/departmentQuery";
import PageHeader from '@shared/page-header';
import { routes } from '@core/config/routes';
import DepartmentDetails from '@shared/departments/details';
import { Button, Text, Title } from 'rizzui';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { LoadingSpinner } from '@/layouts/loading-spinner'

export default function DepartmentDetailsPage({ params }: { params: { id: string } }) {
  const t = useTranslations('common');
  const router = useRouter();
  const { data: department, isLoading, error } = useGetDepartmentQuery(params.id);

  const pageHeader = {
    title: department?.name || 'Détails du département',
    breadcrumb: [
      {
        href: routes.organizations.dashboard,
        name: 'Tableau de bord',
      },
      {
        href: routes.departments.list,
        name: 'Départements',
      },
      {
        name: department?.name || 'Détails',
      },
    ],
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (error || !department) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <Title as="h4" className="mb-2 text-center">
          Département non trouvé
        </Title>
        <Text className="mb-6 text-center">
          Le département que vous recherchez n'existe pas ou a été supprimé.
        </Text>
        <Button onClick={() => router.push(routes.departments.list)}>
          Retour à la liste
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <DepartmentDetails id={params.id} department={department} />
    </>
  );
}