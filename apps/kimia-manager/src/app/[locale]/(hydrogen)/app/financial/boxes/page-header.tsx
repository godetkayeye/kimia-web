import { routes } from "@core/config/routes";
import PageHeader from "@/app/shared/page-header";
import Link from "next/link";
import { Button } from "rizzui";
import { PiPlusBold } from "react-icons/pi";

const pageHeader = {
  title: "Caisses",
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
      name: "Caisses",
    },
  ],
};

interface HeaderProps {
  className?: string;
}

export default function BoxesPageHeader({ className }: HeaderProps) {
  return (
    <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
      <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
        <Link
          href={routes.financial.boxes.create}
          className="w-full @lg:w-auto"
        >
          <Button as="span" className="w-full @lg:w-auto">
            <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
            Ajouter une caisse
          </Button>
        </Link>
      </div>
    </PageHeader>
  );
}
