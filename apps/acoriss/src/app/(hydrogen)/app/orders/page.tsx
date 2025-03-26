import {metaObject} from '@/config/site.config.tsx';
import {routes} from "@/config/routes.ts";
import PageHeader from "@shared//page-header.tsx";
import HeaderAction from "@/app/(hydrogen)/app/orders/header-action.tsx";
import OrderTable from "@shared//order/order-list/table.tsx";

export const metadata = {
    ...metaObject('Commandes'),
};

const pageHeader = {
    title: 'Commandes',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Commandes',
        },
    ],
};

export default function Page() {
    return <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
            <HeaderAction/>
        </PageHeader>
        <OrderTable/>
    </>;
}
