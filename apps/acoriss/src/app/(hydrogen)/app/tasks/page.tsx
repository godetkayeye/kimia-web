import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import {metaObject} from "@/config/site.config.tsx";
import TaskOverviewStatCards from "@shared//tasks/stat-cards.tsx";
import TaskStatCards from "@shared//tasks/task-summary/stat-cards.tsx";
import TeamMemberActivity from "@shared//tasks/team-member-activity.tsx";
import BudgetTasks from "@shared//tasks/budget-tasks.tsx";

export const metadata = {
    ...metaObject('Résumé des tâches'),
};

const pageHeader = {
    title: 'Résumé des tâches',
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
            name: 'Résumé des tâches',
        },
    ],
};

export default function Page() {
    return (<>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <div className="space-y-10 @container">
                <div className="space-y-5">
                    <TaskStatCards className="col-span-full @2xl:grid-cols-2 @6xl:grid-cols-4"/>
                    <TaskOverviewStatCards className="col-span-full @2xl:grid-cols-2 @6xl:grid-cols-4"/>
                </div>
                <div className="grid grid-cols-6 gap-6 @container 3xl:gap-8">
                    <BudgetTasks className="col-span-full @[59rem]:col-span-3 @[90rem]:col-span-2"/>
                    <TeamMemberActivity className="col-span-full @[59rem]:col-span-3 @[90rem]:col-span-2"/>
                </div>
            </div>
        </>
    );
}
