import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateDepartment from "@shared/departments/create/create-department.tsx";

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
            href: routes.departments.list,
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
            <CreateDepartment/>
        </>
    );
}
