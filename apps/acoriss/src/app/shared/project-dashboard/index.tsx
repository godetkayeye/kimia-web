import {Box} from 'rizzui';
import ProjectStatistics from './project-statistics';
import ProjectStats from './project-stats';
import ProjectTaskList from './task-list';
import Patients from "@shared//appointment/dashboard/patients.tsx";
import Department from "@shared//appointment/dashboard/department.tsx";
import TotalTask from "@shared//project-dashboard/total-task.tsx";

export default function ProjectDashboard() {
    return (
        <Box className="@container/jd">
            {/*<ProjectStats className="mb-6 3xl:mb-8"/>
            <Box className="space-y-6 @3xl/jd:grid @3xl/jd:grid-cols-12 @3xl/jd:gap-6 @3xl/jd:space-y-0 3xl:gap-8">
                <Box
                    className="space-y-6 @3xl/jd:col-span-full @3xl/jd:grid @3xl/jd:grid-cols-2 @3xl/jd:gap-6 @3xl/jd:space-y-0 @5xl/jd:col-span-8 3xl:gap-8">
                    <TotalTask className="col-span-full @[90rem]:col-span-7"/>
                    <ProjectStatistics className="@3xl/jd:col-span-full"/>
                </Box>
                <ProjectTaskList className="@3xl/jd:col-span-full @5xl/jd:col-span-4"/>
            </Box>*/}
        </Box>
    );
}
