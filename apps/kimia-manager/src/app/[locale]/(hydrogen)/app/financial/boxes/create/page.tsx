import PageHeader from "@/app/shared/page-header";
import { routes } from "@core/config/routes";
import CreateEditBoxes from '@shared/financial/boxes/create-edit'
import { metaObject } from '@/config/site.config'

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
