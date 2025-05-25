"use client";

import { Box, Button } from "rizzui";
import PageHeader from "@shared/page-header";
import { routes } from "@/config/routes";
import ExportButton from "@shared/export-button";
import OperationsListTable from "./list/table";
import { useGetBoxOperationsQuery } from "@/services/boxOperationQuery";
import { useGetBoxesQuery } from "@/services/boxQuery";
import { Suspense, useState } from "react";
import OperationModal from "./modal";
import { BsPlus } from "react-icons/bs";
import { usePermissions } from "@core/hooks/use-permissions";
import { useTranslations } from 'next-intl';

export default function FinancialOperationDashboard() {
  const t = useTranslations('financial.operations');
  const { data: boxes } = useGetBoxesQuery();
  const { data: operations, isLoading } = useGetBoxOperationsQuery({});
  const [openModal, setOpenModal] = useState(false);
  const { hasPermission } = usePermissions();

  if (isLoading) {
    return <Suspense />;
  }

  const pageHeader = {
    title: t('title'),
    breadcrumb: [
      {
        href: routes.project.dashboard,
        name: t('breadcrumb.dashboard'),
      },
      {
        href: routes.financial.costs,
        name: t('breadcrumb.financial'),
      },
      {
        name: t('breadcrumb.operations'),
      },
    ],
  };

  const operationsExport = operations?.map((op) => ({
    [t('export.headers.id')]: op.id,
    [t('export.headers.reference')]: op.reference,
    [t('export.headers.box')]: op.box.name,
    [t('export.headers.type')]: op.type,
    [t('export.headers.amount')]: `${op.amount} ${op.currency.code}`,
    [t('export.headers.date')]: new Date(op.createdAt).toLocaleDateString(),
    [t('export.headers.operator')]: op.createdBy?.fullName,
    [t('export.headers.description')]: op.description || '-'
  })) || [];

  const exportHeaders = [
    t('export.headers.id'),
    t('export.headers.reference'),
    t('export.headers.box'),
    t('export.headers.type'),
    t('export.headers.amount'),
    t('export.headers.date'),
    t('export.headers.operator'),
    t('export.headers.description')
  ].join(',');

  return (
    <Box className="@container/jd z-10">
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <ExportButton
            data={operationsExport}
            fileName={t('export.filename')}
            header={exportHeaders}
          />
          <Button onClick={() => setOpenModal(true)} className="h-8 md:h-10">
            <BsPlus className="h-4 w-4" />
            <span className="ms-2 hidden sm:inline-block">{t('new')}</span>
          </Button>
        </div>
      </PageHeader>
      <div className="flex flex-col gap-4">
        <OperationsListTable
          data={[...(operations || [])].sort((a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )}
        />
      </div>
      <OperationModal 
        isOpen={openModal} 
        onClose={() => setOpenModal(false)} 
        boxes={boxes || []} 
        modalSize="lg"
      />
    </Box>
  );
}
