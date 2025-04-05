'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import PageHeader from "@/app/shared/page-header";
import { routes } from "@/config/routes";
import QuickInvoiceModal from "@/app/shared/financial/invoices/create-edit/quick-invoice-modal";
import { useGetInvoiceQuery } from "@/services/invoicesQuery";
import { useGetBoxesQuery } from "@/services/boxesQuery";

const pageHeader = {
  title: 'Modifier le reçu',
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
      name: 'Modifier le reçu',
    },
  ],
};

export default function Page({ params }: { params: { invoice: string } }) {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(true); // Modal is open by default for editing
  const { data: invoice, isLoading: isInvoiceLoading } = useGetInvoiceQuery(params.invoice); // Fetch the invoice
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

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <QuickInvoiceModal
        isOpen={openModal}
        onClose={() => {
          setOpenModal(false);
          router.push(routes.financial.invoices.list); // Redirect on close
        }}
        boxes={boxes || []}
        invoice={invoice} // Pass the fetched invoice for editing
        modalSize="lg"
      />
    </>
  );
}
