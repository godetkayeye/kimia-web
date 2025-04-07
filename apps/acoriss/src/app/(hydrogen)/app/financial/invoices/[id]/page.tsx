'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import PageHeader from "@/app/shared/page-header";
import { routes } from "@/config/routes";
import DetailInvoice from "@/app/shared/financial/invoices/detail-invoice";
import { useGetInvoiceQuery } from "@/services/invoicesQuery";
import { useGetBoxesQuery } from "@/services/boxesQuery";

export default function Page({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: invoice, isLoading: isInvoiceLoading } = useGetInvoiceQuery(params.id); // Fetch the invoice
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({}); // Fetch the boxes

  useEffect(() => {
    if (!isInvoiceLoading && !invoice) {
      // Redirect if the invoice is not found
      router.push(routes.financial.invoices.list);
    }
  }, [isInvoiceLoading, invoice, router]);

  if (isInvoiceLoading || isBoxesLoading) {
    return <div>Chargement...</div>; // Loading state
  }

  const pageHeader = {
    title: 'Reçu',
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
        href: routes.financial.invoices.list,
        name: 'Reçus',
      },
      {
        name: invoice?.reference || 'Chargement...', // Use a fallback value if invoice is not loaded
      },
    ],
  };

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <DetailInvoice id={params.id} invoice={invoice} /> {/* Pass data to DetailInvoice */}
    </>
  );
}
