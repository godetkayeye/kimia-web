'use client';

import {Badge, Checkbox} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import DateCell from "@core/ui/date-cell.tsx";
import {GoTasklist} from "react-icons/go";
import TableRowActionGroup from "./table-row-action-group.tsx";

const columnHelper = createColumnHelper<any>();

export const columns = [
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
        header: 'Label',
        cell: ({row: {original}}) => (<p className="line-clamp-1">{original.label} </p>),
    }),
    columnHelper.accessor('permissions', {
        id: 'permissions',
        header: 'Permissions',
        cell: ({row: {original}}) => (
            <div className="flex items-center gap-2">
                <GoTasklist size={16}/>
                <span className={"underline cursor-pointer"}>{original?.permissions?.length} permissions</span>
            </div>
        ),
    }),
    columnHelper.accessor('active', {
        id: 'active',
        header: 'État',
        cell: ({row: {original}}) => (
            <div className="flex items-center gap-2">
                <Badge
                    renderAsDot
                    color={original.active ? "success" : "danger"}
                />
                <span>{original.active ? "Actif" : "Inactif"}</span>
            </div>
        ),
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        header: "Date de création",
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.accessor('id', {
        header: '',
        size: 100,
        enableSorting: false,
        cell: ({row}) => (
            <TableRowActionGroup item={row.original}/>
        ),
    }),
];