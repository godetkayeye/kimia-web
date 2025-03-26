import ProjectDashboard from '@shared//project-dashboard';
import {metaObject} from '@/config/site.config.tsx';
import {routes} from "@/config/routes.ts";

export const metadata = {
    ...metaObject('Project Management Dashboard'),
};

const pageHeader = {
    title: 'Stock',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            name: 'Stock',
        },
    ],
};

export default function ProjectDashboardPage() {
    return <ProjectDashboard/>;
}
