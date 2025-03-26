import PageHeader from '@shared//page-header.tsx';
import ModalButton from '@shared//modal-button.tsx';
import RolesGrid from '@shared//roles-permissions/roles-grid.tsx';
import CreateRole from '@shared//roles-permissions/create-role.tsx';
import {routes} from "@/config/routes.ts";

const pageHeader = {
    title: 'Rôles et Permissions',
    breadcrumb: [
        {
            href: routes.team.roles,
            name: 'Tableau de bord',
        },
        {
            name: 'Équipes',
        },
        {
            name: 'Rôles et Permissions',
        },
    ],
};

export default function RolesPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <ModalButton
                    label="Créer un rôle"
                    view={<CreateRole/>}
                    customSize="900px"
                    className="mt-0 w-full @lg:w-auto"
                />
            </PageHeader>
            <RolesGrid/>
        </>
    );
}
