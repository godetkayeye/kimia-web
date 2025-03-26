'use client';

import {routes} from "@/config/routes";
import {Task, TaskColumn} from "@/types";
import Board from "./components/board";
import {useEffect, useState, useMemo} from "react";
import {useGetTasksQuery} from "@/services/taskQuery";
import PageHeader from "@shared//page-header.tsx";

const COLUMN_STATUSES = {
    TODO: {id: "1", title: "À FAIRE", status: "C"},
    IN_PROGRESS: {id: "2", title: "EN COURS", status: "P"},
    DONE: {id: "3", title: "TERMINÉE", status: "D"},
    HOLD: {id: "4", title: "EN ATTENTE", status: "H"},
    CANCEL: {id: "5", title: "ANNULÉ", status: "X"},
};

export default function TaskTimelinePage() {
    const {data = [], isLoading} = useGetTasksQuery({});
    const [columns, setColumns] = useState<TaskColumn[]>(
        Object.values(COLUMN_STATUSES).map(({id, title}) => ({id, title, tasks: []}))
    );

    const mapTasksToColumns = useMemo(() => {
        const groupedTasks: Record<string, Task[]> = {};
        Object.values(COLUMN_STATUSES).forEach(({status}) => {
            groupedTasks[status] = [];
        });

        return (tasks: Task[]) => {
            tasks.forEach((task) => {
                groupedTasks[task.status]?.push(task);
            });

            return Object.values(COLUMN_STATUSES).map(({id, title, status}) => ({
                id,
                title,
                tasks: groupedTasks[status],
            }));
        };
    }, []);

    useEffect(() => {
        if (!isLoading && data.length > 0)
            setColumns(mapTasksToColumns(data));
    }, [isLoading]);

    return (
        <>
            <PageHeader
                title="Tableau"
                breadcrumb={[
                    {href: routes.project.dashboard, name: "Tableau de bord"},
                    {href: routes.tasks.overview, name: "Tâches"},
                    {name: "Tableau"},
                ]}
            />
            <Board columns={columns} setColumns={setColumns}/>
        </>
    );
}
