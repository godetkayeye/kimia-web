import {metaObject} from '@/config/site.config.tsx';
import ProjectDashboard from "@shared//project-dashboard";

export const metadata = {
    ...metaObject("Tableau de bord"),
};

export default function SelfDashboardPage() {
    return <ProjectDashboard/>;
}
