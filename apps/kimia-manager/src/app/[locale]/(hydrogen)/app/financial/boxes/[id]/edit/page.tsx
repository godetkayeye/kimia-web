import { notFound } from "next/navigation";
import { useGetBoxQuery } from "@/services/boxQuery.ts";
import PageHeader from "@/app/shared/page-header";
import CreateEditBoxes from "@/app/shared/financial/boxes/create-edit";

export default async function EditBoxPage({ params }: { params: { id: string } }) {

  return (
    <>
      <PageHeader 
        title="Modifier la caisse" 
        breadcrumb={[
          { name: "App", href: "/app" },
          { name: "Finances", href: "/app/financial" },
          { name: "Caisses", href: "/app/financial/boxes" },
          { name: "Modifier", href: "#" },
        ]}
      />
      <CreateEditBoxes id={params.id} />
    </>
  );
}