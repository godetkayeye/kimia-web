import {routes} from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import OrganizationSettingsNav from "@/app/shared/organization/settings/navigation";

const pageHeader = {
    title: 'organization.settings.title',
    breadcrumb: [
        {
            href: routes.organizations.dashboard,
            name: 'common.text-home',
        },
        {
            name: 'organization.settings.title',
        },
    ],
};

export default function OrganizationSettingsLayout(
    {
        children,
    }: {
        children: React.ReactNode;
    }) {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <OrganizationSettingsNav/>
            {children}
        </>
    );
}
