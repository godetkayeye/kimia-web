'use client';

import PageHeader from '@shared//page-header.tsx';
import { routes } from '@/config/routes.ts';
import InvoiceHeaderActions from '@shared//financial/invoices/invoice-header-actions.tsx';
import ReceiptsTable from '@/app/shared/financial/invoices/list/table';

const pageHeader = {
  title: 'Reçus',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Tableau de bord',
    },
    {
      href: routes.financial.dashboard,
      name: 'Gestion de finance',
    },
    {
      name: 'Reçus',
    },
  ],
};

export default function ReceiptsPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <InvoiceHeaderActions create invite />
      </PageHeader>
      <ReceiptsTable />
    </>
  );
}
