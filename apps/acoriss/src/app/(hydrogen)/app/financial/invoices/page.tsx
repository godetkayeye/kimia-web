import {metaObject} from '@/config/site.config.tsx';
import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import InvoiceHeaderActions from "@shared//financial/invoices/invoice-header-actions.tsx";
import InvoicesTable from "@shared//financial/invoices/list/table.tsx";
import RecieptsTable from '@shared//financial/invoices/list/table.tsx';

export const metadata = {
    ...metaObject('Factures'),
}

const pageHeader = {
    title: 'Reçus',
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
            name: 'Reçus',
        }
    ],
}

export default function InvoicesPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <InvoiceHeaderActions create invite/>
            </PageHeader>
            <RecieptsTable/>
            {/* <InvoicesTable/> */}
        </>
    );
}
