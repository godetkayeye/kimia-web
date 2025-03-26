import {routes} from '@/config/routes';
import {metaObject} from '@/config/site.config';
import PageHeader from '@/app/shared/page-header';
import TeamMemberTable from "@shared//members/list/table";
import HeaderAction from '../header-action';

export const metadata = {
    ...metaObject('Équipes'),
};

const pageHeader = {
    title: 'Équipes',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Équipes',
        },
        {
            name: 'Liste',
        },
    ],
};

export default function TeamListPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <HeaderAction/>
            </PageHeader>
            <TeamMemberTable/>
        </>
    );
}
