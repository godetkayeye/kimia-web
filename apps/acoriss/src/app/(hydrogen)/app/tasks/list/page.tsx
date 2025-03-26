import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import TaskSummary from "@shared//tasks/task-summary";
import Link from "next/link";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import EmployeesActivity from "@shared//support/dashboard/employees-activity.tsx";
import TaskStatCards from "@shared//tasks/task-summary/stat-cards.tsx";
import {metaObject} from "@/config/site.config.tsx";

export const metadata = {
    ...metaObject('Tâches'),
};

const pageHeader = {
    title: 'Tâches',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.tasks.overview,
            name: 'Tâches',
        },
        {
            name: 'Liste',
        },
    ],
};

export default function TaskListPage() {
    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex flex-col items-center gap-3 @sm:flex-row @lg:mt-0">
                    <Link
                        href={routes.tasks.create}
                        className="w-full @lg:w-auto"
                    >
                        <Button as="span" className="w-full @lg:w-auto">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                            Créer une tâche
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            <div className="space-y-10 @container">
                <TaskStatCards className="col-span-full @2xl:grid-cols-2 @6xl:grid-cols-4"/>
                <TaskSummary className="@3xl/pd:col-span-full @7xl/pd:col-span-8"/>
            </div>
        </>
    );
}
