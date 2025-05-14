'use client';

import {Badge, Checkbox, Text} from 'rizzui';
import {createColumnHelper} from '@tanstack/react-table';
import DateCell from "@core/ui/date-cell.tsx";
import {captureMethods, captureMethodsColors} from '../select-options';
import TableRowActionGroup from "@shared//attendance/list/table-row-action-group.tsx";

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
    columnHelper.accessor('user.displayName', {
        id: 'user.displayName',
        header: 'Nom complet',
        cell: ({row}) => (<p className="line-clamp-1">{row.original.user.displayName} </p>),
    }),
    columnHelper.accessor('method', {
        id: 'method',
        header: 'Méthode',
        cell: ({row}) => (
            <Badge
                variant="flat"
                className="min-w-[80%] font-medium"
                color={captureMethodsColors[row.original.method as keyof typeof captureMethodsColors] as any}
            >
                {captureMethods.find((m) => m.value === row.original.method)?.label ?? "N/A"}
            </Badge>
        ),
    }),
    columnHelper.accessor('checkIn', {
        id: 'checkIn',
        header: 'Heure d\'arrivée',
        cell: ({row}) => <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.checkIn)}/>,
    }),
    columnHelper.accessor('checkOut', {
        id: 'checkOut',
        header: 'Heure de départ',
        cell: ({row}) => row.original.checkOut ?
            <DateCell dateFormat="DD/MM/YYYY à HH:mm" date={new Date(row.original.checkOut)}/> :
            <Text className="text-gray-500">-</Text>,
    }),
    columnHelper.accessor('notes', {
        id: 'notes',
        header: 'Notes',
        cell: ({row}) => <Text className="text-gray-500">{row.original.notes}</Text>,
    }),
    columnHelper.accessor('id', {
        header: '',
        size: 100,
        enableSorting: false,
        cell: ({row}) => (
            <TableRowActionGroup attendance={row.original}/>
        ),
    }),
];