import {routes} from '@/config/routes.ts';
import PageHeader from '@shared//page-header.tsx';
import {metaObject} from '@/config/site.config.tsx';
import CreateEditTask from "@shared//tasks/create-edit";
import {taskDefaultValues} from "@/validators/create-task.schema.ts";

export const metadata = {
    ...metaObject('Créer une tâche'),
};

const pageHeader = {
    title: 'Créer une tâche',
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
            name: 'Créer une tâche',
        },
    ],
};

export default function CreateTaskPage() {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
            <CreateEditTask task={taskDefaultValues()}/>
        </>
    );
}
