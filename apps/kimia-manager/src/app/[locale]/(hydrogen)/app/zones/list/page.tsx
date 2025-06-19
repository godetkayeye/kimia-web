
import PageHeader from '@shared/page-header'
import ZoneList from '@shared/zones/list/table'
import HeaderActions from '@shared/zones/header-actions'
import { routes } from '@core/config/routes'

const pageHeader = {
    title: 'Zones',
    breadcrumb: [
        {
            href: routes.organizations.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Zones',
        },
    ],
};

export default function ZonesPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <HeaderActions create />
            </PageHeader>
            <ZoneList />
        </>
    )
}