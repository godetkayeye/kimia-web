import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Créer un dévis'),
};

const pageHeader = {
    title: 'Créer un dévis',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.devis.dashboard,
            name: 'Dévis',
        },
        {
            name: 'Créer un dévis',
        },
    ],
};

export default function CreateProjectPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
        </>
    );
}
