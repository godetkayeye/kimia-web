import { metaObject } from "@/config/site.config.tsx";
import PageHeader from "@/app/shared/page-header";
import { routes } from "@/config/routes";
import CreateEditBoxes from "src/app/shared/financial/boxes/create-edit";

export const metadata = {
  ...metaObject("Ajouter une caisse"),
};

const pageHeader = {
  title: "Ajouter une caisse",
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: "Tableau de bord",
    },
    {
      href: routes.financial.boxes.list,
      name: "Finance",
    },
    {
      href: routes.financial.boxes.list,
      name: "Caisses",
    },
    {
      name: "Ajouter une caisse",
    },
  ],
};
export default function Page() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />

      <CreateEditBoxes />
    </>
  );
}
