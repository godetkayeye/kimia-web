import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateGoal from "@shared//goal/create/create-goal.tsx";

export const metadata = {
    ...metaObject('Enregistrer un objectif'),
};

const pageHeader = {
    title: 'Enregistrer un objectif',
    breadcrumb: [
        {
            href: routes.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.goal.list,
            name: 'Objectifs',
        },
        {
            name: 'Enregistrer un objectif',
        },
    ],
};

export default function createOfficePage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateGoal/>
        </>
    );
}
