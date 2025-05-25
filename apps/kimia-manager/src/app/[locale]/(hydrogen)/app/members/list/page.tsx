import {routes} from '@core/config/routes';
import {metaObject} from '@/config/site.config';
import PageHeader from '@/app/shared/page-header';
import HeaderActions from '../header-actions';
import MemberTable from "@/app/shared/members/list/table";

export const metadata = {
    ...metaObject('Membres'),
};

const pageHeader = {
    title: 'Liste de membres',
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
            name: 'Liste',
        },
    ],
};

export default function MemberListPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <HeaderActions create invite/>
            </PageHeader>
            <MemberTable/>
        </>
    );
}
