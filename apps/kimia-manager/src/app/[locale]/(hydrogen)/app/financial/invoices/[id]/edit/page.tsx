"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import PageHeader from "@/app/shared/page-header";
import { routes } from "@/config/routes";
import { useGetInvoicesQuery } from "@/services/invoiceQuery.ts";
import EditInvoice from "@/app/shared/financial/invoices/edit";

const pageHeader = {
  title: "Modifier le reçu",
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: "Tableau de bord",
    },
    {
      href: routes.financial.dashboard,
      name: "Finance",
    },
    {
      href: routes.financial.invoices.list,
      name: "Reçus",
    },
    {
      name: "Modifier le reçu",
    },
  ],
};

export default function Page({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params; // Retrieve the ID from params
  const { data: invoices, isLoading } = useGetInvoicesQuery({}); // Fetch all invoices

  const invoice = invoices?.find((invoice) => invoice.id === Number(id)); // Find the invoice by ID

  useEffect(() => {
    if (!isLoading && !invoice) {
      console.warn("Invoice not found, redirecting...");
      router.push(routes.financial.invoices.list); // Redirect if invoice is not found
    }
  }, [isLoading, invoice, router]);

  if (isLoading) {
    return <div>Chargement...</div>; // Loading state
  }

  if (!invoice) {
    return <div>Aucun reçu trouvé.</div>; // Handle missing invoice
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <EditInvoice id={id} invoice={invoice} />
    </>
  );
}
