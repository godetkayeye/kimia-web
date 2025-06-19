
import PageHeader from '@shared/page-header'
import Link from 'next/link'
import { Button } from 'rizzui'
import { PiPlusBold } from 'react-icons/pi'
import { routes } from '@core/config/routes'
import DepartmentTable from '@shared/departments/list/table'

const pageHeader = {
    title: 'Départements',
    breadcrumb: [
        {
            href: routes.organizations.dashboard,
            name: 'Tableau de bord'
        },
        {
            name: 'Départements'
        }
    ]
}

export default function Page() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <Link
                        href={routes.departments.create}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
                            Nouveau département
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <DepartmentTable isWithFilter={false} />
            </div>
        </>
    )
}
