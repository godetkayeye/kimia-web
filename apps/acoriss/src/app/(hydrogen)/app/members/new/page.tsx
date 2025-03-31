import {metaObject} from "@/config/site.config.tsx";
import {routes} from "@/config/routes.ts";
import PageHeader from "@shared//page-header.tsx";
import CreateEditMemberPage from "@shared//members/create-edit";


export const metadata = {
    ...metaObject('Enregistrer un nouveau membre'),
};

const pageHeader = {
    title: 'Enregistrer un nouveau membre',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.members.list,
            name: 'Gestion de membres',
        },
        {
            name: 'Enregistrer un membre',
        },
    ],
};

export default function Page() {
    return(
    <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
        <CreateEditMemberPage />
    </>
)}