import ProjectDashboard from '@shared//project-dashboard';

import {metaObject} from '@/config/site.config.tsx';

export const metadata = {
    ...metaObject('Tableau de bord'),
};

export default function ProjectDashboardPage() {
    return <ProjectDashboard/>;
}
