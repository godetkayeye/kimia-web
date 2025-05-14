'use client';

import {Checkbox, Text} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import TableRowActionGroup from "./table-row-action-group.tsx";
import {routes} from "@/config/routes.ts";
import DateCell from "@core//ui/date-cell.tsx";
import {GoTasklist} from "react-icons/go";
import {PiDresserDuotone} from "react-icons/pi";

const columnHelper = createColumnHelper<any>();

export const goalsListColumns = [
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
        header: "Libellé",
        cell: ({row: {original}}) => (<p className="line-clamp-1">{original.label} </p>),
    }),
    columnHelper.accessor('description', {
        id: 'description',
        header: 'Description',
        cell: ({row: {original}}) => (
            <Text className="text-gray-500">{original?.description}</Text>
        ),
    }),
    columnHelper.accessor('action', {
        id: 'tasks',
        header: 'Données',
        cell: ({row: {original}}) => (
            <div className="flex items-center gap-2">
                <PiDresserDuotone size={16}/>

                <span className={"underline cursor-pointer"}>{original?.tasks?.length} données</span>
            </div>
        ),
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        header: "Date de création",
        cell: ({row}) => <DateCell dateFormat="DD MMM YYYY à HH:mm" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.accessor('id', {
        header: '',
        size: 100,
        enableSorting: false,
        cell: ({row}) => (
            <TableRowActionGroup
                editUrl={routes.goal.edit(row.original.id)}
            />
        ),
    }),
];