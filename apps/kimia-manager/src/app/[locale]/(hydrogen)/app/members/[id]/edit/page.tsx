
import PageHeader from '@/app/shared/page-header'
import { metaObject } from '@/config/site.config'
import { routes } from '@core/config/routes'
import CreateEditMember from '@shared/members/create-edit'
import { useGetMemberQuery } from '@core/services/memberQuery'
import { LoadingSpinner } from '@/layouts/loading-spinner'

export const metadata = {
    ...metaObject('Modifier le membre')
}

const pageHeader = {
    title: 'Modifier un membre',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord'
        },
        {
            href: routes.members.list,
            name: 'Gestion de membres'
        },
        {
            name: 'Modifier membre'
        }
    ]
}


export default function Page({params}: any) {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
            <CreateEditMember id={params.id} />
        </>
    )
}