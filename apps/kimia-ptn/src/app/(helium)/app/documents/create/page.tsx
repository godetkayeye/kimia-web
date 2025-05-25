import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateDocument from "@shared/documents/create/create-document.tsx";

export const metadata = {
    ...metaObject('Enregistrer un document'),
};

const pageHeader = {
    title: 'Enregistrer un document',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.documents.list,
            name: 'Documents',
        },
        {
            name: 'Enregistrer un document',
        },
    ],
};

export default function Page() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateDocument/>
        </>
    );
}
