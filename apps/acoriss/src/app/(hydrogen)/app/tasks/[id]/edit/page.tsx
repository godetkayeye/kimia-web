'use client';

import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import CreateEditTask from "@shared//tasks/create-edit";
import {useGetTaskQuery} from "@/services/taskQuery.ts";
import {taskDefaultValues} from "@/validators/create-task.schema.ts";

const pageHeader = {
    title: 'Modifier une tâche',
    breadcrumb: [
        {
            href: routes.project.dashboard,
            name: 'Tableau de bord',
        },
        {
            href: routes.tasks.list,
            name: 'Tâches',
        },
        {
            name: 'Modifier une tâche',
        },
    ],
};

export default function EditTaskPage({params}: {
    params: { id: string };
}) {
    const {data, isLoading, error} = useGetTaskQuery(params.id);
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateEditTask id={params.id} task={taskDefaultValues(data)} loading={isLoading}/>
        </>
    );
}
