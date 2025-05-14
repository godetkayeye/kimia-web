'use client';

import {Checkbox, Text} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import TableRowActionGroup from "./table-row-action-group.tsx";
import {routes} from "@/config/routes.ts";
import DateCell from "@core/ui/date-cell.tsx";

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
    columnHelper.accessor('displayName', {
        id: 'displayName',
        header: 'Nom complet',
        cell: ({row: {original}}) => (<p className="line-clamp-1">{original.displayName} </p>),
    }),
    columnHelper.accessor('email', {
        id: 'email',
        header: 'Email',
        cell: ({row: {original}}) => (
            <Text className="text-gray-500">{original.email}</Text>
        ),
    }),
    columnHelper.accessor('profile.label', {
        id: 'profile',
        header: 'Profile',
        cell: ({row: {original}}) => (
            <Text className="text-gray-500">{original.profile?.label ?? "N/A"}</Text>
        ),
    }),
    columnHelper.accessor('office.label', {
        id: 'office',
        header: 'Département',
        cell: ({row: {original}}) => (
            <Text className="text-gray-500">{original.office?.label ?? "N/A"}</Text>
        ),
    }),
    columnHelper.accessor('createdAt', {
        id: 'createdAt',
        header: "Date d'enregistrement",
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.createdAt)}/>
    }),
    columnHelper.accessor('id', {
        header: '',
        size: 100,
        enableSorting: false,
        cell: ({row}) => (
            <TableRowActionGroup
                user={row.original}
            />
        ),
    }),
];