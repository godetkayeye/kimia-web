import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateOffice from "@shared//office/create/create-office.tsx";

export const metadata = {
    ...metaObject('Enregistrer un document'),
};

const pageHeader = {
    title: 'Enregistrer un département',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.office.list,
            name: 'Départements',
        },
        {
            name: 'Enregistrer un département',
        },
    ],
};

export default function createOfficePage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateOffice/>
        </>
    );
}
