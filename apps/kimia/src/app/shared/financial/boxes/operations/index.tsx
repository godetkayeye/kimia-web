"use client";

import { Box, Button } from "rizzui";
import PageHeader from "@shared//page-header.tsx";
import { routes } from "@/config/routes.ts";
import ExportButton from "@shared//export-button.tsx";
import BoxesOperation from "./caisse-operation.tsx";
import OperationsListTable from "./list/table.tsx";
import { useGetBoxOperationsQuery } from "@/services/boxOperationsQuery.ts";
import { useGetBoxesQuery } from "@/services/boxesQuery.ts";
import { Suspense } from "react";
import { useState } from "react";
import OperationModal from "./modal.tsx";
import { BsPlus } from "react-icons/bs";
import { usePermission } from "react-use";
import { usePermissions } from "@/hooks/use-permissions.ts";

const pageHeader = {
  title: "Opérations des caisses",
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: "Tableau de bord",
    },
    {
      href: routes.financial.costs,
      name: "Finance",
    },
    {
      name: "Opération des caisses",
    },
  ],
};

export default function FinancialOperationDashboard() {
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
  const { data: operations, isLoading } = useGetBoxOperationsQuery({});
  const [openModal, setOpenModal] = useState(false);
  const { hasPermission } = usePermissions();

  if (isLoading) {
    return <Suspense />;
  }

  return (
    <Box className="@container/jd z-10">
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <ExportButton
            data={operations?.map(op => ({
              ID: op.id,
              Reference: op.reference,
              Caisse: op.box.name,
              Type: op.type,
              Montant: `${op.amount} ${op.currency.code}`,
              Date: new Date(op.createdAt).toLocaleDateString(),
              "Opérateur": op.createdBy.user?.fullName,
              Description: op.description || '-'
            })) || []}
            fileName="operations_caisse"
            header="ID,Reference,Caisse,Type,Montant,Date,Créé par,Description"
          />
          <Button onClick={() => setOpenModal(true)} className="h-8 md:h-10">
            <BsPlus className="h-4 w-4" />
            <span className="ms-2 hidden sm:inline-block">Nouvelle opération</span>
          </Button>
        </div>
      </PageHeader>
      <div className="flex flex-col gap-4">
        {/* {hasPermission(["ROLE_BOX_LIST"]) &&
          <BoxesOperation boxes={boxes} />
        } */}
        <OperationsListTable
          data={[...(operations || [])].sort((a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )}
        />
      </div>
      <OperationModal isOpen={openModal} onClose={() => setOpenModal(false)} boxes={boxes || []} modalSize="lg"/>
    </Box>
  );
}
