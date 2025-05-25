import {Box, Button} from "rizzui";
import PageHeader from "@shared/page-header";
import Link from "next/link";
import {routes} from "@core/config/routes";
import {PiPlusBold} from "react-icons/pi";

const pageHeader = {
    title: 'Coûts',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.financial.costs,
            name: 'Coûts',
        },
        {
            name: 'Historique de coûts',
        },
    ],
}

export default function FinancialDashboard() {
    return (
        <Box className="@container/jd">
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <Link
                        href={routes.tasks.create}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Enregistrer un coût
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            {/*<Spending className="col-span-full @[59rem]:col-span-3 @[90rem]:col-span-2"/>
                <Investment className="col-span-full @[59rem]:col-span-3 @[90rem]:col-span-2"/>*/}
        </Box>
    );
}
