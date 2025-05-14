'use client';

import {Badge, Checkbox, Text} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import TableRowActionGroup from "./table-row-action-group.tsx";
import {routes} from "@/config/routes.ts";
import DateCell from "@core//ui/date-cell.tsx";
import {status, statusColors, prioritiesColors, priorityLabel, typesLabel} from "../select-options.ts";

const columnHelper = createColumnHelper<any>();

export const documentListColumns = [
    columnHelper.display({
        id: 'checked',
        size: 50,
        header: ({table}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select all rows"
                checked={table.getIsAllRowsSelected()}
                onChange={() => table.toggleAllRowsSelected()}
            />
        ),
        cell: ({row}) => (
            <Checkbox
                className="ps-3.5"
                aria-label="Select row"
                checked={row.getIsSelected()}
                onChange={() => row.toggleSelected()}
            />
        ),
    }),
    columnHelper.accessor('label', {
        id: 'label',
        size: 175,
        header: 'Nom du document',
        cell: ({row: {original}}) => (<p className="line-clamp-1">{original.label} </p>),
    }),
    columnHelper.accessor('type', {
        id: 'type',
        size: 80,
        header: 'Type',
        cell: ({row: {original}}) => (
            <Text className="capitalize text-gray-500">{typesLabel[original.type as string] as string}</Text>
        ),
    }),
    columnHelper.accessor('priority', {
        id: 'priority',
        size: 115,
        header: 'Priorité',
        cell: ({row: {original}}) => (
            <>
                {original?.priority ? (
                    <div className="flex items-center gap-2">
                        <Badge
                            renderAsDot
                            color={prioritiesColors[original.priority as string] as any}
                        />

                        <span>{priorityLabel[original.priority as string] as string}</span>
                    </div>
                ) : (
                    <span>N/A</span>
                )}
            </>
        ),
    }),
    columnHelper.accessor('status', {
        id: 'status',
        size: 120,
        header: 'État du document',
        cell: ({row: {original}}) => (
            <Badge
                variant="outline"
                className="min-w-[80%] font-medium"
                color={statusColors[original.status as keyof typeof statusColors] as any}
            >
                {status[original.status]}
            </Badge>
        ),
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        size: 80,
        header: "Date de création",
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.accessor('id', {
        header: '',
        size: 30,
        enableSorting: false,
        cell: ({row}) => (
            <TableRowActionGroup
                viewUrl={routes.document.view(row.original.id)}
            />
        ),
    }),
];