import {routes} from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import HeaderAction from '../header-action';
import {metaObject} from '@/config/site.config';
import InvitationMemberTable from "@shared//members/invitation/table.tsx";

export const metadata = {
    ...metaObject('Invitations'),
};

const pageHeader = {
    title: 'Invitations',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Équipes',
        },
        {
            name: 'Invitations',
        },
    ],
};

export default function InvitationPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <HeaderAction/>
            </PageHeader>
            <InvitationMemberTable/>
        </>
    );
}
