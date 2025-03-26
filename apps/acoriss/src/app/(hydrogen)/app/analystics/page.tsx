import ProjectDashboard from '@shared//project-dashboard';

import { metaObject } from '@/config/site.config.tsx';

export const metadata = {
  ...metaObject('Project Management Dashboard'),
};

export default function ProjectDashboardPage() {
  return <ProjectDashboard />;
}
