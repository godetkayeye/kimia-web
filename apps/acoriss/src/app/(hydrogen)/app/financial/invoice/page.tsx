import {metaObject} from '@/config/site.config.tsx';
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";

export const metadata = {
    ...metaObject('Factures'),
}

const pageHeader = {
    title: 'Factures',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Factures',
        }
    ],
}

export default function DevisPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <Link
                        href={routes.financial.invoice.builder}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Créer une facture
                        </Button>
                    </Link>
                </div>
            </PageHeader>
        </>
    )
}
