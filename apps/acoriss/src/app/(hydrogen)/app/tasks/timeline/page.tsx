'use client'

import PageHeader from "@shared//page-header.tsx";
import {routes} from "@/config/routes.ts";
import Timeline from "@shared//tasks/timeline.tsx";

const pageHeader = {
    title: 'Chronologie',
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
            name: 'Chronologie',
        },
    ],
};

export default function TaskTimelinePage() {

    return (<>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}/>
        <Timeline className="@3xl/pd:col-span-full @7xl/pd:col-span-8"/>
    </>);
}
