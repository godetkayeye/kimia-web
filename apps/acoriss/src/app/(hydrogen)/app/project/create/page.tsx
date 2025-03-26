import CreateProject from '@shared//project/create/create-project.tsx';
import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Créer un nouveau projet'),
}

const pageHeader = {
    title: 'Créer un nouveau projet',
    breadcrumb: [
        {
            href: routes.eCommerce.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Créer un nouveau projet',
        },
    ],
}

export default function CreateProjectPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateProject/>
        </>
    )
}
