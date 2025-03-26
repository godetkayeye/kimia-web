import {metaObject} from '@/config/site.config.tsx';
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";

export const metadata = {
    ...metaObject('Équipements'),
};

const pageHeader = {
    title: 'Équipements',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.equipment.list,
            name: 'Équipements',
        },
        {
            name: 'Liste des équipements',
        },
    ],
};

export default function EquipmentPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <Link
                        href={routes.eCommerce.createProduct}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Enregistrer un équipement
                        </Button>
                    </Link>
                </div>
            </PageHeader>
        </>
    );
}
