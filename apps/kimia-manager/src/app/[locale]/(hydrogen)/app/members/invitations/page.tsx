import {routes} from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import {metaObject} from '@/config/site.config';
import InvitationMemberTable from "@shared/members/invitations/table";
import HeaderActions from "@/app/[locale]/(hydrogen)/app/members/header-actions";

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
            href: routes.members.list,
            name: 'Membres',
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
                <HeaderActions invite/>
            </PageHeader>
            <InvitationMemberTable/>
        </>
    );
}
