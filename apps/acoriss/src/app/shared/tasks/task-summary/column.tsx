'use client';

import {createColumnHelper} from '@tanstack/react-table';
import {Badge, Checkbox} from "rizzui";
import DateCell from "@core/ui/date-cell.tsx";
import TableRowActionGroup from "./table-row-action-group.tsx";
import {Task, TaskPriorities, TaskPriorityColors, TaskStatusOptions} from "@/types";
import {StatusSelect} from "@shared//tasks/task-summary/status-select.tsx";
import TaskDetails from "@shared//tasks/task-summary/task-details.tsx";

const columnHelper = createColumnHelper<Task>();

export const defaultColumns = [
    columnHelper.display({
        id: 'select',
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3"
                aria-label="Select All"
                checked={table.getIsAllPageRowsSelected()}
                onChange={table.getToggleAllPageRowsSelectedHandler()}
            />
        ),
        cell: ({row}) => (
            <Checkbox
                className="ps-3"
                aria-label="Select Row"
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
            />
        ),
    }),
    columnHelper.display({
        id: 'name',
        size: 220,
        header: 'Tâche',
        cell: ({row: {original}}) => <p className="line-clamp-1">{original.name}</p>,
    }),
    columnHelper.display({
        id: 'assignees',
        size: 220,
        header: 'Personne Assignée',
        cell: ({row: {original}}) =>
            original.assignments.length > 0
                ? original.assignments
                    .map((assignment) => assignment.user.fullName)
                    .join(', ')
                : '(non assigné)',
    }),
    columnHelper.accessor('startDate', {
        id: 'startDate',
        size: 190,
        header: "Date de début",
        cell: ({row}) => <DateCell dateFormat="DD MMM YYYY" date={new Date(row.original.startDate)}/>,
    }),
    columnHelper.accessor('dueDate', {
        id: 'dueDate',
        size: 190,
        header: "Date d'échéance",
        cell: ({row}) => <DateCell dateFormat="DD MMM YYYY" date={new Date(row.original.dueDate)}/>
    }),
    columnHelper.accessor('priority', {
        id: 'priority',
        size: 175,
        header: 'Priorité',
        cell: ({row}) => (
            <div className="flex items-center gap-2">
                <Badge
                    renderAsDot
                    color={TaskPriorityColors[row.original.priority as keyof typeof TaskPriorityColors] as any}
                />
                <span>{TaskPriorities[row.original.priority]}</span>
            </div>
        ),
    }),
    columnHelper.accessor('status', {
        id: 'status',
        header: 'État',
        cell: ({row}) => (
            <StatusSelect id={row.original.id} selectItem={row.original.status} options={TaskStatusOptions}/>
        ),
    }),
    columnHelper.display({
        id: 'actions',
        size: 100,
        cell: ({row}) => (
            <TableRowActionGroup
                viewModal={<TaskDetails data={row.original}/>}
                editUrl={`/app/tasks/${row.original.id}/edit`}
            />
        ),
    }),
];