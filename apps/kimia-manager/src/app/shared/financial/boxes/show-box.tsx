'use client';

import { notFound } from "next/navigation";
import { useGetBoxQuery } from "@core/services/boxQuery";
import { toCurrency } from "@core/utils/to-currency";
import { getBooleanBadge } from "@core/components/table-utils/get-boolean-badge";
import PageHeader from "@/app/shared/page-header";

interface ShowProps{
  id: string;
  className?: string;
}

export default function ShowBox({ id, className }: ShowProps) {
  const { data: box, isError } = useGetBoxQuery(id);

  if (isError || !box) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={box.name}
        breadcrumb={[
          { name: "App", href: "/app" },
          { name: "Finances", href: "/app/financial" },
          { name: "Caisses", href: "/app/financial/boxes" },
          { name: box.name, href: "#" },
        ]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-gray-500">Informations générales</h3>
          <div className="space-y-3">
            <p><span className="font-medium">Nom:</span> {box.name}</p>
            <p><span className="font-medium">Description:</span> {box.description}</p>
            <p><span className="font-medium">Type:</span> {box.type}</p>
            <p><span className="font-medium">État:</span> {getBooleanBadge(box.isActive, ['Actif', 'Inactif'])}</p>
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-gray-500">Informations financières</h3>
          <div className="space-y-3">
            <p><span className="font-medium">Solde:</span> {toCurrency(box.balance, box.currency?.code)}</p>
            <p><span className="font-medium">Devise:</span> {box.currency?.name} ({box.currency?.symbol})</p>
          </div>
        </div>
      </div>
    </>
  );
}