import {routes} from '@core/config/routes';
import PageHeader from '@shared//page-header';
import {metaObject} from '@/config/site.config';
import CreateEditDepartment from '@shared/departments/create-edit';

export const metadata = {
    ...metaObject('Enregistrer un document'),
};

const pageHeader = {
    title: 'Enregistrer un département',
    breadcrumb: [
        {
            href: routes.organizations.dashboard,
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
            <CreateEditDepartment />
        </>
    );
}
